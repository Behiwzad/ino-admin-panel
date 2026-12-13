"use client";

import { motion } from "framer-motion";
import { BadgePercent, CalendarRange, Copy, Pause, Pencil, Play, Plus, Ticket, Users } from "@/components/icons";
import { useState } from "react";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/input";
import { PageHeader, StatCard } from "@/components/ui/kit";
import { Progress } from "@/components/ui/misc";
import { Item, Stagger } from "@/components/ui/motion";
import { Drawer, useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { DISCOUNTS, NOW, type Discount } from "@/lib/data";
import { compact, dateShort, fa, toman } from "@/lib/format";
import { DISCOUNT_STATUS } from "@/lib/status";
import { cn } from "@/lib/cn";

const EMPTY: Discount = { code: "", title: "", kind: "percent", value: 10, maxDiscount: 100000, minOrder: 200000, used: 0, limit: 1000, perUser: 1, startsAt: NOW, endsAt: NOW + 30 * 86400000, status: "scheduled", scope: "همه سالن‌ها", funded: "ino" };

export default function DiscountsPage() {
  const toast = useToast();
  const [rows, setRows] = useState(DISCOUNTS);
  const [tab, setTab] = useState<"all" | Discount["status"]>("all");
  const [edit, setEdit] = useState<{ d: Discount; isNew: boolean } | null>(null);

  const list = rows.filter((d) => tab === "all" || d.status === tab);
  const save = () => {
    if (!edit) return;
    const d = { ...edit.d, code: edit.d.code.toUpperCase() };
    setRows((r) => (edit.isNew ? [d, ...r] : r.map((x) => (x.code === d.code ? d : x))));
    toast({ title: edit.isNew ? "کد تخفیف ساخته شد" : "کد تخفیف به‌روز شد", desc: d.code, tone: "success" });
    setEdit(null);
  };
  const upd = (p: Partial<Discount>) => edit && setEdit({ ...edit, d: { ...edit.d, ...p } });

  return (
    <div>
      <PageHeader
        title="کدهای تخفیف"
        desc="کمپین‌های تخفیف قابل استفاده در مرحله «بازبینی و تأیید» رزرو"
        actions={
          <Button variant="primary" onClick={() => setEdit({ d: { ...EMPTY }, isNew: true })}>
            <Plus className="size-4" /> کد جدید
          </Button>
        }
      />
      <Stagger className="mb-4 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Item>
          <StatCard label="کدهای فعال" value={rows.filter((d) => d.status === "active").length} icon={<Ticket />} />
        </Item>
        <Item>
          <StatCard label="استفاده در ۳۰ روز" value={rows.reduce((a, d) => a + d.used, 0)} icon={<Users />} color="var(--chart-3)" delta={14.2} />
        </Item>
        <Item>
          <StatCard label="هزینه تخفیف اینو" value={rows.filter((d) => d.funded === "ino").reduce((a, d) => a + d.used * Math.min(d.maxDiscount, 90000), 0)} format={compact} suffix="تومان" icon={<BadgePercent />} color="var(--chart-2)" />
        </Item>
        <Item>
          <StatCard label="GMV ایجادشده" value={rows.reduce((a, d) => a + d.used * 820000, 0)} format={compact} suffix="تومان" icon={<CalendarRange />} color="var(--chart-5)" />
        </Item>
      </Stagger>

      <Segmented
        value={tab}
        onChange={setTab}
        className="mb-4"
        options={[
          { value: "all", label: "همه" },
          { value: "active", label: "فعال" },
          { value: "scheduled", label: "زمان‌بندی" },
          { value: "paused", label: "متوقف" },
          { value: "expired", label: "منقضی" },
        ]}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((d, i) => (
          <motion.div key={d.code} layout initial={{ opacity: 0, y: 14, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: i * 0.05 }}>
            <Card className="relative overflow-hidden">
              {/* ticket notch */}
              <div className={cn("relative p-5 pb-6", d.status === "active" ? "brand-gradient text-white" : "bg-surface-2")}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className={cn("text-xs", d.status === "active" ? "text-white/75" : "text-ink-3")}>{d.title}</p>
                    <p className="mt-1 text-3xl font-black">{d.kind === "percent" ? `${fa(d.value)}٪` : compact(d.value)}</p>
                    <p className={cn("text-xs", d.status === "active" ? "text-white/75" : "text-ink-3")}>{d.kind === "percent" ? `تا سقف ${toman(d.maxDiscount)}` : "تخفیف ثابت (تومان)"}</p>
                  </div>
                  <StatusBadge meta={DISCOUNT_STATUS} value={d.status} />
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(d.code);
                    toast({ title: "کد کپی شد", desc: d.code, tone: "info" });
                  }}
                  className={cn("mt-4 flex items-center gap-2 rounded-lg border border-dashed px-3 py-1.5 font-mono text-sm font-bold tracking-widest", d.status === "active" ? "border-white/50 bg-white/10" : "border-line-strong bg-surface")}
                  dir="ltr"
                >
                  {d.code} <Copy className="size-3.5 opacity-70" />
                </button>
                <span className="absolute -bottom-3 -right-3 size-6 rounded-full bg-canvas" />
                <span className="absolute -bottom-3 -left-3 size-6 rounded-full bg-canvas" />
              </div>
              <div className="space-y-3 border-t border-dashed border-line-strong p-5">
                <div>
                  <div className="mb-1.5 flex justify-between text-xs">
                    <span className="text-ink-2">استفاده</span>
                    <span className="font-bold">
                      {fa(d.used)} / {fa(d.limit)}
                    </span>
                  </div>
                  <Progress value={(d.used / d.limit) * 100} tone={d.used / d.limit > 0.9 ? "warning" : "primary"} />
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <span className="text-ink-3">
                    محدوده: <b className="text-ink">{d.scope}</b>
                  </span>
                  <span className="text-ink-3">
                    حداقل سفارش: <b className="text-ink">{compact(d.minOrder)}</b>
                  </span>
                  <span className="text-ink-3">
                    هزینه با: <b className="text-ink">{d.funded === "ino" ? "اینو" : "سالن"}</b>
                  </span>
                  <span className="text-ink-3">
                    بازه: <b className="text-ink">{dateShort(d.startsAt)} تا {dateShort(d.endsAt)}</b>
                  </span>
                </div>
                <div className="flex gap-2 pt-1">
                  <Button size="sm" variant="secondary" className="flex-1 justify-center" onClick={() => setEdit({ d, isNew: false })}>
                    <Pencil className="size-3.5" /> ویرایش
                  </Button>
                  {d.status !== "expired" && (
                    <Button
                      size="sm"
                      variant="secondary"
                      className="flex-1 justify-center"
                      onClick={() => {
                        setRows((r) => r.map((x) => (x.code === d.code ? { ...x, status: x.status === "paused" ? "active" : "paused" } : x)));
                        toast({ title: d.status === "paused" ? "کد فعال شد" : "کد متوقف شد", tone: "info" });
                      }}
                    >
                      {d.status === "paused" ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
                      {d.status === "paused" ? "فعال‌سازی" : "توقف"}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Drawer
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.isNew ? "ساخت کد تخفیف" : `ویرایش ${edit?.d.code}`}
        footer={
          <>
            <Button className="flex-1 justify-center" onClick={() => setEdit(null)}>
              انصراف
            </Button>
            <Button variant="primary" className="flex-1 justify-center" onClick={save} disabled={!edit?.d.code || !edit?.d.title}>
              ذخیره
            </Button>
          </>
        }
      >
        {edit && (
          <div className="space-y-4">
            <Field label="کد" hint="حروف انگلیسی و عدد، بدون فاصله">
              <Input value={edit.d.code} onChange={(e) => upd({ code: e.target.value.replace(/\s/g, "") })} dir="ltr" disabled={!edit.isNew} className="font-mono uppercase tracking-widest" />
            </Field>
            <Field label="عنوان کمپین">
              <Input value={edit.d.title} onChange={(e) => upd({ title: e.target.value })} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="نوع">
                <Select value={edit.d.kind} onChange={(e) => upd({ kind: e.target.value as Discount["kind"] })}>
                  <option value="percent">درصدی</option>
                  <option value="fixed">مبلغ ثابت</option>
                </Select>
              </Field>
              <Field label={edit.d.kind === "percent" ? "درصد" : "مبلغ (تومان)"}>
                <Input type="number" value={edit.d.value} onChange={(e) => upd({ value: +e.target.value })} dir="ltr" />
              </Field>
              <Field label="سقف تخفیف (تومان)">
                <Input type="number" value={edit.d.maxDiscount} onChange={(e) => upd({ maxDiscount: +e.target.value })} dir="ltr" />
              </Field>
              <Field label="حداقل مبلغ سفارش">
                <Input type="number" value={edit.d.minOrder} onChange={(e) => upd({ minOrder: +e.target.value })} dir="ltr" />
              </Field>
              <Field label="سقف کل استفاده">
                <Input type="number" value={edit.d.limit} onChange={(e) => upd({ limit: +e.target.value })} dir="ltr" />
              </Field>
              <Field label="سقف هر کاربر">
                <Input type="number" value={edit.d.perUser} onChange={(e) => upd({ perUser: +e.target.value })} dir="ltr" />
              </Field>
            </div>
            <Field label="محدوده اعمال">
              <Select value={edit.d.scope} onChange={(e) => upd({ scope: e.target.value })}>
                <option>همه سالن‌ها</option>
                <option>سالن زیبایی، سالن مو</option>
                <option>سالن ناخن</option>
                <option>آرایشگاه مردانه</option>
                <option>شهر تبریز</option>
                <option>فقط اولین رزرو</option>
              </Select>
            </Field>
            <Field label="هزینه تخفیف با">
              <Segmented value={edit.d.funded} onChange={(v) => upd({ funded: v })} options={[{ value: "ino", label: "اینو" }, { value: "salon", label: "سالن" }]} />
            </Field>
            <div className="rounded-2xl bg-primary-50 p-4 ring-1 ring-inset ring-primary-200/60">
              <p className="text-xs text-ink-2">پیش‌نمایش برای رزرو ۸۰۰٬۰۰۰ تومانی</p>
              <p className="mt-1 font-black text-primary-500">
                تخفیف: {toman(edit.d.kind === "percent" ? Math.min((800000 * edit.d.value) / 100, edit.d.maxDiscount) : edit.d.value)}
              </p>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
