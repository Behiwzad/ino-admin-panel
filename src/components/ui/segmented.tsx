"use client";

import { motion } from "framer-motion";
import { useId } from "react";
import { cn } from "@/lib/cn";

/* Figma: switch-toggle / switch-toggle-item (fully rounded, white pill on bg/50 track) */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  size = "md",
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: React.ReactNode; count?: number }[];
  size?: "sm" | "md";
  className?: string;
}) {
  const id = useId();
  return (
    <div className={cn("no-scrollbar inline-flex max-w-full shrink-0 items-center gap-0.5 overflow-x-auto rounded-full bg-surface-2 p-1 ring-1 ring-inset ring-line", className)}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            className={cn(
              "relative flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full font-semibold transition-colors",
              size === "sm" ? "h-7 px-3 text-xs" : "h-8 px-4 text-sm",
              active ? "text-primary-500" : "text-ink-3 hover:text-ink-2",
            )}
          >
            {active && (
              <motion.span
                layoutId={`seg-${id}`}
                className="absolute inset-0 rounded-full bg-surface shadow-[0_1px_3px_rgba(23,23,23,0.12),0_0_0_1px_var(--line)] dark:bg-surface-3"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            <span className="relative">{o.label}</span>
            {o.count !== undefined && (
              <span
                className={cn(
                  "relative rounded-full px-1.5 text-[10px] leading-4",
                  active ? "bg-primary-50 text-primary-500" : "bg-surface-3 text-ink-3",
                )}
              >
                {new Intl.NumberFormat("fa-IR").format(o.count)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
