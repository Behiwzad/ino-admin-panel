"use client";

import { ArrowDownLeft, ArrowUpRight, Download, Landmark, PiggyBank, ShieldCheck, Wallet } from "@/components/icons";
import { useMemo, useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Donut, axisProps } from "@/components/charts";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { ChartTooltip, Legend, PageHeader, SearchBox, StatCard } from "@/components/ui/kit";
import { Item, Stagger } from "@/components/ui/motion";
import { useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { DataTable, type Column } from "@/components/ui/table";
import { CUSTOMERS, SALONS, SERIES, TRANSACTIONS, sumRange, delta, type Tx } from "@/lib/data";
import { compact, dateShort, dateTime, date, fa, toman } from "@/lib/format";
import { TX_STATUS, TX_TYPE } from "@/lib/status";
import { cn } from "@/lib/cn";

export default function FinancePage() {
  const toast = useToast();
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [q, setQ] = useState("");
  const [range, setRange] = useState<"30" | "90">("30");

  const cur = sumRange(+range);
  const prev = sumRange(+range, +range);
  const salonWallets = SALONS.reduce((a, s) => a + s.wallet, 0);
  const custWallets = CUSTOMERS.reduce((a, c) => a + c.wallet, 0) * 9;

  const flow = useMemo(
    () =>
      SERIES.slice(-+range).map((p) => ({
        t: p.t,
        in: Math.round(p.gmv * 0.1 + p.newCustomers * 120000),
        out: Math.round(p.gmv * 0.085),
        fee: p.fee,
      })),
    [range],
  );
  const weeks = useMemo(() => {
    const out: { t: number; in: number; out: number }[] = [];
    for (let i = 0; i < flow.length; i += 7) {
      const g = flow.slice(i, i + 7);
      out.push({ t: g[0].t, in: g.reduce((a, p) => a + p.in, 0), out: -g.reduce((a, p) => a + p.out, 0) });
    }
    return out;
  }, [flow]);

  const mix = Object.entries(TX_TYPE).map(([k, v], i) => ({
    name: v.label,
    value: TRANSACTIONS.filter((t) => t.type === k).reduce((a, t) => a + t.amount, 0),
    color: ["var(--chart-1)", "var(--chart-5)", "var(--chart-4)", "var(--chart-3)", "var(--error)", "var(--ink-3)"][i],
  }));

  const filtered = TRANSACTIONS.filter((t) => (type === "all" || t.type === type) && (status === "all" || t.status === status) && (!q || `${t.party} ${t.id} ${t.ref}`.includes(q)));

  const columns: Column<Tx>[] = [
    {
      key: "type",
      header: "نوع",
      cell: (t) => {
        const m = TX_TYPE[t.type];
        return (
          <span className="flex items-center gap-2.5">
            <span className={cn("grid size-8 place-items-center rounded-full", m.sign > 0 ? "bg-success-soft text-success" : "bg-error-soft text-error")}>
              {m.sign > 0 ? <ArrowDownLeft className="size-4" /> : <ArrowUpRight className="size-4" />}
            </span>
            <span className="font-semibold">{m.label}</span>
          </span>
        );
      },
    },
    { key: "party", header: "طرف حساب", cell: (t) => <span className="text-ink-2">{t.party}</span> },
    { key: "amount", header: "مبلغ", sort: (t) => t.amount, cell: (t) => <span className={cn("font-bold", TX_TYPE[t.type].sign > 0 ? "text-success-ink" : "text-error-ink")}>{TX_TYPE[t.type].sign > 0 ? "+" : "−"}{toman(t.amount)}</span> },
    { key: "gw", header: "درگاه", cell: (t) => <span className="text-xs text-ink-3">{t.gateway ?? "داخلی"}</span>, hideOnMobile: true },
    { key: "ref", header: "شماره پیگیری", cell: (t) => <span className="font-mono text-xs text-ink-3" dir="ltr">{t.ref}</span>, hideOnMobile: true },
    { key: "at", header: "زمان", sort: (t) => t.at, cell: (t) => <span className="text-xs">{dateTime(t.at)}</span> },
    { key: "st", header: "وضعیت", cell: (t) => <StatusBadge meta={TX_STATUS} value={t.status} /> },
  ];

  return (
    <div>
      <PageHeader
        title="تراکنش‌ها و جریان مالی"
        desc="دفتر کل اینو: بیعانه‌ها، کارمزد، کیف پول‌ها، بازگشت وجه و برداشت‌ها"
        actions={
          <>
            <Segmented value={range} onChange={setRange} options={[{ value: "30", label: "۳۰ روز" }, { value: "90", label: "۹۰ روز" }]} />
            <Button onClick={() => toast({ title: "خروجی دفتر کل آماده شد", tone: "success" })}>
              <Download className="size-4" /> خروجی
            </Button>
          </>
        }
      />

      <Stagger className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Item>
          <Card className="brand-gradient relative h-full overflow-hidden p-5 text-white shadow-fancy">
            <div className="grain absolute inset-0 opacity-10" />
            <div className="absolute -left-10 -top-10 size-40 rounded-full bg-white/20 blur-2xl" />
            <p className="relative flex items-center gap-2 text-sm text-white/80">
              <Landmark className="size-4" /> درآمد خالص اینو
            </p>
            <p className="relative mt-3 text-3xl font-black">{compact(cur.fee)}</p>
            <p className="relative mt-1 text-xs text-white/70">تومان · {fa(+range)} روز اخیر</p>
            <Badge className="relative mt-4 bg-white/15 text-white ring-white/25" dot={false}>
              {delta(cur.fee, prev.fee) >= 0 ? "▲" : "▼"} {fa(Math.abs(delta(cur.fee, prev.fee)))}٪ نسبت به دوره قبل
            </Badge>
          </Card>
        </Item>
        <Item>
          <StatCard label="بیعانه‌های دریافتی" value={cur.gmv * 0.1} format={compact} suffix="تومان" icon={<ShieldCheck />} delta={delta(cur.gmv, prev.gmv)} color="var(--chart-1)" />
        </Item>
        <Item>
          <StatCard label="کیف پول سالن‌ها" value={salonWallets} format={compact} suffix="تومان" icon={<Wallet />} hint="تعهد پرداخت به سالن‌ها" color="var(--chart-3)" />
        </Item>
        <Item>
          <StatCard label="کیف پول مشتریان" value={custWallets} format={compact} suffix="تومان" icon={<PiggyBank />} hint="شامل بیعانه‌های برگشتی" color="var(--chart-2)" />
        </Item>
      </Stagger>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="ورودی و خروجی هفتگی" subtitle="بیعانه + شارژ کیف پول در برابر برداشت + بازگشت وجه" action={<Legend items={[{ label: "ورودی", color: "var(--chart-3)" }, { label: "خروجی", color: "var(--error)" }]} />} />
          <div className="h-72 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeks} stackOffset="sign">
                <CartesianGrid vertical={false} stroke="var(--chart-grid)" strokeDasharray="4 4" />
                <XAxis dataKey="t" reversed {...axisProps} tickFormatter={(t) => dateShort(t)} />
                <YAxis orientation="right" {...axisProps} tickFormatter={(v) => compact(Math.abs(v))} width={70} />
                <Tooltip content={<ChartTooltip labelFormat={(t) => `هفته ${date(+t)}`} valueFormat={(v) => toman(Math.abs(v))} />} cursor={{ fill: "var(--primary-50)" }} />
                <Bar name="ورودی" dataKey="in" stackId="a" fill="var(--chart-3)" radius={[6, 6, 0, 0]} maxBarSize={36} />
                <Bar name="خروجی" dataKey="out" stackId="a" fill="var(--error)" radius={[6, 6, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <CardHeader title="ترکیب تراکنش‌ها" subtitle="بر اساس مبلغ" />
          <div className="p-4">
            <Donut data={mix} center={compact(mix.reduce((a, m) => a + m.value, 0))} centerLabel="تومان" valueFormat={(v) => toman(v)} height={200} />
            <div className="mt-3 grid grid-cols-2 gap-2">
              {mix.map((m) => (
                <span key={m.name} className="flex items-center gap-1.5 text-xs text-ink-2">
                  <span className="size-2 rounded-full" style={{ background: m.color }} /> {m.name}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader title="روند کارمزد روزانه" subtitle="درآمد اینو از نوبت‌های انجام‌شده" />
        <div className="h-48 px-2 pb-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={flow}>
              <defs>
                <linearGradient id="gFee" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="t" reversed {...axisProps} tickFormatter={(t) => dateShort(t)} minTickGap={30} />
              <YAxis orientation="right" {...axisProps} tickFormatter={(v) => compact(v)} width={60} />
              <Tooltip content={<ChartTooltip labelFormat={(t) => date(+t)} valueFormat={(v) => toman(v)} />} />
              <Area name="کارمزد" dataKey="fee" type="monotone" stroke="var(--chart-2)" strokeWidth={2} fill="url(#gFee)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="mt-4">
        <div className="flex flex-wrap items-center gap-3 p-4">
          <p className="font-bold">دفتر تراکنش‌ها</p>
          <div className="flex w-full flex-wrap gap-2 md:mr-auto md:w-auto">
            <Select value={type} onChange={(e) => setType(e.target.value)} className="w-40">
              <option value="all">همه انواع</option>
              {Object.entries(TX_TYPE).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </Select>
            <Select value={status} onChange={(e) => setStatus(e.target.value)} className="w-32">
              <option value="all">همه وضعیت‌ها</option>
              {Object.entries(TX_STATUS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </Select>
            <SearchBox value={q} onChange={setQ} placeholder="طرف حساب یا شماره پیگیری" className="w-full sm:w-60" />
          </div>
        </div>
        <DataTable rows={filtered} columns={columns} rowKey={(t) => t.id} onReset={() => { setType("all"); setStatus("all"); setQ(""); }} />
      </Card>
    </div>
  );
}
