"use client";

import { Download } from "@/components/icons";
import { useMemo } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Donut, Funnel, Heatmap, axisProps } from "@/components/charts";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { ChartTooltip, Legend, PageHeader } from "@/components/ui/kit";
import { Avatar } from "@/components/ui/misc";
import { Reveal } from "@/components/ui/motion";
import { useToast } from "@/components/ui/overlay";
import { BOOKINGS, CITIES, COHORT, CUSTOMERS, EXPERTS, FUNNEL, HEATMAP, SALONS, SALON_TYPES, SERIES, TIERS, type Tier } from "@/lib/data";
import { compact, dateShort, date, fa, monthName, pct, toman, fa1 } from "@/lib/format";

export default function ReportsPage() {
  const toast = useToast();

  const monthly = useMemo(() => {
    const out: { m: string; gmv: number; fee: number; bookings: number; customers: number }[] = [];
    for (let i = 0; i < SERIES.length; i += 30) {
      const g = SERIES.slice(i, i + 30);
      out.push({ m: monthName(g[0].t), gmv: g.reduce((a, p) => a + p.gmv, 0), fee: g.reduce((a, p) => a + p.fee, 0), bookings: g.reduce((a, p) => a + p.bookings, 0), customers: g.reduce((a, p) => a + p.newCustomers, 0) });
    }
    return out;
  }, []);

  const cancelReasons = [
    { name: "تغییر برنامه مشتری", value: 41, color: "var(--chart-1)" },
    { name: "عدم حضور", value: 22, color: "var(--chart-4)" },
    { name: "تعطیلی سالن", value: 14, color: "var(--error)" },
    { name: "پیدا کردن زمان بهتر", value: 13, color: "var(--chart-2)" },
    { name: "سایر", value: 10, color: "var(--ink-3)" },
  ];

  const tierRev = ([1, 2, 3] as Tier[]).map((t) => {
    const ids = SALON_TYPES.filter((x) => x.tier === t).map((x) => x.id);
    const ss = SALONS.filter((s) => ids.includes(s.typeId) && s.status === "active");
    return { name: TIERS[t].split("·")[1].trim(), gmv: ss.reduce((a, s) => a + s.gmv30, 0), salons: ss.length };
  });

  const radar = CITIES.map((c) => {
    const ss = SALONS.filter((s) => s.city === c.name && s.status === "active");
    const avg = (f: (s: (typeof ss)[number]) => number) => (ss.length ? ss.reduce((a, s) => a + f(s), 0) / ss.length : 0);
    return { city: c.name, rating: avg((s) => s.rating) * 20, completion: avg((s) => s.completion), volume: Math.min(100, ss.length * 8) };
  });

  const experts = [...EXPERTS].filter((e) => e.rating).sort((a, b) => b.rating * b.completed - a.rating * a.completed).slice(0, 8);
  const gender = [
    { name: "خانم", value: CUSTOMERS.filter((c) => c.gender === "f").length, color: "var(--chart-2)" },
    { name: "آقا", value: CUSTOMERS.filter((c) => c.gender === "m").length, color: "var(--chart-1)" },
  ];
  const leadTime = [
    { d: "همان روز", n: 18 },
    { d: "۱ روز", n: 27 },
    { d: "۲-۳ روز", n: 24 },
    { d: "۴-۷ روز", n: 19 },
    { d: "+۷ روز", n: 12 },
  ];

  return (
    <div>
      <PageHeader
        title="گزارش‌ها و تحلیل"
        desc="تحلیل رشد، رفتار مشتری، نگهداشت و عملکرد شهرها و سالن‌ها"
        actions={
          <Button onClick={() => toast({ title: "گزارش PDF در حال ساخت است", tone: "info" })}>
            <Download className="size-4" /> دانلود گزارش
          </Button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="flex flex-col xl:col-span-2">
          <CardHeader title="رشد ماهانه" subtitle="GMV و کارمزد اینو در ۶ ماه اخیر · میلیون تومان" action={<Legend items={[{ label: "GMV", color: "var(--chart-1)" }, { label: "کارمزد", color: "var(--chart-2)" }]} />} />
          <div className="h-72 flex-1 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly} barGap={6}>
                <defs>
                  <linearGradient id="rg1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.5} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="var(--chart-grid)" strokeDasharray="4 4" />
                <XAxis dataKey="m" reversed {...axisProps} tickMargin={10} />
                <YAxis yAxisId="l" orientation="right" {...axisProps} tickFormatter={(v) => fa1(v / 1e6)} width={48} tickCount={5} tickMargin={6} />
                <YAxis yAxisId="r" orientation="left" {...axisProps} tickFormatter={(v) => fa1(v / 1e6)} width={40} tickCount={5} tickMargin={6} />
                <Tooltip content={<ChartTooltip valueFormat={(v) => toman(v)} />} cursor={{ fill: "var(--primary-50)" }} />
                <Bar yAxisId="l" name="GMV" dataKey="gmv" fill="url(#rg1)" radius={[8, 8, 0, 0]} maxBarSize={40} />
                <Bar yAxisId="r" name="کارمزد" dataKey="fee" fill="var(--chart-2)" radius={[8, 8, 0, 0]} maxBarSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <CardHeader title="قیف تبدیل" subtitle="۳۰ روز اخیر" />
          <div className="p-5">
            <Funnel data={FUNNEL} />
            <p className="mt-4 rounded-xl bg-primary-50 p-3 text-xs leading-6 text-ink-2 ring-1 ring-inset ring-primary-200/60">
              بیشترین ریزش بین «بازدید سالن» و «انتخاب خدمت» است ({pct((1 - FUNNEL[1].value / FUNNEL[0].value) * 100, 0)}). نمایش قیمت‌ها در کارت سالن می‌تواند کمک کند.
            </p>
          </div>
        </Card>
      </div>

      <Reveal className="mt-4">
        <Card>
          <CardHeader title="نگهداشت مشتریان (Cohort)" subtitle="درصد مشتریانی که در ماه‌های بعد از اولین رزرو دوباره رزرو کرده‌اند" />
          <div className="overflow-x-auto p-5">
            <table className="w-full min-w-[640px] border-separate border-spacing-1 text-center text-xs">
              <thead>
                <tr className="text-ink-3">
                  <th className="text-right font-semibold">ماه ورود</th>
                  <th className="font-semibold">مشتریان</th>
                  {Array.from({ length: 6 }, (_, i) => (
                    <th key={i} className="font-semibold">
                      ماه {fa(i)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COHORT.map((c) => (
                  <tr key={c.month}>
                    <td className="text-right font-semibold">{c.month}</td>
                    <td className="text-ink-2">{fa(c.size)}</td>
                    {Array.from({ length: 6 }, (_, i) => {
                      const v = c.ret[i];
                      return (
                        <td key={i} className="h-10 rounded-lg font-bold" style={v !== undefined ? { background: `color-mix(in oklab, var(--primary-500) ${v}%, var(--surface-2))`, color: v > 45 ? "white" : "var(--ink)" } : undefined}>
                          {v !== undefined ? `${fa(v)}٪` : ""}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </Reveal>

      {/* report boxes in a masonry flow — each box tucks under the one above, no gaps */}
      <div className="mt-4 columns-1 gap-4 md:columns-2 2xl:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
        <Reveal delay={0.0}>
          <Card>
          <CardHeader title="دلایل لغو نوبت" />
          <div className="p-4">
            <Donut data={cancelReasons} center={fa(cancelReasons.reduce((a, b) => a + b.value, 0))} centerLabel="درصد" valueFormat={(v) => `${fa(v)}٪`} height={190} />
            <div className="mt-3 space-y-1.5">
              {cancelReasons.map((c) => (
                <div key={c.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-ink-2">
                    <span className="size-2 rounded-full" style={{ background: c.color }} /> {c.name}
                  </span>
                  <b>{fa(c.value)}٪</b>
                </div>
              ))}
            </div>
          </div>
        </Card>
        </Reveal>
        <Reveal delay={0.05}>
          <Card>
          <CardHeader title="درآمد بر اساس پله کارمزد" />
          <div className="space-y-4 p-5">
            {tierRev.map((t, i) => (
              <div key={t.name} className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl text-sm font-black text-white" style={{ background: ["var(--chart-3)", "var(--chart-1)", "var(--chart-2)"][i] }}>
                  {fa(i + 1)}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-ink-3">{fa(t.salons)} سالن فعال</p>
                </div>
                <p className="font-black">{compact(t.gmv)}</p>
              </div>
            ))}
            <div className="border-t border-line pt-4">
              <p className="mb-2 text-sm font-semibold">جنسیت مشتریان</p>
              <Donut data={gender} center={pct((gender[0].value / CUSTOMERS.length) * 100, 0)} centerLabel="خانم" height={150} />
            </div>
          </div>
        </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card>
          <CardHeader title="کیفیت شهرها" subtitle="امتیاز، نرخ تکمیل و حجم سالن" />
          <div className="h-72 p-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radar} outerRadius="72%">
                <PolarGrid stroke="var(--chart-grid)" />
                <PolarAngleAxis dataKey="city" tick={{ fill: "var(--ink-2)", fontSize: 11 }} />
                <Radar name="امتیاز" dataKey="rating" stroke="var(--chart-1)" fill="var(--chart-1)" fillOpacity={0.25} />
                <Radar name="تکمیل" dataKey="completion" stroke="var(--chart-3)" fill="var(--chart-3)" fillOpacity={0.15} />
                <Radar name="حجم" dataKey="volume" stroke="var(--chart-2)" fill="var(--chart-2)" fillOpacity={0.15} />
                <Tooltip content={<ChartTooltip valueFormat={(v) => fa(v)} />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        </Reveal>
        <Reveal delay={0.0}>
          <Card>
          <CardHeader title="برترین متخصصان" subtitle="امتیاز × تعداد نوبت انجام‌شده" />
          <div className="divide-y divide-line">
            {experts.map((e, i) => (
              <div key={e.id} className="flex items-center gap-3 px-5 py-2.5">
                <span className="w-5 text-center text-xs font-black text-ink-3">{fa(i + 1)}</span>
                <Avatar name={e.name} hue={e.hue} size={34} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{e.name}</p>
                  <p className="truncate text-xs text-ink-3">{e.jobTitle}</p>
                </div>
                <span className="text-xs text-ink-2">⭐ {fa(e.rating)}</span>
                <span className="w-20 text-left text-sm font-bold">{fa(e.completed)} نوبت</span>
              </div>
            ))}
          </div>
        </Card>
        </Reveal>
        <Reveal delay={0.05}>
          <Card>
          <CardHeader title="فاصله رزرو تا نوبت" subtitle="مشتریان چقدر زودتر رزرو می‌کنند" />
          <div className="h-72 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leadTime}>
                <CartesianGrid vertical={false} stroke="var(--chart-grid)" strokeDasharray="4 4" />
                <XAxis dataKey="d" reversed {...axisProps} />
                <YAxis orientation="right" {...axisProps} width={30} tickFormatter={(v) => fa(v)} />
                <Tooltip content={<ChartTooltip valueFormat={(v) => `${fa(v)}٪`} />} cursor={{ fill: "var(--primary-50)" }} />
                <Bar name="سهم" dataKey="n" fill="var(--chart-5)" radius={[8, 8, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card>
          <CardHeader title="کاربران جدید روزانه" subtitle="۹۰ روز اخیر" />
          <div className="h-64 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SERIES.slice(-90)}>
                <defs>
                  <linearGradient id="rgC" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-5)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--chart-5)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="var(--chart-grid)" strokeDasharray="4 4" />
                <XAxis dataKey="t" reversed {...axisProps} tickFormatter={(t) => dateShort(t)} minTickGap={30} />
                <YAxis orientation="right" {...axisProps} width={36} tickFormatter={(v) => fa(v)} />
                <Tooltip content={<ChartTooltip labelFormat={(t) => date(+t)} />} />
                <Area name="ثبت‌نام" dataKey="newCustomers" type="monotone" stroke="var(--chart-5)" strokeWidth={2} fill="url(#rgC)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        </Reveal>
        <Reveal delay={0.0}>
          <Card>
        <CardHeader title="روند نرخ لغو" subtitle="درصد نوبت‌های لغوشده به کل — ۹۰ روز" />
        <div className="h-56 p-3">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={SERIES.slice(-90).map((p) => ({ t: p.t, r: +((p.cancelled / p.bookings) * 100).toFixed(1) }))}>
              <CartesianGrid vertical={false} stroke="var(--chart-grid)" strokeDasharray="4 4" />
              <XAxis dataKey="t" reversed {...axisProps} tickFormatter={(t) => dateShort(t)} minTickGap={30} />
              <YAxis orientation="right" {...axisProps} width={36} tickFormatter={(v) => `${fa(v)}٪`} />
              <Tooltip content={<ChartTooltip labelFormat={(t) => date(+t)} valueFormat={(v) => `${fa(v)}٪`} />} />
              <Line name="نرخ لغو" dataKey="r" type="monotone" stroke="var(--chart-4)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="px-5 pb-4 text-xs text-ink-3">بر اساس {fa(BOOKINGS.length)} نوبت نمونه و داده‌های روزانه</p>
        </Card>
        </Reveal>
      </div>

      <Reveal>
        <Card>
          <CardHeader title="ساعات اوج" />
          <div className="p-5">
            <Heatmap data={HEATMAP} />
          </div>
        </Card>
      </Reveal>
    </div>
  );
}
