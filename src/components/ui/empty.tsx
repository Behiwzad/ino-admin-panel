"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

export type EmptyVariant = "inbox" | "search" | "done" | "select" | "chat" | "error" | "404";

/* Ino illustration set: soft backdrop, stacked cards, a status badge.
   Colors come from tokens so it works in both themes. */
export function EmptyIllustration({ variant = "inbox", className }: { variant?: EmptyVariant; className?: string }) {
  const reduce = useReducedMotion();
  const float = reduce ? {} : { animate: { y: [0, -5, 0] }, transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const } };
  const tone =
    variant === "error" ? "var(--error)" : variant === "done" ? "var(--success)" : "var(--primary-500)";

  return (
    <svg viewBox="0 0 220 160" className={cn("h-auto w-[200px]", className)} aria-hidden fill="none">
      {/* backdrop */}
      <ellipse cx="110" cy="84" rx="92" ry="66" fill="var(--primary-50)" />
      <ellipse cx="110" cy="146" rx="54" ry="5" fill="var(--ink)" opacity="0.06" />
      {/* sparkles */}
      <g fill="var(--primary-300)">
        <path d="M30 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" opacity=".7" />
        <path d="M190 28l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" opacity=".55" />
        <circle cx="186" cy="110" r="3" opacity=".45" />
        <circle cx="38" cy="112" r="2" opacity=".5" />
      </g>

      <motion.g {...float}>
        {variant === "404" ? (
          <g>
            <text x="110" y="104" textAnchor="middle" fontSize="64" fontWeight="900" fill="var(--primary-500)" style={{ fontFamily: "var(--font-sans)" }} opacity=".92">
              404
            </text>
            <rect x="52" y="112" width="116" height="6" rx="3" fill="var(--primary-200)" />
          </g>
        ) : (
          <g>
            {/* back card */}
            <rect x="62" y="34" width="96" height="92" rx="14" fill="var(--surface)" stroke="var(--line-strong)" transform="rotate(-8 110 80)" />
            {/* front card */}
            <rect x="58" y="40" width="104" height="96" rx="14" fill="var(--surface)" stroke="var(--line-strong)" />
            <rect x="72" y="56" width="22" height="22" rx="7" fill="var(--primary-100)" />
            <rect x="102" y="58" width="44" height="6" rx="3" fill="var(--surface-3)" />
            <rect x="102" y="70" width="30" height="6" rx="3" fill="var(--surface-3)" />
            <rect x="72" y="90" width="76" height="6" rx="3" fill="var(--surface-3)" />
            <rect x="72" y="102" width="58" height="6" rx="3" fill="var(--surface-3)" />
            <rect x="72" y="114" width="40" height="6" rx="3" fill="var(--surface-3)" />
            {variant === "chat" && (
              <path d="M146 26h40a10 10 0 0110 10v16a10 10 0 01-10 10h-26l-10 8v-8h-4a10 10 0 01-10-10V36a10 10 0 0110-10z" fill="var(--surface)" stroke="var(--line-strong)" />
            )}
            {variant === "chat" && (
              <g fill="var(--primary-400)">
                <circle cx="156" cy="44" r="3" />
                <circle cx="166" cy="44" r="3" opacity=".7" />
                <circle cx="176" cy="44" r="3" opacity=".4" />
              </g>
            )}
          </g>
        )}
      </motion.g>

      {/* status badge */}
      {variant !== "chat" && variant !== "404" && (
        <motion.g
          initial={reduce ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }}
          style={{ transformOrigin: "160px 120px" }}
        >
          <circle cx="160" cy="120" r="20" fill={tone} />
          <circle cx="160" cy="120" r="20" stroke="var(--surface)" strokeWidth="4" />
          <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            {variant === "inbox" && <path d="M151 121h5l2 3h4l2-3h5M152 121l3-8h10l3 8v6h-16z" />}
            {variant === "search" && (
              <>
                <circle cx="158" cy="118" r="6" />
                <path d="M162.5 122.5l5 5" />
              </>
            )}
            {variant === "done" && <path d="M151.5 120.5l5.5 5.5 11-11" />}
            {variant === "select" && <path d="M154 113l13 5-6 2-2 6z" fill="#fff" />}
            {variant === "error" && <path d="M160 111v11M160 128v.5" />}
          </g>
        </motion.g>
      )}
    </svg>
  );
}

export function Empty({
  title,
  desc,
  action,
  variant = "inbox",
  compact,
  className,
}: {
  title: string;
  desc?: string;
  /** kept for backwards compatibility — the illustration replaces it */
  icon?: React.ReactNode;
  action?: React.ReactNode;
  variant?: EmptyVariant;
  compact?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(6px)", y: 6 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn("flex flex-col items-center justify-center px-6 text-center", compact ? "py-8" : "py-12", className)}
    >
      <EmptyIllustration variant={variant} className={compact ? "w-[150px]" : undefined} />
      <p className="mt-4 text-base font-bold text-ink">{title}</p>
      {desc && <p className="mt-1.5 max-w-xs text-sm leading-6 text-ink-3">{desc}</p>}
      {action && <div className="mt-5 flex flex-wrap items-center justify-center gap-2">{action}</div>}
    </motion.div>
  );
}
