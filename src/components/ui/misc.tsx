"use client";

import { motion } from "framer-motion";
import { Inbox } from "lucide-react";
import { cn } from "@/lib/cn";

export function Switch({ checked, onChange, disabled }: { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors disabled:opacity-50",
        checked ? "justify-end bg-primary-500" : "justify-start bg-surface-3 ring-1 ring-inset ring-line-strong",
      )}
    >
      <motion.span layout transition={{ type: "spring", stiffness: 600, damping: 34 }} className="size-5 rounded-full bg-white shadow-md" />
    </button>
  );
}

export function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: React.ReactNode }) {
  return (
    <label className="inline-flex cursor-pointer select-none items-center gap-2 text-sm text-ink-2">
      <span
        className={cn(
          "grid size-[18px] place-items-center rounded-[5px] transition-all",
          checked ? "bg-primary-500 shadow-fancy" : "bg-surface shadow-ring",
        )}
      >
        <motion.svg viewBox="0 0 12 12" className="size-3" initial={false} animate={{ opacity: checked ? 1 : 0, scale: checked ? 1 : 0.5 }}>
          <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );
}

export function Avatar({ name, hue = 255, size = 36, className, ring }: { name: string; hue?: number; size?: number; className?: string; ring?: boolean }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("‌");
  return (
    <span
      className={cn("inline-grid shrink-0 place-items-center rounded-full font-bold text-white", ring && "ring-2 ring-surface", className)}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        backgroundImage: `linear-gradient(140deg, hsl(${hue} 85% 68%), hsl(${(hue + 40) % 360} 75% 52%))`,
      }}
    >
      {initials}
    </span>
  );
}

export function SalonLogo({ name, hue, size = 40 }: { name: string; hue: number; size?: number }) {
  return (
    <span
      className="inline-grid shrink-0 place-items-center rounded-lg text-white shadow-xs"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.42,
        backgroundImage: `linear-gradient(160deg, hsl(${hue} 70% 62%), hsl(${(hue + 30) % 360} 70% 44%))`,
      }}
    >
      <span className="font-black">{name.replace(/^(سالن|آرایشگاه|مرکز|کلینیک)\s*(زیبایی|مو|ناخن|مردانه|ماساژ|پوست|لیزر)?\s*/, "")[0] ?? name[0]}</span>
    </span>
  );
}

export function Empty({ title, desc, icon, action }: { title: string; desc?: string; icon?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <div className="relative mb-4">
        <div className="absolute inset-0 scale-150 rounded-full bg-primary-100 blur-2xl" />
        <div className="relative grid size-14 place-items-center rounded-2xl bg-surface text-primary-500 shadow-ring [&>svg]:size-6">
          {icon ?? <Inbox />}
        </div>
      </div>
      <p className="text-base font-bold text-ink">{title}</p>
      {desc && <p className="mt-1 max-w-sm text-sm text-ink-3">{desc}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Progress({ value, tone = "primary", className }: { value: number; tone?: "primary" | "success" | "error" | "warning"; className?: string }) {
  const color = { primary: "bg-primary-500", success: "bg-success", error: "bg-error", warning: "bg-warning" }[tone];
  return (
    <div className={cn("h-1.5 overflow-hidden rounded-full bg-surface-3", className)}>
      <motion.div
        className={cn("h-full rounded-full", color)}
        initial={{ width: 0 }}
        whileInView={{ width: `${Math.min(100, value)}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" dir="ltr">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" width={size} height={size} className={i < Math.round(value) ? "text-caution" : "text-surface-3"}>
          <path fill="currentColor" d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-grid h-5 min-w-5 place-items-center rounded-[6px] bg-surface px-1.5 font-sans text-[10px] font-bold leading-none text-ink-2 shadow-[0_0_0_1px_var(--line-strong),0_1px_0_1px_var(--line-strong)]" dir="ltr">
      {children}
    </kbd>
  );
}
