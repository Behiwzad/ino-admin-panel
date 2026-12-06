"use client";

import { animate, motion, useInView, useMotionValue, useTransform, type Variants } from "framer-motion";
import { useEffect, useRef } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

/* Motion-blur reveal: content arrives out of focus and settles */
export const blurIn: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease } },
};

export function Stagger({ children, className, delay = 0, gap = 0.06 }: { children: React.ReactNode; className?: string; delay?: number; gap?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  );
}

export function Item({ children, className, ...rest }: React.ComponentProps<typeof motion.div>) {
  return (
    <motion.div variants={blurIn} className={className ?? "[&>*]:h-full"} {...rest}>
      {children}
    </motion.div>
  );
}

export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/* Counts up with a short blur, Persian digits */
export function NumberTicker({ value, format, className }: { value: number; format?: (n: number) => string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const blur = useTransform(mv, (v) => `blur(${Math.max(0, (1 - v / (value || 1)) * 4)}px)`);
  const fmt = format ?? ((n: number) => new Intl.NumberFormat("fa-IR").format(Math.round(n)));

  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, value, { duration: 1.4, ease });
    const unsub = mv.on("change", (v) => {
      if (ref.current) ref.current.textContent = fmt(v);
    });
    return () => {
      c.stop();
      unsub();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value]);

  return (
    <motion.span ref={ref} className={className} style={{ filter: blur }}>
      {fmt(0)}
    </motion.span>
  );
}
