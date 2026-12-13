"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  Banknote,
  CalendarCheck2,
  CalendarDays,
  Download,
  FileCheck2,
  Headset,
  MessageSquareWarning,
  Percent,
  Store,
  UserPlus,
  Wallet,
  XCircle,
} from "@/components/icons";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Area, Bar, BarChart, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Donut, Funnel, Heatmap, RadialGauge, axisProps } from "@/components/charts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { ChartTooltip, Delta, Legend, PageHeader, StatCard } from "@/components/ui/kit";
import { Avatar, Progress, SalonLogo, Stars } from "@/components/ui/misc";
import { Item, Stagger } from "@/components/ui/motion";
import { Segmented } from "@/components/ui/segmented";
import { useToast } from "@/components/ui/overlay";
import {
  ACTIVITY,
  BOOKINGS,
  CITIES,
  EXPERTS,
  FUNNEL,
  HEATMAP,
  NOW,
  REQUESTS,
  REVIEWS,
  SALONS,
  SALON_TYPES,
  SERIES,
  TICKETS,
  WITHDRAWALS,
  delta,
  salonById,
  sumRange,
} from "@/lib/data";
import { ago, compact, date, dateShort, fa, fa1, pct, toman, weekday } from "@/lib/format";
import { cn } from "@/lib/cn";

type Range = "7" | "30" | "90";

const TYPE_COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-5)", "var(--chart-3)", "var(--chart-6)", "var(--chart-4)", "var(--primary-300)"];

export default function DashboardPage() {
  const toast = useToast();
  const [range, setRange] = useState<Range>("30");
  const [metric, setMetric] = useState<"gmv" | "bookings">("gmv");
  const days = +range;

  const cur = sumRange(days);
  const prev = sumRange(days, days);
  const slice = SERIES.slice(-days);
  const activeSalons = SALONS.filter((s) => s.status === "active").length;

  const chartData = useMemo(() => {
    // group into buckets so 90 days stays readable
    const bucket = days === 90 ? 3 : 1;
    const out: { t: number; gmv: number; fee: number; bookings: number; completed: number; cancelled: number }[] = [];
    for (let i = 0; i < slice.length; i += bucket) {
      const g = slice.slice(i, i + bucket);
      out.push({
        t: g[0].t,
        gmv: g.reduce((a, p) => a + p.gmv, 0),
        fee: g.reduce((a, p) => a + p.fee, 0),
        bookings: g.reduce((a, p) => a + p.bookings, 0),
        completed: g.reduce((a, p) => a + p.completed, 0),
        cancelled: g.reduce((a, p) => a + p.cancelled, 0),
      });
    }
    return out;
  }, [slice, days]);

  const statusMix = useMemo(() => {
    const c = (s: string[]) => BOOKINGS.filter((b) => s.includes(b.status)).length;
    return [
      { name: "انجام‌شده", value: c(["completed"]), color: "var(--success)" },
      { name: "رزرو شده", value: c(["reserved"]), color: "var(--primary-500)" },
      { name: "لغو مشتری", value: c(["cancelled_customer", "cancelled_customer_late"]), color: "var(--caution)" },
      { name: "لغو/رد سالن", value: c(["cancelled_salon", "rejected"]), color: "var(--error)" },
      { name: "عدم حضور", value: c(["no_show"]), color: "var(--ink-3)" },
    ];
  }, []);

  const byType = useMemo(
    () =>
      SALON_TYPES.map((t) => {
        const ss = SALONS.filter((s) => s.typeId === t.id && s.status === "active");
        return { name: t.name, salons: ss.length, gmv: ss.reduce((a, s) => a + s.gmv30, 0) };
      })
        .filter((x) => x.salons)
        .sort((a, b) => b.gmv - a.gmv)
        .slice(0, 7),
    [],
  );
  const typeTotal = byType.reduce((a, t) => a + t.gmv, 0);

  const byCity = useMemo(() => {
    const rows = CITIES.map((c) => {
      const ss = SALONS.filter((s) => s.city === c.name && s.status === "active");
      return { name: c.name, salons: ss.length, gmv: ss.reduce((a, s) => a + s.gmv30, 0), bookings: ss.reduce((a, s) => a + s.bookings30, 0) };
    }).sort((a, b) => b.gmv - a.gmv);
    const max = rows[0].gmv;
    return rows.map((r) => ({ ...r, w: (r.gmv / max) * 100 }));
  }, []);

  const topSalons = [...SALONS].filter((s) => s.status === "active").sort((a, b) => b.gmv30 - a.gmv30).slice(0, 5);
  const topExperts = [...EXPERTS].sort((a, b) => b.revenue30 - a.revenue30).slice(0, 5);

  const payMix = { online: 0, salon: 0, wallet: 0 };
  BOOKINGS.forEach((b) => (payMix[b.payment] += 1));
  const completion = (cur.completed / cur.bookings) * 100;
  const cancelRate = (cur.cancelled / cur.bookings) * 100;
  const prevCancel = (prev.cancelled / prev.bookings) * 100;
  const avgBasket = cur.gmv / cur.bookings;
  const prevBasket = prev.gmv / prev.bookings;

  const attention = [
    { label: "درخواست سالن در انتظار بررسی", n: REQUESTS.filter((r) => r.status === "in_review").length, href: "/hq-1405/requests", icon: FileCheck2, tone: "text-info bg-info-soft" },
    { label: "درخواست برداشت در صف پرداخت", n: WITHDRAWALS.filter((w) => w.status === "requested").length, href: "/hq-1405/payouts", icon: Wallet, tone: "text-warning bg-warning-soft" },
    { label: "نظر گزارش‌شده", n: REVIEWS.filter((r) => r.status === "reported").length, href: "/hq-1405/reviews", icon: MessageSquareWarning, tone: "text-error bg-error-soft" },
    { label: "تیکت باز پشتیبانی", n: TICKETS.filter((t) => t.status === "open").length, href: "/hq-1405/support", icon: Headset, tone: "text-primary-500 bg-primary-50" },
  ];

  const upcomingToday = BOOKINGS.filter((b) => b.status === "reserved" && b.at > NOW && b.at - NOW < 86400000).length;

  return (
    <div>
      <PageHeader
        title="سلام، مدیر ارشد 👋"
        desc={
          <span className="flex items-center gap-1.5">
            <CalendarDays className="size-4" /> {weekday(NOW)}، {date(NOW)} · {fa(upcomingToday)} نوبت در ۲۴ ساعت آینده
          </span>
        }
        actions={
          <>
            <Segmented
              value={range}
              onChange={setRange}
              options={[
                { value: "7", label: "۷ روز" },
                { value: "30", label: "۳۰ روز" },
                { value: "90", label: "۹۰ روز" },
              ]}
            />
            <Button variant="secondary" onClick={() => toast({ title: "گزارش در حال آماده‌سازی است", desc: "فایل اکسل تا چند لحظه دیگر دانلود می‌شود", tone: "info" })}>
              <Download className="size-4" /> خروجی
            </Button>
          </>
        }
      />

      {/* ── KPI row ── */}
      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Item>
          <StatCard label="ارزش ناخالص رزروها (GMV)" value={cur.gmv} format={compact} suffix="تومان" delta={delta(cur.gmv, prev.gmv)} hint="نسبت به دوره قبل" icon={<Banknote />} spark={slice.map((p) => p.gmv)} color="var(--chart-1)" />
        </Item>
        <Item>
          <StatCard label="درآمد اینو (کارمزد)" value={cur.fee} format={compact} suffix="تومان" delta={delta(cur.fee, prev.fee)} hint="نسبت به دوره قبل" icon={<Percent />} spark={slice.map((p) => p.fee)} color="var(--chart-2)" />
        </Item>
        <Item>
          <StatCard label="رزروها" value={cur.bookings} delta={delta(cur.bookings, prev.bookings)} hint="نسبت به دوره قبل" icon={<CalendarCheck2 />} spark={slice.map((p) => p.bookings)} color="var(--chart-3)" />
        </Item>
        <Item>
          <StatCard label="مشتریان جدید" value={cur.newCustomers} delta={delta(cur.newCustomers, prev.newCustomers)} hint="نسبت به دوره قبل" icon={<UserPlus />} spark={slice.map((p) => p.newCustomers)} color="var(--chart-5)" />
        </Item>
      </Stagger>

      {/* ── secondary KPIs ── */}
      <Stagger delay={0.2} className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "نرخ تکمیل نوبت", value: pct(completion), d: delta(completion, (prev.completed / prev.bookings) * 100), icon: CalendarCheck2 },
          { label: "نرخ لغو", value: pct(cancelRate), d: delta(cancelRate, prevCancel), icon: XCircle, invert: true },
          { label: "سالن‌های فعال", value: fa(activeSalons), d: delta(cur.newSalons + activeSalons, activeSalons), icon: Store },
          { label: "میانگین ارزش هر رزرو", value: `${compact(avgBasket)}`, d: delta(avgBasket, prevBasket), icon: Banknote },
        ].map((k) => (
          <Item key={k.label} className="card flex items-center gap-3 p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-2 text-ink-2 ring-1 ring-line">
              <k.icon className="size-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs text-ink-3">{k.label}</p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-lg font-black">
                {k.value} <Delta value={k.d} invert={k.invert} />
              </p>
            </div>
          </Item>
        ))}
      </Stagger>

      {/* ── main chart + status donut ── */}
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="flex flex-col xl:col-span-2">
          <CardHeader
            title={metric === "gmv" ? "روند مالی" : "روند رزروها"}
            subtitle={metric === "gmv" ? "ارزش ناخالص رزروها و کارمزد اینو" : "رزروهای ثبت‌شده، انجام‌شده و لغوشده"}
            action={
              <Segmented
                size="sm"
                value={metric}
                onChange={setMetric}
                options={[
                  { value: "gmv", label: "مالی" },
                  { value: "bookings", label: "رزرو" },
                ]}
              />
            }
          />
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-4">
            {metric === "gmv" ? (
              <Legend items={[{ label: "GMV (محور راست)", color: "var(--chart-1)" }, { label: "کارمزد اینو (محور چپ)", color: "var(--chart-2)" }]} />
            ) : (
              <Legend items={[{ label: "کل رزروها", color: "var(--chart-1)" }, { label: "انجام‌شده", color: "var(--chart-3)" }, { label: "لغوشده", color: "var(--chart-4)" }]} />
            )}
            <span className="text-[11px] text-ink-3">{metric === "gmv" ? "ارقام به میلیون تومان" : "تعداد نوبت"}</span>
          </div>
          <motion.div key={metric + range} initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} className="h-[320px] min-h-[280px] flex-1 px-3 pb-4 pt-3">
            <ResponsiveContainer width="100%" height="100%">
              {metric === "gmv" ? (
                <ComposedChart data={chartData} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gGmv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.32} />
                      <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="var(--chart-grid)" strokeDasharray="4 4" />
                  <XAxis dataKey="t" reversed {...axisProps} tickFormatter={(t) => dateShort(t)} minTickGap={44} tickMargin={10} interval="preserveStartEnd" />
                  <YAxis yAxisId="l" orientation="right" {...axisProps} tickFormatter={(v) => fa1(v / 1e6)} width={44} tickCount={5} tickMargin={6} />
                  <YAxis yAxisId="r" orientation="left" {...axisProps} tickFormatter={(v) => fa1(v / 1e6)} width={36} tickCount={5} tickMargin={6} />
                  <Tooltip content={<ChartTooltip labelFormat={(t) => date(+t)} valueFormat={(v) => toman(v)} />} cursor={{ stroke: "var(--primary-300)", strokeDasharray: "4 4" }} />
                  <Area yAxisId="l" name="GMV" type="monotone" dataKey="gmv" stroke="var(--chart-1)" strokeWidth={2.5} fill="url(#gGmv)" animationDuration={1400} activeDot={{ r: 5, strokeWidth: 3, stroke: "var(--surface)" }} />
                  <Line yAxisId="r" name="کارمزد اینو" type="monotone" dataKey="fee" stroke="var(--chart-2)" strokeWidth={2} dot={false} animationDuration={1600} activeDot={{ r: 4 }} />
                </ComposedChart>
              ) : (
                <BarChart data={chartData} margin={{ top: 8, right: 0, left: 0, bottom: 0 }} barGap={2}>
                  <CartesianGrid vertical={false} stroke="var(--chart-grid)" strokeDasharray="4 4" />
                  <XAxis dataKey="t" reversed {...axisProps} tickFormatter={(t) => dateShort(t)} minTickGap={44} tickMargin={10} interval="preserveStartEnd" />
                  <YAxis orientation="right" {...axisProps} tickFormatter={(v) => fa(v)} width={36} tickCount={5} tickMargin={6} />
                  <Tooltip content={<ChartTooltip labelFormat={(t) => date(+t)} />} cursor={{ fill: "var(--primary-50)" }} />
                  <Bar name="کل رزروها" dataKey="bookings" fill="var(--chart-1)" radius={[6, 6, 0, 0]} maxBarSize={14} animationDuration={1200} />
                  <Bar name="انجام‌شده" dataKey="completed" fill="var(--chart-3)" radius={[6, 6, 0, 0]} maxBarSize={14} animationDuration={1400} />
                  <Bar name="لغوشده" dataKey="cancelled" fill="var(--chart-4)" radius={[6, 6, 0, 0]} maxBarSize={14} animationDuration={1600} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </motion.div>
        </Card>

        <Card className="flex flex-col">
          <CardHeader title="وضعیت رزروها" subtitle="توزیع همه نوبت‌ها بر اساس وضعیت" />
          <div className="px-5 pt-4">
            <Donut data={statusMix} center={fa(BOOKINGS.length)} centerLabel="کل نوبت‌ها" valueFormat={(v) => `${fa(v)} نوبت`} />
          </div>
          <div className="mt-auto space-y-1 p-5 pt-4">
            {statusMix.map((s) => (
              <div key={s.name} className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-surface-2">
                <span className="flex items-center gap-2 font-medium text-ink">
                  <span className="size-2.5 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
                <span className="font-bold">
                  {fa(s.value)} <span className="mr-1 text-xs font-semibold" style={{ color: s.color }}>{pct((s.value / BOOKINGS.length) * 100)}</span>
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* ── heatmap + attention ── */}
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="ساعات اوج رزرو" subtitle="تعداد نوبت‌ها بر اساس روز هفته و ساعت — برای برنامه‌ریزی کمپین و پشتیبانی" />
          <div className="p-5">
            <Heatmap data={HEATMAP} />
          </div>
        </Card>
        <Card className="flex flex-col">
          <CardHeader title="نیازمند اقدام" subtitle="کارهایی که منتظر تصمیم شما هستند" />
          <div className="flex flex-1 flex-col justify-between gap-2 p-5">
            {attention.map((a, i) => (
              <motion.div key={a.href} initial={{ opacity: 0, x: -12, filter: "blur(6px)" }} animate={{ opacity: 1, x: 0, filter: "blur(0px)" }} transition={{ delay: 0.3 + i * 0.08 }}>
                <Link href={a.href} className="group flex items-center gap-3 rounded-xl bg-surface-2 p-3 ring-1 ring-inset ring-line transition-all hover:bg-surface hover:shadow-ring">
                  <span className={cn("grid size-10 place-items-center rounded-xl", a.tone)}>
                    <a.icon className="size-[18px]" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-lg font-black leading-6">{fa(a.n)}</span>
                    <span className="block text-xs text-ink-2">{a.label}</span>
                  </span>
                  <ArrowLeft className="size-4 text-ink-3 transition-transform group-hover:-translate-x-1 group-hover:text-primary-500" />
                </Link>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {/* ── report boxes: masonry, each box fills the gap under the one above ── */}
      <div className="mt-4 columns-1 gap-4 md:columns-2 2xl:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
        <Card>
          <CardHeader title="GMV بر اساس نوع سالن" subtitle="سهم هر نوع سالن · ۳۰ روز اخیر" action={<span className="text-sm font-black text-ink">{compact(typeTotal)}</span>} />
          <div className="p-5">
            <div className="flex h-3 gap-0.5 overflow-hidden rounded-full">
              {byType.map((t, i) => (
                <motion.span
                  key={t.name}
                  title={t.name}
                  className="h-full first:rounded-r-full last:rounded-l-full"
                  style={{ background: TYPE_COLORS[i % TYPE_COLORS.length] }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(t.gmv / typeTotal) * 100}%` }}
                  transition={{ duration: 1, delay: 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                />
              ))}
            </div>
            <ul className="mt-5 space-y-3.5">
              {byType.map((t, i) => {
                const c = TYPE_COLORS[i % TYPE_COLORS.length];
                return (
                  <li key={t.name}>
                    <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="size-2.5 shrink-0 rounded-full" style={{ background: c }} />
                        <span className="truncate font-semibold text-ink">{t.name}</span>
                        <span className="shrink-0 text-xs text-ink-3">{fa(t.salons)} سالن</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2">
                        <span className="font-bold text-ink">{compact(t.gmv)}</span>
                        <span className="rounded-full px-1.5 py-0.5 text-[11px] font-bold" style={{ color: c, background: `color-mix(in oklab, ${c} 12%, transparent)` }}>
                          {pct((t.gmv / typeTotal) * 100)}
                        </span>
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(to left, ${c}, color-mix(in oklab, ${c} 55%, transparent))` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(t.gmv / byType[0].gmv) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Card>

        <Card>
          <CardHeader title="قیف رزرو مشتریان" subtitle="از بازدید سالن تا پرداخت موفق · ۳۰ روز" />
          <div className="p-5">
            <Funnel data={FUNNEL} />
          </div>
        </Card>

        <Card>
          <CardHeader title="روش پرداخت" subtitle="سهم هر روش از رزروها" />
          <div className="flex items-center justify-around gap-2 p-5">
            <RadialGauge value={(payMix.online / BOOKINGS.length) * 100} label="آنلاین" size={96} />
            <RadialGauge value={(payMix.salon / BOOKINGS.length) * 100} label="در سالن" color="var(--chart-2)" size={96} />
            <RadialGauge value={(payMix.wallet / BOOKINGS.length) * 100} label="کیف پول" color="var(--chart-3)" size={96} />
          </div>
        </Card>

        <Card>
          <CardHeader
            title="سالن‌های برتر"
            subtitle="بر اساس GMV در ۳۰ روز اخیر"
            action={
              <Link href="/hq-1405/salons" className="text-sm font-semibold text-primary-500 hover:underline">
                همه
              </Link>
            }
          />
          <div className="divide-y divide-line">
            {topSalons.map((s, i) => (
              <Link key={s.id} href={`/hq-1405/salons/${s.id}`} className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-surface-2">
                <span className="w-4 text-center text-sm font-black text-ink-3">{fa(i + 1)}</span>
                <SalonLogo name={s.name} hue={s.hue} size={38} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">
                    {s.name} {s.branch}
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-ink-3">
                    <Stars value={s.rating} size={11} /> {fa(s.rating)} · {s.city}
                  </p>
                </div>
                <div className="shrink-0 text-left">
                  <p className="text-sm font-bold">{compact(s.gmv30)}</p>
                  <p className="text-[11px] text-ink-3">{fa(s.bookings30)} رزرو</p>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="عملکرد شهرها" subtitle="سهم هر شهر از GMV ماه جاری" />
          <div className="space-y-4 p-5">
            {byCity.map((c, i) => (
              <div key={c.name}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-semibold">
                    <span className="grid size-6 place-items-center rounded-full bg-surface-2 text-[11px] text-ink-2 ring-1 ring-line">{fa(i + 1)}</span>
                    {c.name}
                    <span className="text-xs font-normal text-ink-3">{fa(c.salons)} سالن</span>
                  </span>
                  <span className="font-bold">{compact(c.gmv)}</span>
                </div>
                <Progress value={c.w} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="متخصصان پردرآمد" subtitle="درآمد ۳۰ روز اخیر" />
          <div className="divide-y divide-line">
            {topExperts.map((e, i) => (
              <div key={e.id} className="flex items-center gap-3 px-5 py-3">
                <span className="w-4 text-center text-sm font-black text-ink-3">{fa(i + 1)}</span>
                <Avatar name={e.name} hue={e.hue} size={34} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{e.name}</p>
                  <p className="truncate text-xs text-ink-3">{salonById(e.salonId)?.name}</p>
                </div>
                <span className="shrink-0 text-sm font-bold">{compact(e.revenue30)}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader
            title="رویدادهای زنده"
            subtitle="آخرین اتفاق‌های پلتفرم"
            action={
              <Badge tone="success">
                <span className="live-dot -mr-0.5 size-1.5 rounded-full" /> زنده
              </Badge>
            }
          />
          <ul className="relative p-5 pt-3">
            <span className="absolute bottom-6 right-[27px] top-5 w-px bg-line" />
            {ACTIVITY.slice(0, 5).map((a, i) => (
              <motion.li key={i} className="relative flex gap-3 py-2" initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.4 + i * 0.1 }}>
                <span className="relative z-10 mt-1.5 size-3 shrink-0 rounded-full bg-surface ring-[3px] ring-primary-500" />
                <div className="min-w-0">
                  <p className="text-sm leading-6">{a.text}</p>
                  <p className="text-xs text-ink-3">{ago(a.at)}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </Card>
      </div>

      {/* ── latest bookings ── */}
      <Card>
        <CardHeader
          title="آخرین رزروها"
          action={
            <Link href="/hq-1405/bookings" className="text-sm font-semibold text-primary-500 hover:underline">
              همه رزروها
            </Link>
          }
        />
        <div className="grid gap-px overflow-hidden rounded-b-2xl bg-line sm:grid-cols-2 xl:grid-cols-4">
          {BOOKINGS.filter((b) => b.at < NOW)
            .slice(0, 4)
            .map((b) => {
              const s = salonById(b.salonId)!;
              return (
                <div key={b.id} className="bg-surface p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-ink-3" dir="ltr">
                      {b.id}
                    </span>
                    <Badge tone={b.status === "completed" ? "success" : b.status === "no_show" ? "caution" : "neutral"}>
                      {b.status === "completed" ? "انجام‌شده" : b.status === "no_show" ? "عدم حضور" : "لغو"}
                    </Badge>
                  </div>
                  <p className="mt-3 truncate text-sm font-bold">{b.services.map((x) => x.name).join("، ")}</p>
                  <p className="truncate text-xs text-ink-3">
                    {s.name} {s.branch}
                  </p>
                  <p className="mt-3 text-base font-black text-primary-500">{toman(b.amount)}</p>
                </div>
              );
            })}
        </div>
      </Card>
    </div>
  );
}
