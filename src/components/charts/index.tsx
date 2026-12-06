"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { cn } from "@/lib/cn";
import { fa, pct } from "@/lib/format";
import { ChartTooltip } from "@/components/ui/kit";

export const axisProps = {
  tick: { fill: "var(--ink-3)", fontSize: 11, fontFamily: "inherit" },
  axisLine: false,
  tickLine: false,
} as const;

export function Donut({
  data,
  center,
  centerLabel,
  height = 220,
  valueFormat,
}: {
  data: { name: string; value: number; color: string }[];
  center?: React.ReactNode;
  centerLabel?: string;
  height?: number;
  valueFormat?: (v: number) => string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const total = data.reduce((a, b) => a + b.value, 0);
  return (
    <div className="relative" style={{ height }}>
      {/* centre label sits underneath the chart layer so the tooltip always draws on top of it */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="text-2xl font-black text-ink">{active !== null ? pct((data[active].value / total) * 100) : center}</p>
          <p className="text-xs text-ink-3">{active !== null ? data[active].name : centerLabel}</p>
        </div>
      </div>
      <div className="relative z-10 h-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<ChartTooltip valueFormat={valueFormat} />} wrapperStyle={{ zIndex: 50 }} allowEscapeViewBox={{ x: true, y: true }} />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius="68%"
              outerRadius="92%"
              paddingAngle={2.5}
              cornerRadius={6}
              stroke="none"
              startAngle={90}
              endAngle={-270}
              animationDuration={1200}
              onMouseEnter={(_, i) => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              {data.map((d, i) => (
                <Cell key={d.name} fill={d.color} opacity={active === null || active === i ? 1 : 0.35} style={{ transition: "opacity .2s" }} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const DAYS = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];

export function Heatmap({ data }: { data: number[][] }) {
  const max = Math.max(...data.flat());
  const [hover, setHover] = useState<{ d: number; h: number } | null>(null);
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[560px]">
        <div className="grid gap-1" style={{ gridTemplateColumns: `72px repeat(${data[0].length}, 1fr)` }}>
          <span />
          {data[0].map((_, h) => (
            <span key={h} className="text-center text-[10px] text-ink-3">
              {fa(9 + h)}
            </span>
          ))}
          {data.map((row, d) => (
            <div key={d} className="contents">
              <span className={cn("flex items-center text-xs", hover?.d === d ? "font-bold text-ink" : "text-ink-2")}>{DAYS[d]}</span>
              {row.map((v, h) => {
                const t = v / max;
                return (
                  <motion.div
                    key={h}
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: (d * row.length + h) * 0.004, duration: 0.4 }}
                    onMouseEnter={() => setHover({ d, h })}
                    onMouseLeave={() => setHover(null)}
                    className="group relative h-7 cursor-default rounded-md ring-inset transition-transform hover:z-10 hover:scale-110 hover:ring-2 hover:ring-primary-500"
                    style={{ background: `color-mix(in oklab, var(--primary-500) ${Math.round(6 + t * 94)}%, var(--surface-2))` }}
                  >
                    {hover?.d === d && hover?.h === h && (
                      <span
                        className={cn(
                          "pointer-events-none absolute z-20 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-[11px] font-semibold text-surface shadow-lg",
                          d < 2 ? "top-full mt-1.5" : "bottom-full mb-1.5",
                          h < 2 ? "right-0" : h > row.length - 3 ? "left-0" : "left-1/2 -translate-x-1/2",
                        )}
                      >
                        {DAYS[d]} · ساعت {fa(9 + h)} · {fa(v)} رزرو
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-end gap-2 text-[11px] text-ink-3">
          کم
          <span className="h-2 w-28 rounded-full" style={{ background: "linear-gradient(to left, var(--surface-2), var(--primary-500))" }} />
          زیاد
        </div>
      </div>
    </div>
  );
}

export function Funnel({ data }: { data: { stage: string; value: number }[] }) {
  const max = data[0].value;
  return (
    <div className="space-y-2.5">
      {data.map((s, i) => {
        const w = (s.value / max) * 100;
        const conv = i > 0 ? (s.value / data[i - 1].value) * 100 : 100;
        return (
          <div key={s.stage}>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-semibold text-ink">{s.stage}</span>
              <span className="text-ink-3">
                {fa(s.value)}
                {i > 0 && <span className="mr-2 font-bold text-primary-500">{pct(conv)}</span>}
              </span>
            </div>
            <div className="h-8 overflow-hidden rounded-lg bg-surface-2">
              <motion.div
                className="flex h-full items-center rounded-lg px-2 text-[11px] font-bold text-white"
                style={{ background: `linear-gradient(to left, var(--primary-500), color-mix(in oklab, var(--secondary-500) ${30 + i * 14}%, var(--primary-500)))` }}
                initial={{ width: 0 }}
                whileInView={{ width: `${w}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                {pct(w, 0)}
              </motion.div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function RadialGauge({ value, label, color = "var(--primary-500)", size = 120 }: { value: number; label: string; color?: string; size?: number }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="-rotate-90" width={size} height={size}>
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--surface-3)" strokeWidth="9" />
        <motion.circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - value / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-xl font-black text-ink">{pct(value)}</p>
        <p className="text-[10px] text-ink-3">{label}</p>
      </div>
    </div>
  );
}
