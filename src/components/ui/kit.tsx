"use client";

import { motion } from "framer-motion";
import { Search, TrendingDown, TrendingUp } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { useId } from "react";
import { cn } from "@/lib/cn";
import { pct } from "@/lib/format";
import { NumberTicker } from "./motion";

export function InoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn("brand-gradient relative inline-grid shrink-0 place-items-center overflow-hidden shadow-[0_6px_20px_-6px_rgba(105,79,253,0.7)]", className)}
      style={{ width: size, height: size, borderRadius: size * 0.25 }}
    >
      <svg viewBox="0 0 40 40" width={size * 0.7} height={size * 0.7} fill="none" aria-hidden>
        <path
          d="M32.857 14.857c0 7.101-5.756 12.857-12.857 12.857S7.143 21.958 7.143 14.857 12.899 2 20 2s12.857 5.756 12.857 12.857Zm-20.571 0a7.714 7.714 0 1 0 15.428 0 7.714 7.714 0 0 0-15.428 0Z"
          fill="#fff"
        />
        <rect x="17.43" y="30.29" width="5.14" height="7.71" rx="2.57" fill="#fff" />
        <circle cx="20" cy="14.86" r="2.57" fill="#E4AAFF" />
      </svg>
    </span>
  );
}

export function PageHeader({
  title,
  desc,
  actions,
  children,
}: {
  title: React.ReactNode;
  desc?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-black tracking-tight text-ink md:text-[28px]">{title}</h1>
        {desc && <p className="mt-1 text-sm text-ink-2">{desc}</p>}
        {children}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder = "جست‌وجو…", className }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <Search className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-3" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-full bg-surface pr-9 pl-4 text-sm text-ink shadow-ring outline-none transition-all placeholder:text-ink-3 focus:shadow-[0_0_0_1px_var(--primary-500),0_0_0_4px_var(--primary-100)]"
      />
    </div>
  );
}

export function Delta({ value, invert, className }: { value: number; invert?: boolean; className?: string }) {
  const up = value >= 0;
  const good = invert ? !up : up;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-bold",
        good ? "bg-success-soft text-success-ink" : "bg-error-soft text-error-ink",
        className,
      )}
    >
      {up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
      {pct(Math.abs(value))}
    </span>
  );
}

export function Sparkline({ data, color = "var(--chart-1)", height = 44 }: { data: number[]; color?: string; height?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data.map((v, i) => ({ i, v }))} margin={{ top: 4, bottom: 0, left: 0, right: 0 }}>
        <defs>
          <linearGradient id={`sp${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.35} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#sp${id})`} isAnimationActive animationDuration={1400} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function StatCard({
  label,
  value,
  format,
  suffix,
  delta,
  invert,
  icon,
  spark,
  color,
  hint,
}: {
  label: string;
  value: number;
  format?: (n: number) => string;
  suffix?: string;
  delta?: number;
  invert?: boolean;
  icon?: React.ReactNode;
  spark?: number[];
  color?: string;
  hint?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className="card group flex h-full flex-col overflow-hidden p-5"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-ink-2">{label}</span>
        {icon && (
          <span className="grid size-8 place-items-center rounded-lg bg-surface-2 text-ink-2 ring-1 ring-line [&>svg]:size-4" style={color ? { color } : undefined}>
            {icon}
          </span>
        )}
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <NumberTicker value={value} format={format} className="text-[26px] font-black leading-none tracking-tight text-ink" />
        {suffix && <span className="text-xs font-medium text-ink-3">{suffix}</span>}
      </div>
      <div className="mt-2 flex min-h-5 items-center gap-2 text-xs text-ink-3">
        {delta !== undefined && <Delta value={delta} invert={invert} />}
        {hint && <span className="truncate">{hint}</span>}
      </div>
      {spark && (
        <div className="-mx-5 -mb-5 mt-auto pt-3">
          <Sparkline data={spark} color={color} />
        </div>
      )}
    </motion.div>
  );
}

export function MiniStat({ label, value, tone }: { label: string; value: React.ReactNode; tone?: "success" | "error" | "primary" }) {
  return (
    <div className="rounded-lg bg-surface-2 px-3 py-2.5 ring-1 ring-inset ring-line">
      <p className="text-[11px] text-ink-3">{label}</p>
      <p
        className={cn(
          "mt-0.5 text-sm font-bold",
          tone === "success" ? "text-success-ink" : tone === "error" ? "text-error-ink" : tone === "primary" ? "text-primary-500" : "text-ink",
        )}
      >
        {value}
      </p>
    </div>
  );
}

export function ChartTooltip({
  active,
  payload,
  label,
  labelFormat,
  valueFormat,
}: {
  active?: boolean;
  payload?: { name?: string; value?: number; color?: string; dataKey?: string; payload?: Record<string, unknown> }[];
  label?: string | number;
  labelFormat?: (l: string | number) => string;
  valueFormat?: (v: number, key?: string) => string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="relative z-50 min-w-40 rounded-xl bg-glass p-3 text-xs shadow-lg ring-1 ring-line backdrop-blur-xl">
      {label !== undefined && <p className="mb-2 font-semibold text-ink">{labelFormat ? labelFormat(label) : label}</p>}
      <div className="space-y-1.5">
        {payload.map((p, i) => (
          <div key={i} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-ink-2">
              <span className="size-2 rounded-full" style={{ background: p.color }} />
              {p.name}
            </span>
            <span className="font-bold text-ink">{valueFormat ? valueFormat(p.value ?? 0, p.dataKey) : new Intl.NumberFormat("fa-IR").format(p.value ?? 0)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Legend({ items }: { items: { label: string; color: string }[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-2">
      {items.map((i) => (
        <span key={i.label} className="flex items-center gap-1.5">
          <span className="size-2 rounded-full" style={{ background: i.color }} />
          {i.label}
        </span>
      ))}
    </div>
  );
}
