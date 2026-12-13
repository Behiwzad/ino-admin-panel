"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Ban, CheckCircle2, Clock, MapPin, Phone, Sparkles, Star, Store, Wallet } from "@/components/icons";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { axisProps } from "@/components/charts";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Button, buttonClass } from "@/components/ui/button";
import { Card, CardHeader, Row } from "@/components/ui/card";
import { ChartTooltip, MiniStat } from "@/components/ui/kit";
import { Avatar, Empty, Progress, SalonLogo, Stars, Switch } from "@/components/ui/misc";
import { ConfirmModal, useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { DataTable } from "@/components/ui/table";
import {
  BOOKINGS,
  EXPERTS,
  NOW,
  REVIEWS,
  SERVICES,
  WITHDRAWALS,
  customerById,
  expertById,
  salonById,
  typeById,
  type Salon,
} from "@/lib/data";
import { compact, date, dateShort, dateTime, fa, maskCard, phone, toman } from "@/lib/format";
import { BOOKING_STATUS, EXPERT_STATUS, ROLE, SALON_STATUS, WITHDRAW_STATUS } from "@/lib/status";

type Tab = "overview" | "team" | "services" | "bookings" | "finance" | "reviews";

export function SalonDetail({ id }: { id: string }) {
  const toast = useToast();
  const base = salonById(id);
  const [salon, setSalon] = useState<Salon | undefined>(base);
  const [tab, setTab] = useState<Tab>("overview");
  const [suspend, setSuspend] = useState(false);

  const team = useMemo(() => EXPERTS.filter((e) => e.salonId === id), [id]);
  const bookings = useMemo(() => BOOKINGS.filter((b) => b.salonId === id), [id]);
  const reviews = useMemo(() => REVIEWS.filter((r) => r.salonId === id), [id]);
  const payouts = useMemo(() => WITHDRAWALS.filter((w) => w.salonId === id), [id]);

  const weekly = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const v = salon ? Math.max(2, Math.round((salon.bookings30 / 4.3) * (0.7 + ((i * 37) % 11) / 18))) : 0;
        return { w: `هفته ${fa(i + 1)}`, bookings: v, done: Math.round(v * 0.86) };
      }),
    [salon],
  );

  if (!salon) return <Empty variant="404" title="سالن پیدا نشد" desc="این سالن وجود ندارد یا حذف شده است. شناسه را بررسی کنید یا از فهرست سالن‌ها دوباره انتخاب کنید." action={<Link href="/hq-1405/salons" className={buttonClass({ variant: "primary", size: "sm" })}>بازگشت به سالن‌ها</Link>} />;
  const type = typeById(salon.typeId);

  return (
    <div>
      <Link href="/hq-1405/salons" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-2 hover:text-primary-500">
        <ArrowRight className="size-4" /> همه سالن‌ها
      </Link>

      {/* hero */}
      <Card className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-28" style={{ backgroundImage: `linear-gradient(120deg, hsl(${salon.hue} 80% 70% / .45), hsl(${(salon.hue + 60) % 360} 80% 65% / .25), transparent)` }} />
        <div className="relative flex flex-wrap items-end justify-between gap-4 p-6 pt-14">
          <div className="flex items-end gap-4">
            <div className="rounded-2xl bg-surface p-1 shadow-md">
              <SalonLogo name={salon.name} hue={salon.hue} size={80} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-black">
                  {salon.name} {salon.branch}
                </h1>
                <StatusBadge meta={SALON_STATUS} value={salon.status} />
                {salon.featured && <Badge tone="secondary">ویژه</Badge>}
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-2">
                <span className="flex items-center gap-1">
                  <Store className="size-3.5" /> {type.name}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="size-3.5" /> {salon.city}، {salon.district}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3.5" /> {salon.hours}
                </span>
                {salon.rating > 0 && (
                  <span className="flex items-center gap-1">
                    <Star className="size-3.5 fill-caution text-caution" /> {fa(salon.rating)} ({fa(salon.reviews)} نظر)
                  </span>
                )}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 rounded-full bg-surface px-3 py-2 text-sm shadow-ring">
              <Sparkles className="size-4 text-secondary-500" /> نمایش در «سالن‌های ویژه»
              <Switch
                checked={salon.featured}
                onChange={(v) => {
                  setSalon({ ...salon, featured: v });
                  toast({ title: v ? "به سالن‌های ویژه اضافه شد" : "از سالن‌های ویژه حذف شد", tone: "success" });
                }}
              />
            </label>
            {salon.status === "active" ? (
              <Button variant="secondary" className="text-error" onClick={() => setSuspend(true)}>
                <Ban className="size-4" /> تعلیق سالن
              </Button>
            ) : (
              <Button variant="primary" onClick={() => setSuspend(true)}>
                <CheckCircle2 className="size-4" /> فعال‌سازی
              </Button>
            )}
          </div>
        </div>
        <div className="border-t border-line px-6 py-3">
          <Segmented
            value={tab}
            onChange={setTab}
            options={[
              { value: "overview", label: "نمای کلی" },
              { value: "team", label: "تیم", count: team.length },
              { value: "services", label: "خدمات", count: SERVICES[salon.typeId].length },
              { value: "bookings", label: "رزروها", count: bookings.length },
              { value: "finance", label: "مالی" },
              { value: "reviews", label: "نظرات", count: reviews.length },
            ]}
          />
        </div>
      </Card>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.3 }}
          className="mt-4"
        >
          {tab === "overview" && (
            <div className="grid gap-4 xl:grid-cols-3">
              <div className="space-y-4 xl:col-span-2">
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  <MiniStat label="رزرو ۳۰ روز" value={fa(salon.bookings30)} />
                  <MiniStat label="GMV ۳۰ روز" value={compact(salon.gmv30)} tone="primary" />
                  <MiniStat label="نرخ تکمیل" value={`${fa(salon.completion)}٪`} tone="success" />
                  <MiniStat label="کارمزد اینو (تخمینی)" value={compact(Math.min(salon.gmv30 * 0.05, salon.bookings30 * type.cap))} />
                </div>
                <Card>
                  <CardHeader title="رزروهای هفتگی" subtitle="۱۲ هفته اخیر" />
                  <div className="h-64 p-3">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weekly}>
                        <CartesianGrid vertical={false} stroke="var(--chart-grid)" strokeDasharray="4 4" />
                        <XAxis dataKey="w" reversed {...axisProps} />
                        <YAxis orientation="right" {...axisProps} width={36} tickFormatter={(v) => fa(v)} />
                        <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--primary-50)" }} />
                        <Bar name="ثبت‌شده" dataKey="bookings" fill="var(--primary-200)" radius={[6, 6, 0, 0]} maxBarSize={22} />
                        <Bar name="انجام‌شده" dataKey="done" fill="var(--primary-500)" radius={[6, 6, 0, 0]} maxBarSize={22} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </div>
              <div className="space-y-4">
                <Card className="p-5">
                  <p className="mb-2 font-bold">اطلاعات سالن</p>
                  <div className="divide-y divide-line">
                    <Row label="کد سالن" value={<span dir="ltr">{salon.id}</span>} />
                    <Row label="مالک" value={salon.owner} />
                    <Row label="تلفن مالک" value={<span className="flex items-center gap-1"><Phone className="size-3.5" />{phone(salon.ownerPhone)}</span>} />
                    <Row label="تعداد شعب" value={fa(salon.branches)} />
                    <Row label="پله کارمزد" value={`پله ${fa(type.tier)} · سقف ${toman(type.cap)}`} />
                    <Row label="تاریخ عضویت" value={date(salon.createdAt)} />
                  </div>
                </Card>
                <Card className="p-5">
                  <p className="mb-3 font-bold">ساعات کاری هفته</p>
                  {["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"].map((d, i) => (
                    <div key={d} className="flex items-center justify-between py-1.5 text-sm">
                      <span className="text-ink-2">{d}</span>
                      {i === 6 ? <Badge tone="neutral">تعطیل</Badge> : <span className="font-semibold">{salon.hours}</span>}
                    </div>
                  ))}
                </Card>
              </div>
            </div>
          )}

          {tab === "team" && (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {team.map((e) => (
                <Card key={e.id} className="p-5">
                  <div className="flex items-center gap-3">
                    <Avatar name={e.name} hue={e.hue} size={52} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold">{e.name}</p>
                      <p className="truncate text-xs text-ink-3">{e.jobTitle}</p>
                    </div>
                    <StatusBadge meta={EXPERT_STATUS} value={e.status} />
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <MiniStat label="نقش" value={ROLE[e.role]} />
                    <MiniStat label="امتیاز" value={e.rating ? fa(e.rating) : "—"} />
                    <MiniStat label="انجام‌شده" value={fa(e.completed)} />
                  </div>
                  <p className="mt-3 text-xs text-ink-3">زبان‌ها: {e.languages.join("، ")} · عضویت {date(e.joinedAt)}</p>
                </Card>
              ))}
            </div>
          )}

          {tab === "services" && (
            <Card>
              <DataTable
                rows={SERVICES[salon.typeId].map((s, i) => ({ ...s, id: String(i) }))}
                rowKey={(r) => r.id}
                columns={[
                  { key: "n", header: "خدمت", cell: (r) => <span className="font-bold">{r.name}</span> },
                  { key: "p", header: "بازه قیمت", cell: (r) => `${toman(r.price[0])} تا ${fa(r.price[1])}` },
                  { key: "m", header: "مدت", cell: (r) => `${fa(r.mins)} دقیقه` },
                  { key: "f", header: "کارمزد اینو", cell: (r) => <span className="text-ink-2">{toman(Math.min(r.price[0] * 0.05, type.cap))} تا {fa(Math.min(r.price[1] * 0.05, type.cap))}</span> },
                  { key: "d", header: "بیعانه ۱۰٪", cell: (r) => toman(r.price[0] * 0.1) },
                  { key: "s", header: "وضعیت", cell: () => <Badge tone="success">فعال</Badge> },
                ]}
              />
            </Card>
          )}

          {tab === "bookings" && (
            <Card>
              <DataTable
                rows={bookings}
                rowKey={(b) => b.id}
                columns={[
                  { key: "id", header: "کد", cell: (b) => <span className="font-mono text-xs" dir="ltr">{b.id}</span> },
                  { key: "c", header: "مشتری", cell: (b) => customerById(b.customerId)?.name },
                  { key: "e", header: "متخصص", cell: (b) => expertById(b.expertId)?.name },
                  { key: "s", header: "خدمات", cell: (b) => <span className="text-ink-2">{b.services.map((s) => s.name).join("، ")}</span> },
                  { key: "t", header: "زمان", sort: (b) => b.at, cell: (b) => dateTime(b.at) },
                  { key: "a", header: "مبلغ", sort: (b) => b.amount, cell: (b) => <span className="font-bold">{toman(b.amount)}</span> },
                  { key: "st", header: "وضعیت", cell: (b) => <StatusBadge meta={BOOKING_STATUS} value={b.status} /> },
                ]}
              />
            </Card>
          )}

          {tab === "finance" && (
            <div className="grid gap-4 xl:grid-cols-3">
              <Card className="brand-gradient relative overflow-hidden p-6 text-white">
                <div className="grain absolute inset-0 opacity-10" />
                <p className="flex items-center gap-2 text-sm text-white/80">
                  <Wallet className="size-4" /> کیف پول سالن
                </p>
                <p className="mt-2 text-3xl font-black">{toman(salon.wallet)}</p>
                <p className="mt-6 text-xs text-white/70">تسویه {"هفتگی"} · آخرین واریز {dateShort(NOW - 4 * 86400000)}</p>
              </Card>
              <Card className="xl:col-span-2">
                <CardHeader title="تاریخچه برداشت" />
                <div className="mt-3">
                  <DataTable
                    rows={payouts}
                    rowKey={(w) => w.id}
                    empty={<Empty compact title="هنوز برداشتی ثبت نشده" desc="درخواست‌های برداشت این سالن پس از ثبت، اینجا فهرست می‌شوند." />}
                    columns={[
                      { key: "id", header: "کد", cell: (w) => <span dir="ltr" className="font-mono text-xs">{w.id}</span> },
                      { key: "a", header: "مبلغ", cell: (w) => <span className="font-bold">{toman(w.amount)}</span> },
                      { key: "c", header: "کارت مقصد", cell: (w) => <span dir="ltr" className="text-xs">{maskCard(w.card)}</span> },
                      { key: "d", header: "تاریخ", cell: (w) => dateTime(w.requestedAt) },
                      { key: "s", header: "وضعیت", cell: (w) => <StatusBadge meta={WITHDRAW_STATUS} value={w.status} /> },
                    ]}
                  />
                </div>
              </Card>
            </div>
          )}

          {tab === "reviews" && (
            <div className="grid gap-4 xl:grid-cols-3">
              <Card className="p-5">
                <p className="text-5xl font-black">{fa(salon.rating)}</p>
                <Stars value={salon.rating} size={18} />
                <p className="mt-1 text-sm text-ink-3">از {fa(salon.reviews)} نظر</p>
                <div className="mt-5 space-y-2">
                  {[5, 4, 3, 2, 1].map((s) => {
                    const n = reviews.filter((r) => r.rating === s).length;
                    return (
                      <div key={s} className="flex items-center gap-2 text-xs">
                        <span className="w-3">{fa(s)}</span>
                        <Progress value={reviews.length ? (n / reviews.length) * 100 : 0} className="flex-1" />
                        <span className="w-6 text-left text-ink-3">{fa(n)}</span>
                      </div>
                    );
                  })}
                </div>
              </Card>
              <div className="space-y-3 xl:col-span-2">
                {reviews.length === 0 && (
                  <Card>
                    <Empty variant="chat" title="هنوز نظری ثبت نشده" desc="بعد از اولین رزرو و امتیازدهی مشتریان، نظرات این سالن اینجا نمایش داده می‌شود." />
                  </Card>
                )}
                {reviews.map((r) => (
                  <Card key={r.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar name={r.customer} hue={r.rating * 60} size={32} />
                        <div>
                          <p className="text-sm font-bold">{r.customer}</p>
                          <p className="text-xs text-ink-3">{r.service} · {expertById(r.expertId)?.name}</p>
                        </div>
                      </div>
                      <Stars value={r.rating} />
                    </div>
                    <p className="mt-3 text-sm leading-6 text-ink-2">{r.text}</p>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <ConfirmModal
        open={suspend}
        onClose={() => setSuspend(false)}
        tone={salon.status === "active" ? "error" : "success"}
        title={salon.status === "active" ? "تعلیق سالن" : "فعال‌سازی سالن"}
        desc={salon.status === "active" ? "سالن از نتایج جست‌وجو حذف می‌شود و رزرو جدید نمی‌پذیرد." : "سالن دوباره برای مشتریان قابل رزرو می‌شود."}
        confirmLabel={salon.status === "active" ? "تعلیق" : "فعال‌سازی"}
        onConfirm={() => {
          const next = salon.status === "active" ? "suspended" : "active";
          setSalon({ ...salon, status: next });
          toast({ title: next === "active" ? "سالن فعال شد" : "سالن تعلیق شد", tone: next === "active" ? "success" : "error" });
        }}
      />
    </div>
  );
}
