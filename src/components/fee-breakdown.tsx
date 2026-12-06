"use client";

import { motion } from "framer-motion";
import type { Breakdown } from "@/lib/fees";
import { fa } from "@/lib/format";

/* Stacked bar + rows, like «شبیه‌ساز مالی اینو» in the Figma file */
export function FeeBreakdown({ b, showBar = true }: { b: Breakdown; showBar?: boolean }) {
  const total = b.salonTotal + b.fee + b.refund;
  const parts = [
    { label: "سالن", v: b.salonTotal, c: "var(--success)" },
    { label: "اینو", v: b.fee, c: "var(--warning)" },
    { label: "برگشت به مشتری", v: b.refund, c: "var(--info)" },
  ];
  const unpaid = Math.max(0, b.amount - total);
  return (
    <div className="space-y-4">
      {showBar && (
        <div>
          <div className="flex h-3 overflow-hidden rounded-full bg-surface-3">
            {parts.map((p) => (
              <motion.div key={p.label} initial={{ width: 0 }} animate={{ width: `${(p.v / Math.max(b.amount, 1)) * 100}%` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} style={{ background: p.c }} />
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-ink-2">
            {parts.map((p) => (
              <span key={p.label} className="flex items-center gap-1">
                <span className="size-2 rounded-full" style={{ background: p.c }} />
                {p.label}
              </span>
            ))}
            {unpaid > 0 && (
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-full bg-surface-3 ring-1 ring-line-strong" />
                پرداخت‌نشده
              </span>
            )}
          </div>
        </div>
      )}
      <div className="divide-y divide-line text-sm">
        {[
          ["مبلغ خدمات", b.amount],
          ["بیعانه پرداخت‌شده آنلاین (۱۰٪)", b.deposit, "text-primary-500"],
          ["پرداخت در سالن", b.paidInSalon],
          ["برگشت به کیف پول مشتری", b.refund, "text-info"],
          [`کارمزد اینو${b.capped ? " (سقف)" : ""}`, b.fee, "text-warning"],
          ["واریز به کیف پول سالن", b.salonWallet, "text-success-ink"],
        ].map(([l, v, c]) => (
          <div key={l as string} className="flex items-center justify-between py-2.5">
            <span className="text-ink-2">{l}</span>
            <span className={`font-bold ${c ?? ""}`}>
              {fa(v as number)} <span className="text-xs font-normal text-ink-3">تومان</span>
            </span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-success-soft p-3 ring-1 ring-inset ring-success/20">
          <p className="text-xs text-success-ink">جمع دریافتی سالن</p>
          <p className="mt-0.5 font-black text-success-ink">{fa(b.salonTotal)} تومان</p>
        </div>
        <div className="rounded-xl bg-surface-2 p-3 ring-1 ring-inset ring-line">
          <p className="text-xs text-ink-3">هزینه نهایی مشتری</p>
          <p className="mt-0.5 font-black">{fa(b.customerCost)} تومان</p>
        </div>
      </div>
      <p className="rounded-xl bg-success-soft/60 p-3 text-xs leading-6 text-ink-2 ring-1 ring-inset ring-success/15">{b.explain}</p>
    </div>
  );
}
