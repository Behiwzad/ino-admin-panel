"use client";

import { animate } from "framer-motion";
import { useEffect, useState } from "react";

const NAV_OFFSET = 88;
let current: { stop: () => void } | null = null;

/* Eased, distance-aware scroll to an element (instead of the browser's instant jump). */
export function scrollToElement(el: HTMLElement) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const to = Math.max(0, el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET);
  current?.stop();
  if (reduce) return window.scrollTo(0, to);
  const from = window.scrollY;
  const duration = Math.min(1.5, Math.max(0.6, Math.abs(to - from) / 2600));
  const cancel = () => current?.stop();
  window.addEventListener("wheel", cancel, { once: true, passive: true });
  window.addEventListener("touchstart", cancel, { once: true, passive: true });
  current = animate(from, to, {
    duration,
    ease: [0.65, 0, 0.35, 1],
    onUpdate: (v) => window.scrollTo(0, v),
    onComplete: () => {
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
    },
  });
}

/* Makes every in-page "#section" link on the page glide to its target. */
export function useSmoothAnchors() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      scrollToElement(el);
      history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

/* Which of the given section ids is currently in view (for the nav indicator). */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");
  useEffect(() => {
    const els = key.split(",").map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 300 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [key]);
  return active;
}
