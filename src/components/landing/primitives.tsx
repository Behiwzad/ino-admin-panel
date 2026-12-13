"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Fragment, useEffect, useRef, useState } from "react";
import { ImageIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { AppScreen, SCREENS, type ScreenName } from "./app-screens";
import { IMAGES, type ImageId } from "./images";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const EASE = [0.22, 1, 0.36, 1] as const;

/* ── Image slot: the real image once it's ready, otherwise a labelled placeholder ── */
export function ImageSlot({
  id,
  className,
  rounded = "rounded-3xl",
  label = true,
  fallback,
  priority,
  labelAt = "bottom",
}: {
  labelAt?: "top" | "bottom";
  id: ImageId;
  className?: string;
  rounded?: string;
  /** show the slot id on the placeholder */
  label?: boolean;
  /** custom placeholder content (e.g. a coded UI sketch) */
  fallback?: React.ReactNode;
  priority?: boolean;
}) {
  const def = IMAGES[id];
  if (def.ready) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- static export, images are pre-sized webp files
      <img
        src={`${BASE}/landing/${id}.webp`}
        alt={def.alt}
        width={def.size[0]}
        height={def.size[1]}
        loading={priority ? "eager" : "lazy"}
        className={cn("h-full w-full object-cover", rounded, className)}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={def.alt}
      data-image-slot={id}
      className={cn("relative h-full w-full overflow-hidden", rounded, className)}
    >
      {fallback ?? (
        <div className="slot-pattern absolute inset-0 grid place-items-center">
          <div className="flex flex-col items-center gap-2 px-4 text-center">
            <span className="grid size-11 place-items-center rounded-2xl bg-surface/80 text-primary-500 shadow-ring backdrop-blur">
              <ImageIcon className="size-5" />
            </span>
            <span className="text-xs font-semibold text-primary-700/80 dark:text-primary-400">{def.alt}</span>
          </div>
        </div>
      )}
      {label && (
        <span
          dir="ltr"
          className={cn("absolute left-2 z-10 rounded-full", labelAt === "top" ? "top-2" : "bottom-2", " bg-ink/75 px-2 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur")}
          title={`public/landing/${id}.webp · ${def.size[0]}×${def.size[1]}`}
        >
          🖼 {id} · {def.size[0]}×{def.size[1]}
        </span>
      )}
    </div>
  );
}

/* ── Phone mockup: device frame drawn in code, screen is a real coded app screen ── */
export function Phone({ app, className }: { app: ScreenName; className?: string }) {
  const Screen = SCREENS[app];
  return (
    <div
      className={cn(
        "relative aspect-[393/852] rounded-[2.6rem] bg-[#0f0f14] p-[7px] shadow-[0_40px_80px_-30px_rgba(34,25,76,0.55),0_0_0_1px_rgba(255,255,255,0.08)_inset,0_0_0_1px_#2a2a33]",
        className,
      )}
    >
      {/* side buttons */}
      <span className="absolute -left-[3px] top-[22%] h-10 w-[3px] rounded-l bg-[#26262e]" />
      <span className="absolute -right-[3px] top-[18%] h-7 w-[3px] rounded-r bg-[#26262e]" />
      <span className="absolute -right-[3px] top-[27%] h-12 w-[3px] rounded-r bg-[#26262e]" />
      <div className="relative h-full w-full overflow-hidden rounded-[2.15rem] bg-[#f7f7f7]">
        <AppScreen>
          <Screen />
        </AppScreen>
        {/* glass reflection */}
        <span className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(115deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0)_38%)]" />
      </div>
    </div>
  );
}

/* ── Scroll reveal with motion blur ── */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li";
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

/* ── Section eyebrow pill + title ── */
export function Eyebrow({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold",
        dark ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-surface text-primary-500 shadow-ring",
      )}
    >
      <span className={cn("size-1.5 rounded-full", dark ? "bg-secondary-200" : "bg-primary-500")} />
      {children}
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  desc,
  dark,
  className,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
  dark?: boolean;
  className?: string;
  align?: "center" | "start";
}) {
  return (
    <Reveal className={cn("flex flex-col gap-4", align === "center" ? "items-center text-center" : "items-start text-right", className)}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className={cn("max-w-3xl text-balance text-3xl font-black leading-[1.3] tracking-tight md:text-[44px]", dark ? "text-white" : "text-ink")}>
        {title}
      </h2>
      {desc && <p className={cn("max-w-xl text-pretty text-base leading-8 md:text-lg", dark ? "text-white/60" : "text-ink-2")}>{desc}</p>}
    </Reveal>
  );
}

/* ── Infinite marquee (pauses on hover) ── */
export function Marquee({
  children,
  reverse,
  duration = 40,
  repeat = 2,
  className,
}: {
  children: React.ReactNode;
  reverse?: boolean;
  duration?: number;
  /** copies of the items inside each track, so a track is always wider than the screen (no gap) */
  repeat?: number;
  className?: string;
}) {
  const items = Array.from({ length: repeat }, (_, r) => <Fragment key={r}>{children}</Fragment>);
  return (
    <div className={cn("marquee-mask group -my-8 flex overflow-hidden py-8", className)} dir="ltr">
      {[0, 1].map((k) => (
        <div
          key={k}
          aria-hidden={k === 1}
          className="marquee-track flex shrink-0 items-stretch gap-4 pe-4 group-hover:[animation-play-state:paused]"
          style={{ animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
        >
          {items}
        </div>
      ))}
    </div>
  );
}

/* ── Counting number (Persian digits) ── */
export function Counter({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 20 });
  const [text, setText] = useState(() => (0).toLocaleString("fa-IR", { minimumFractionDigits: decimals }));
  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);
  useEffect(
    () =>
      spring.on("change", (v) =>
        setText(v.toLocaleString("fa-IR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })),
      ),
    [spring, decimals],
  );
  return (
    <span ref={ref} className="tabular-nums">
      {text}
      {suffix}
    </span>
  );
}
