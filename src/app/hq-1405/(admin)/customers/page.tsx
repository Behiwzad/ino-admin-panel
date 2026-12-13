"use client";

import { Apple, Ban, Globe, Lock, Smartphone, Unlock, UserPlus, Users, Wallet } from "@/components/icons";
import { useMemo, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, Row } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { Legend, MiniStat, PageHeader, SearchBox, StatCard } from "@/components/ui/kit";
import { Avatar } from "@/components/ui/misc";
import { Item, Stagger } from "@/components/ui/motion";
import { Drawer, Modal, useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { DataTable, type Column } from "@/components/ui/table";
import { BOOKINGS, CUSTOMERS, NOW, salonById, type Customer } from "@/lib/data";
import { ago, compact, date, dateTime, fa, phone, toman } from "@/lib/format";
import { useList, useQueryParam } from "@/lib/hooks";
import { BOOKING_STATUS } from "@/lib/status";

const DEVICE = { android: { label: "اندروید", icon: Smartphone }, ios: { label: "iOS", icon: Apple }, web: { label: "وب", icon: Globe } };
const LANG = { fa: "فارسی", en: "English", tr: "Türkçe" };

export default function CustomersPage() {
  const toast = useToast();
  const { rows, patch } = useList<Customer>(CUSTOMERS);
  const [q, setQ] = useQueryParam("q");
  const [tab, setTab] = useState<"all" | "active" | "blocked" | "new" | "risky">("all");
  const [sel, setSel] = useState<Customer | null>(null);
  const [walletOpen, setWalletOpen] = useState(false);
  const [blockOpen, setBlockOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [dir, setDir] = useState<"credit" | "debit">("credit");
  const [reason, setReason] = useState("");

  const filtered = useMemo(
    () =>
      rows.filter((c) => {
        if (tab === "active" && c.status !== "active") return false;
        if (tab === "blocked" && c.status !== "blocked") return false;
        if (tab === "new" && NOW - c.joinedAt > 30 * 86400000) return false;
        if (tab === "risky" && c.noShows + c.cancels < 3) return false;
        return !q || `${c.name} ${c.phone} ${c.id} ${c.city}`.includes(q);
      }),
    [rows, tab, q],
  );

  const dev = (["android", "ios", "web"] as const).map((d, i) => ({ name: DEVICE[d].label, value: rows.filter((c) => c.device === d).length, color: ["var(--chart-3)", "var(--chart-1)", "var(--chart-2)"][i] }));

  const columns: Column<Customer>[] = [
    {
      key: "n",
      header: "مشتری",
      sort: (c) => c.name,
      cell: (c) => (
        <div className="flex items-center gap-3">
          <Avatar name={c.name} hue={c.hue} />
          <div>
            <p className="font-bold">{c.name}</p>
            <p className="text-xs text-ink-3" dir="ltr">
              {phone(c.phone)}
            </p>
          </div>
        </div>
      ),
    },
    { key: "city", header: "شهر", cell: (c) => c.city },
    { key: "b", header: "رزروها", sort: (c) => c.bookings, cell: (c) => fa(c.bookings) },
    { key: "s", header: "مجموع خرید", sort: (c) => c.spent, cell: (c) => <span className="font-bold">{compact(c.spent)}</span> },
    { key: "w", header: "کیف پول", sort: (c) => c.wallet, cell: (c) => (c.wallet ? toman(c.wallet) : <span className="text-ink-3">—</span>) },
    { key: "ns", header: "لغو / عدم حضور", cell: (c) => <span className={c.noShows + c.cancels >= 3 ? "font-semibold text-error" : "text-ink-2"}>{fa(c.cancels)} / {fa(c.noShows)}</span>, hideOnMobile: true },
    { key: "d", header: "دستگاه", cell: (c) => { const D = DEVICE[c.device]; return <span className="inline-flex items-center gap-1 text-ink-2"><D.icon className="size-3.5" />{D.label}</span>; }, hideOnMobile: true },
    { key: "la", header: "آخرین فعالیت", sort: (c) => c.lastActive, cell: (c) => <span className="text-xs text-ink-3">{ago(c.lastActive, NOW)}</span> },
    { key: "st", header: "وضعیت", cell: (c) => <StatusBadge meta={{ active: { label: "فعال", tone: "success" }, blocked: { label: "مسدود", tone: "error" } }} value={c.status} /> },
  ];

  const cb = sel ? BOOKINGS.filter((b) => b.customerId === sel.id) : [];

  return (
    <div>
      <PageHeader title="مشتریان" desc="کاربران اپلیکیشن مشتری اینو" />
      <Stagger className="mb-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Item>
          <StatCard label="کل مشتریان" value={rows.length * 214} icon={<Users />} delta={12.4} hint="ماه جاری" />
        </Item>
        <Item>
          <StatCard label="ثبت‌نام ۳۰ روز اخیر" value={rows.filter((c) => NOW - c.joinedAt < 30 * 86400000).length * 214} icon={<UserPlus />} color="var(--chart-3)" delta={8.1} />
        </Item>
        <Item>
          <StatCard label="موجودی کیف پول مشتریان" value={rows.reduce((a, c) => a + c.wallet, 0) * 9} format={compact} suffix="تومان" icon={<Wallet />} color="var(--chart-2)" />
        </Item>
        <Item>
          <Card className="flex h-full items-center gap-4 p-5">
            <div className="size-24 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={dev} dataKey="value" innerRadius={28} outerRadius={44} paddingAngle={3} stroke="none" cornerRadius={4}>
                    {dev.map((d) => (
                      <Cell key={d.name} fill={d.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-ink-2">پلتفرم کاربران</p>
              <div className="space-y-1">
                <Legend items={dev.map((d) => ({ label: `${d.name} ${fa(Math.round((d.value / rows.length) * 100))}٪`, color: d.color }))} />
              </div>
            </div>
          </Card>
        </Item>
      </Stagger>

      <Card>
        <div className="flex flex-wrap items-center gap-3 p-4">
          <Segmented
            size="sm"
            value={tab}
            onChange={setTab}
            options={[
              { value: "all", label: "همه", count: rows.length },
              { value: "active", label: "فعال" },
              { value: "new", label: "جدید" },
              { value: "risky", label: "پرریسک" },
              { value: "blocked", label: "مسدود", count: rows.filter((c) => c.status === "blocked").length },
            ]}
          />
          <SearchBox value={q} onChange={setQ} placeholder="نام، موبایل یا کد مشتری" className="w-full sm:mr-auto sm:w-72" />
        </div>
        <DataTable rows={filtered} columns={columns} rowKey={(c) => c.id} onRowClick={setSel} onReset={() => { setTab("all"); setQ(""); }} />
      </Card>

      <Drawer
        open={!!sel}
        onClose={() => setSel(null)}
        title="پرونده مشتری"
        subtitle={sel?.id}
        footer={
          sel && (
            <>
              <Button variant="secondary" className={`flex-1 ${sel.status === "active" ? "text-error" : "text-success"}`} onClick={() => setBlockOpen(true)}>
                {sel.status === "active" ? <Lock className="size-4" /> : <Unlock className="size-4" />}
                {sel.status === "active" ? "مسدود کردن" : "رفع مسدودی"}
              </Button>
              <Button variant="primary" className="flex-1 justify-center" onClick={() => setWalletOpen(true)}>
                <Wallet className="size-4" /> اصلاح کیف پول
              </Button>
            </>
          )
        }
      >
        {sel && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar name={sel.name} hue={sel.hue} size={64} />
              <div>
                <p className="text-lg font-black">{sel.name}</p>
                <p className="text-sm text-ink-3" dir="ltr">
                  {phone(sel.phone)}
                </p>
              </div>
              {sel.status === "blocked" && <Badge tone="error" className="mr-auto">مسدود</Badge>}
            </div>
            <div className="grid grid-cols-3 gap-2">
              <MiniStat label="رزروها" value={fa(sel.bookings)} />
              <MiniStat label="مجموع خرید" value={compact(sel.spent)} tone="primary" />
              <MiniStat label="کیف پول" value={toman(sel.wallet)} tone="success" />
            </div>
            <div className="divide-y divide-line rounded-xl px-4 ring-1 ring-inset ring-line">
              <Row label="شهر" value={sel.city} />
              <Row label="زبان اپ" value={LANG[sel.language]} />
              <Row label="دستگاه" value={DEVICE[sel.device].label} />
              <Row label="لغو / عدم حضور" value={`${fa(sel.cancels)} / ${fa(sel.noShows)}`} />
              <Row label="عضویت" value={date(sel.joinedAt)} />
              <Row label="آخرین فعالیت" value={ago(sel.lastActive, NOW)} />
            </div>
            <Card>
              <CardHeader title="تاریخچه رزرو" />
              <div className="space-y-2 p-4">
                {cb.slice(0, 8).map((b) => (
                  <div key={b.id} className="flex items-center justify-between rounded-xl bg-surface-2 px-3 py-2.5 text-sm ring-1 ring-inset ring-line">
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{salonById(b.salonId)?.name}</p>
                      <p className="truncate text-xs text-ink-3">
                        {b.services.map((s) => s.name).join("، ")} · {dateTime(b.at)}
                      </p>
                    </div>
                    <StatusBadge meta={BOOKING_STATUS} value={b.status} />
                  </div>
                ))}
                {!cb.length && <p className="py-4 text-center text-sm text-ink-3">رزروی در دوره نمایش ثبت نشده</p>}
              </div>
            </Card>
          </div>
        )}
      </Drawer>

      <Modal
        open={walletOpen}
        onClose={() => setWalletOpen(false)}
        icon={<Wallet />}
        title="اصلاح موجودی کیف پول"
        desc="این تراکنش با نام شما در لاگ فعالیت ثبت می‌شود."
        footer={
          <>
            <Button onClick={() => setWalletOpen(false)}>انصراف</Button>
            <Button
              variant="primary"
              disabled={!+amount || !reason}
              onClick={() => {
                if (!sel) return;
                const v = +amount * (dir === "credit" ? 1 : -1);
                const w = Math.max(0, sel.wallet + v);
                patch(sel.id, { wallet: w });
                setSel({ ...sel, wallet: w });
                setWalletOpen(false);
                setAmount("");
                setReason("");
                toast({ title: dir === "credit" ? "کیف پول شارژ شد" : "از کیف پول کسر شد", desc: toman(Math.abs(v)), tone: "success" });
              }}
            >
              ثبت تراکنش
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <Segmented value={dir} onChange={setDir} options={[{ value: "credit", label: "افزایش" }, { value: "debit", label: "کاهش" }]} />
          <Field label="مبلغ (تومان)">
            <Input inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} placeholder="۰" dir="ltr" />
          </Field>
          <Field label="دلیل">
            <Select value={reason} onChange={(e) => setReason(e.target.value)}>
              <option value="">انتخاب کنید</option>
              <option>جبران خسارت مشتری</option>
              <option>بازگشت دستی بیعانه</option>
              <option>هدیه کمپین</option>
              <option>اصلاح خطای سیستم</option>
            </Select>
          </Field>
        </div>
      </Modal>

      <Modal
        open={blockOpen}
        onClose={() => setBlockOpen(false)}
        tone={sel?.status === "active" ? "error" : "success"}
        icon={sel?.status === "active" ? <Ban /> : <Unlock />}
        title={sel?.status === "active" ? "مسدود کردن حساب" : "رفع مسدودی حساب"}
        desc={sel?.status === "active" ? "کاربر هنگام ورود پیام «حساب شما مسدود شده است» را می‌بیند و نمی‌تواند رزرو کند." : "کاربر دوباره می‌تواند وارد شود و رزرو کند."}
        footer={
          <>
            <Button onClick={() => setBlockOpen(false)}>انصراف</Button>
            <Button
              variant={sel?.status === "active" ? "danger" : "success"}
              onClick={() => {
                if (!sel) return;
                const s = sel.status === "active" ? "blocked" : "active";
                patch(sel.id, { status: s });
                setSel({ ...sel, status: s });
                setBlockOpen(false);
                toast({ title: s === "blocked" ? "حساب مسدود شد" : "مسدودی برداشته شد", tone: s === "blocked" ? "error" : "success" });
              }}
            >
              {sel?.status === "active" ? "مسدود کن" : "رفع مسدودی"}
            </Button>
          </>
        }
      >
        {sel?.status === "active" && (
          <Field label="دلیل (برای پشتیبانی)">
            <Textarea placeholder="مثلاً: عدم حضور مکرر، رفتار نامناسب…" />
          </Field>
        )}
      </Modal>
    </div>
  );
}
