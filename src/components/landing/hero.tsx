"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { ArrowLeft, Bell, CheckCircle2, Hand, Menu, Moon, Star, Sun, Wallet, X } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { InoMark } from "@/components/ui/kit";
import { Avatar } from "@/components/ui/misc";
import { cn } from "@/lib/cn";
import { useMounted } from "@/lib/hooks";
import { NAV, STORE_LINKS } from "./content";
import { IMAGES } from "./images";
import { EASE, ImageSlot, Phone } from "./primitives";
import { useActiveSection } from "./scroll";

export function Logo({ light }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2" aria-label="اینو">
      <InoMark size={34} />
      <span className={cn("text-xl font-black tracking-tight", light ? "text-white" : "text-ink")}>اینو</span>
    </a>
  );
}

/* ── Light / dark switch ── */
function ThemeSwitch({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      onClick={() => setTheme(dark ? "light" : "dark")}
      aria-label={dark ? "حالت روشن" : "حالت تیره"}
      className={cn("relative grid size-10 place-items-center overflow-hidden rounded-full text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink", className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ y: 14, opacity: 0, rotate: -40 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 40 }}
          transition={{ duration: 0.25 }}
        >
          {dark ? <Moon className="size-[18px]" /> : <Sun className="size-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/* ── Floating pill navigation ── */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV.map((n) => n.href.slice(1)));
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <motion.nav
        initial={{ y: -30, opacity: 0, filter: "blur(8px)" }}
        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.7, ease: EASE }}
        className={cn(
          "mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-full ps-3 pe-2 transition-all duration-300",
          scrolled ? "lp-glass-strong" : "lp-glass",
        )}
      >
        <Logo />
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((n) => {
            const on = active === n.href.slice(1);
            return (
              <li key={n.href} className="relative">
                {on && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-primary-50 ring-1 ring-primary-100"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <a
                  href={n.href}
                  className={cn("relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors", on ? "text-primary-500" : "text-ink-2 hover:text-ink")}
                >
                  {n.label}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-1.5">
          <ThemeSwitch />
          <span className="hidden items-center gap-2 sm:flex">
            <a href="#business" className={buttonClass({ variant: "ghost", size: "sm" })}>
              ثبت سالن
            </a>
            <a href="#download" className={buttonClass({ variant: "primary", size: "sm", className: "group h-11 px-5" })}>
              دریافت اپلیکیشن
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            </a>
          </span>
          <button
            onClick={() => setOpen(true)}
            aria-label="باز کردن منو"
            className="grid size-10 place-items-center rounded-full text-ink hover:bg-ink/5 lg:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0, filter: "blur(8px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="m-4 rounded-3xl bg-surface p-3 shadow-lg ring-1 ring-line"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-2">
                <Logo />
                <button onClick={() => setOpen(false)} aria-label="بستن منو" className="grid size-10 place-items-center rounded-full text-ink hover:bg-ink/5">
                  <X className="size-5" />
                </button>
              </div>
              <ul className="mt-2 space-y-1">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a onClick={() => setOpen(false)} href={n.href} className="block rounded-2xl px-4 py-3 text-base font-semibold text-ink hover:bg-surface-2">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a onClick={() => setOpen(false)} href="#download" className={buttonClass({ variant: "primary", size: "lg", className: "mt-3 w-full" })}>
                دریافت اپلیکیشن
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

const downloadStores = [
  { id: "bazaar", name: "بازار", logo: "bazaar-mark.png", logoSize: 32 },
  { id: "myket", name: "مایکت", logo: "myket-mark.svg", logoSize: 25 },
] as const;

export function StoreButtons({ className, onAccent }: { className?: string; onAccent?: boolean }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const unavailable = downloadStores.filter(({ id }) => !STORE_LINKS[id]);
  return (
    <div className="flex flex-col gap-2">
      <div className={cn("flex flex-wrap items-center justify-center gap-2.5", className)}>
        {downloadStores.map(({ id, name, logo, logoSize }) => {
          const href = STORE_LINKS[id];
          return (
            <a
              key={id}
              href={href || undefined}
              role={href ? undefined : "link"}
              aria-disabled={href ? undefined : true}
              data-store={id}
              className={cn(
                "lp-store-button group flex min-h-15 w-[clamp(136px,19.5vw,176px)] items-center gap-2 rounded-[20px] border p-2 text-start text-ink md:gap-2.5",
                href && "focus-visible:outline-2 focus-visible:outline-offset-4",
                href && (onAccent ? "focus-visible:outline-white" : "focus-visible:outline-primary-500"),
              )}
            >
              <span className="lp-store-logo grid size-9 shrink-0 place-items-center rounded-xl md:size-10">
                <Image
                  src={`${base}/landing/stores/${logo}`}
                  alt=""
                  width={logoSize}
                  height={logoSize}
                  unoptimized
                />
              </span>
              <span className="flex flex-1 flex-col items-start gap-0.5 whitespace-nowrap leading-none">
                <span className="text-[11px] font-medium text-ink-2">دریافت از</span>
                <span className="text-[17px] font-black">{name}</span>
              </span>
              <span aria-hidden className="lp-store-arrow grid size-5 shrink-0 place-items-center rounded-full md:size-6">
                <ArrowLeft className="size-3.5" />
              </span>
            </a>
          );
        })}
      </div>
      {unavailable.length > 0 && (
        <p className={cn("text-xs leading-5", onAccent ? "text-white/90" : "text-ink-2")}>
          {unavailable.length === downloadStores.length
            ? "لینک‌های نصب هنوز در دسترس نیستند."
            : `لینک نصب از ${unavailable[0].name} هنوز در دسترس نیست.`}
        </p>
      )}
    </div>
  );
}

/* ── Hero ── */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const phonesY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const sideRotate = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const sideRotateNeg = useTransform(sideRotate, (v) => -v);
  const skyReady = IMAGES["hero-sky"].ready;

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pt-32 md:pt-40">
      {/* sky */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#e9e6ff_0%,#eef0ff_35%,#f6f4ff_70%,var(--surface)_100%)] dark:bg-[linear-gradient(180deg,#191433_0%,#141126_40%,var(--surface)_100%)]" />
        {skyReady ? (
          <ImageSlot id="hero-sky" rounded="rounded-none" className="opacity-90 dark:opacity-30" priority />
        ) : (
          <>
            <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary-200/50 blur-[120px] dark:bg-primary-500/25" />
            <div className="absolute right-[-10%] top-[30%] h-[380px] w-[480px] rounded-full bg-secondary-200/50 blur-[110px] dark:bg-secondary-500/15" />
            <div className="absolute bottom-0 left-[-10%] h-[300px] w-[520px] rounded-full bg-white blur-[80px] dark:bg-transparent" />
            <span className="pointer-events-auto absolute bottom-6 left-6 hidden md:block" dir="ltr">
              <span className="rounded-full bg-ink/70 px-2 py-0.5 font-mono text-[10px] text-white">🖼 hero-sky · 2400×1400 (background)</span>
            </span>
          </>
        )}
        <div className="dot-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 text-center">
        <motion.a
          href="#features"
          initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          className="group inline-flex items-center gap-2 rounded-full bg-surface/80 p-1 pe-3 text-sm text-ink-2 shadow-ring backdrop-blur"
        >
          <span className="rounded-full bg-primary-500 px-2.5 py-0.5 text-xs font-bold text-white">تازه</span>
          رزرو آنی، بدون یک تماس تلفنی
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          className="mt-7 text-balance text-[34px] font-black leading-[1.25] tracking-tight text-ink sm:text-6xl md:text-[76px] md:leading-[1.2]"
        >
          زیبایی‌ات فقط
          <br />
          <span className="whitespace-nowrap">
          <span className="relative mx-[0.05em] inline-block px-[0.24em]">
            <motion.span
              aria-hidden
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}
              style={{ originX: 1 }}
              className="lp-highlight absolute inset-x-0 inset-y-[0.04em] rounded-[0.34em]"
            />
            <span className="text-gradient relative">یک لمس</span>
            <TapMark />
          </span>{" "}
          فاصله داره
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
          className="mt-6 max-w-2xl text-pretty text-base leading-8 text-ink-2 md:text-lg md:leading-9"
        >
          اینو بهترین سالن‌های زیبایی، آرایشگاه‌ها و مراکز مراقبت پوست شهرت رو یک‌جا جمع کرده. زمان‌های خالی رو زنده ببین، مقایسه کن و همون لحظه
          رزرو کن.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
          className="mt-9 flex flex-col items-center gap-5"
        >
          <StoreButtons />
          <div className="flex items-center gap-3 text-sm text-ink-2">
            <span className="flex -space-x-2 space-x-reverse">
              {[200, 280, 340, 20].map((h, i) => (
                <span key={h} className="rounded-full ring-2 ring-surface">
                  <Avatar name={["س", "م", "ع", "ن"][i]} hue={h} size={28} />
                </span>
              ))}
            </span>
            <span className="flex items-center gap-1 font-bold text-ink">
              <Star className="size-4 fill-caution text-caution" /> ۴٫۸
            </span>
            از ۱۲ هزار نظر کاربران
          </div>
        </motion.div>
      </div>

      {/* phones */}
      <motion.div style={{ y: phonesY }} className="relative mx-auto mt-16 h-[440px] max-w-5xl px-5 sm:h-[560px] md:mt-20 md:h-[640px]">
        <motion.div style={{ rotate: sideRotate }} className="absolute right-[4%] top-24 hidden w-[200px] sm:block md:right-[11%] md:w-[230px]">
          <motion.div
            initial={{ opacity: 0, x: 70, rotate: 4, filter: "blur(10px)" }}
            animate={{ opacity: 1, x: 0, rotate: 9, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.6 }}
          >
            <Phone app="salon" />
          </motion.div>
        </motion.div>
        <motion.div style={{ rotate: sideRotateNeg }} className="absolute left-[4%] top-24 hidden w-[200px] sm:block md:left-[11%] md:w-[230px]">
          <motion.div
            initial={{ opacity: 0, x: -70, rotate: -4, filter: "blur(10px)" }}
            animate={{ opacity: 1, x: 0, rotate: -9, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.6 }}
          >
            <Phone app="time" />
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 80, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.4 }}
          className="absolute left-1/2 top-0 z-10 w-[230px] -translate-x-1/2 sm:w-[260px] md:w-[290px]"
        >
          <Phone app="home" />
        </motion.div>

        {/* floating notifications */}
        <FloatCard
          className="right-[calc(50%+120px)] top-[36%] md:right-[calc(50%+160px)]"
          delay={0.9}
          float={4}
          tone="success"
          icon={<CheckCircle2 className="size-5" />}
          title="نوبتت تأیید شد"
          body="سالن آریا · یکشنبه ساعت ۱۰:۳۰"
        />
        <FloatCard
          className="left-[calc(50%+120px)] top-[10%] md:left-[calc(50%+160px)]"
          delay={1.05}
          float={5}
          tone="brand"
          icon={<Bell className="size-5" />}
          title="یادآوری نوبت"
          body="۲ ساعت دیگه · کوتاهی مو"
          time="۲ دقیقه پیش"
        />
        <FloatCard
          className="left-[calc(50%+100px)] top-[54%] md:left-[calc(50%+140px)]"
          delay={1.2}
          float={6}
          tone="caution"
          icon={<Wallet className="size-5" />}
          title="۵٪ کش‌بک گرفتی"
          body="۲۲٬۵۰۰ تومان به کیف پولت اضافه شد"
        />
      </motion.div>
      {/* fade into page — pinned to the section edge so the phones' shadow never ends in a hard line */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-56 bg-gradient-to-t from-surface via-surface/85 to-transparent" />
    </section>
  );
}

const TONES = {
  brand: "brand-gradient shadow-[0_8px_18px_-6px_rgba(105,79,253,0.7)]",
  success: "bg-[linear-gradient(135deg,#34d399,#10b981)] shadow-[0_8px_18px_-6px_rgba(16,185,129,0.65)]",
  caution: "bg-[linear-gradient(135deg,#fbbf24,#f59e0b)] shadow-[0_8px_18px_-6px_rgba(245,158,11,0.65)]",
} as const;

/* Floating notification, styled like a real push notification from the app */
function FloatCard({
  className,
  delay,
  float,
  tone,
  icon,
  title,
  body,
  time = "الان",
}: {
  className?: string;
  delay: number;
  float: number;
  tone: keyof typeof TONES;
  icon: React.ReactNode;
  title: string;
  body: string;
  time?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, filter: "blur(8px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={cn("absolute z-30 hidden md:block", className)}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: float, repeat: Infinity, ease: "easeInOut" }}
        className="lp-notif w-max min-w-[248px] rounded-[22px] p-3.5 text-right"
      >
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-ink-3">
          <InoMark size={16} />
          <span className="text-ink-2">اینو</span>
          <span className="ms-auto font-medium">{time}</span>
        </div>
        <div className="mt-2.5 flex items-center gap-3">
          <span className={cn("grid size-11 shrink-0 place-items-center rounded-[14px] text-white", TONES[tone])}>{icon}</span>
          <span className="min-w-0">
            <span className="block text-[15px] font-black leading-6 text-ink">{title}</span>
            <span className="block whitespace-nowrap text-[13px] font-medium leading-5 text-ink-2">{body}</span>
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* Animated "one tap" mark on the highlighted words */
function TapMark() {
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 0, scale: 0.4, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 16, delay: 1.25 }}
      className="absolute -bottom-[0.14em] -left-[0.2em] grid size-9 place-items-center md:size-12"
    >
      {[0, 1].map((i) => (
        <motion.span
          key={i}
          className="absolute inset-0 rounded-full bg-primary-400/40"
          animate={{ scale: [0.6, 1.9], opacity: [0.6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: 1.4 + i * 0.6, ease: "easeOut" }}
        />
      ))}
      <motion.span
        animate={{ scale: [1, 0.86, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, delay: 1.4, times: [0, 0.15, 0.35] }}
        className="relative grid size-full place-items-center rounded-full bg-surface text-primary-500 shadow-[0_0_0_1px_rgba(105,79,253,0.25),0_10px_24px_-8px_rgba(105,79,253,0.55)]"
      >
        <Hand className="size-[55%]" />
      </motion.span>
    </motion.span>
  );
}
