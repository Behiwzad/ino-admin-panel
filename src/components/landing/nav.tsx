"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronDown, Menu, X } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { Logo, ThemeSwitch } from "./chrome";
import { NAV } from "./content";
import { LEGAL_NAV } from "./legal-content";
import { EASE } from "./primitives";
import { useActiveSection } from "./scroll";

const ITEM = "relative flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-sm xl:px-3.5 font-medium transition-colors";

/* Section link: in-page (smooth scroll) on the landing page, back to the landing page from anywhere else */
function SectionLink({ home, href, ...rest }: { home: boolean; href: string; className?: string; onClick?: () => void; children: React.ReactNode }) {
  return home ? <a href={href} {...rest} /> : <Link href={`/${href}`} {...rest} />;
}

function ActivePill() {
  return (
    <motion.span
      layoutId="nav-active"
      className="absolute inset-0 rounded-full bg-primary-50 ring-1 ring-primary-100"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    />
  );
}

/* "درباره اینو" menu: opens on hover or click, closes on Escape, outside click or when focus leaves */
function AboutMenu({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", out);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      {/* plain pill: a shared layout animation would fly across the page when the route and scroll position change */}
      {current && <span className="absolute inset-0 rounded-full bg-primary-50 ring-1 ring-primary-100" />}
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="nav-about"
        // a mouse has already opened it by hovering, so only touch and keyboard toggle
        onClick={(e) => setOpen((v) => (e.detail > 0 && window.matchMedia("(hover: hover)").matches ? true : !v))}
        className={cn(ITEM, "cursor-pointer", current ? "text-primary-500" : open ? "text-ink" : "text-ink-2 hover:text-ink")}
      >
        درباره اینو
        <ChevronDown className={cn("size-4 transition-transform duration-200", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="nav-about"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE }}
            // top padding bridges the gap, so the pointer can travel to the menu
            className="absolute left-1/2 top-full w-56 -translate-x-1/2 pt-4"
          >
            <ul className="rounded-3xl bg-surface p-2 shadow-lg ring-1 ring-line">
              {LEGAL_NAV.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={current === l.href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-2xl px-3.5 py-2.5 text-sm transition-colors",
                      current === l.href ? "bg-primary-50 font-bold text-primary-500" : "font-medium text-ink-2 hover:bg-surface-2 hover:text-ink",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/* Floating pill navigation, shared by the landing page and the info pages.
   `current`: path of the info page being shown; leave it out on the landing page. */
export function Nav({ current }: { current?: string }) {
  const home = !current;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV.map((n) => n.href.slice(1)));
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const close = () => setOpen(false);

  return (
    // layoutRoot: the header is fixed, so its layout animations must ignore page scroll
    <motion.header layoutRoot className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <motion.nav
        aria-label="منوی اصلی"
        initial={home ? { y: -30, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        className={cn("mx-auto flex h-16 max-w-6xl items-center rounded-full px-2.5 transition-all duration-300", scrolled || !home ? "lp-glass-strong" : "lp-glass")}
      >
        {/* both sides take equal width, so the links sit exactly in the middle */}
        <div className="flex flex-1 basis-0 justify-start">
          <Logo home={home} />
        </div>
        <ul className="hidden items-center lg:flex xl:gap-0.5">
          {NAV.map((n) => {
            const on = home && active === n.href.slice(1);
            return (
              <li key={n.href} className="relative">
                {on && <ActivePill />}
                <SectionLink home={home} href={n.href} className={cn(ITEM, on ? "text-primary-500" : "text-ink-2 hover:text-ink")}>
                  {n.label}
                </SectionLink>
              </li>
            );
          })}
          <AboutMenu current={current} />
        </ul>
        <div className="flex flex-1 basis-0 items-center justify-end gap-1.5">
          <ThemeSwitch />
          <span className="hidden sm:flex">
            <SectionLink home={home} href="#download" className={buttonClass({ variant: "primary", size: "sm", className: "group h-11 px-5" })}>
              دریافت اپلیکیشن
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            </SectionLink>
          </span>
          <button onClick={() => setOpen(true)} aria-label="باز کردن منو" aria-expanded={open} className="grid size-10 place-items-center rounded-full text-ink hover:bg-ink/5 lg:hidden">
            <Menu className="size-5" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 overflow-y-auto bg-black/30 backdrop-blur-sm lg:hidden" onClick={close}>
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="m-4 rounded-3xl bg-surface p-3 shadow-lg ring-1 ring-line"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-2">
                <Logo home={home} />
                <button onClick={close} aria-label="بستن منو" className="grid size-10 place-items-center rounded-full text-ink hover:bg-ink/5">
                  <X className="size-5" />
                </button>
              </div>
              <ul className="mt-2">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <SectionLink home={home} href={n.href} onClick={close} className="block rounded-2xl px-4 py-3 text-base font-semibold text-ink hover:bg-surface-2">
                      {n.label}
                    </SectionLink>
                  </li>
                ))}
              </ul>
              <p className="mt-2 border-t border-line px-4 pb-1 pt-4 text-xs font-bold text-ink-2">درباره اینو</p>
              <ul className="grid grid-cols-2">
                {LEGAL_NAV.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={close}
                      aria-current={current === l.href ? "page" : undefined}
                      className={cn("block rounded-2xl px-4 py-3 text-sm font-medium hover:bg-surface-2", current === l.href ? "text-primary-500" : "text-ink-2")}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <SectionLink home={home} href="#download" onClick={close} className={buttonClass({ variant: "primary", size: "lg", className: "mt-3 w-full" })}>
                دریافت اپلیکیشن
              </SectionLink>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
