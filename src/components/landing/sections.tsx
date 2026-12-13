"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Bell,
  CalendarCheck2,
  Check,
  Clock,
  Headset,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone as PhoneIcon,
  Plus,
  Quote,
  Repeat,
  ShieldCheck,
  Sparkles,
  Star,
  Telegram,
  TrendingUp,
  Wallet,
} from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { Avatar } from "@/components/ui/misc";
import { cn } from "@/lib/cn";
import { ALL_TYPES, BUSINESS_POINTS, CATEGORIES, FAQ, FOOTER, STATS, STEPS, TESTIMONIALS } from "./content";
import { Logo, StoreButtons } from "./hero";
import { Counter, EASE, Eyebrow, ImageSlot, Marquee, Phone, Reveal, SectionTitle } from "./primitives";

const SALON_NAMES = ["سالن رز", "باربرشاپ مدرن", "ناخن‌کده لیلی", "کلینیک پوست آوا", "اسپا آرامش", "سالن مو نیلوفر", "استودیو میکاپ ماهور", "آرایشگاه آقایان پارسا"];

/* ── Trust strip ── */
export function TrustStrip() {
  return (
    <section className="relative border-y border-line/70 bg-surface py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 md:flex-row md:gap-10">
        <p className="shrink-0 text-center text-sm leading-7 text-ink-2 md:border-l md:border-line md:pl-10 md:text-right">
          مورد اعتماد <b className="text-primary-500">+۲٬۵۰۰ سالن</b>
          <br className="hidden md:block" /> در سراسر ایران
        </p>
        <Marquee duration={36} className="w-full">
          {SALON_NAMES.map((n) => (
            <span key={n} className="flex shrink-0 items-center gap-2 px-6 text-lg font-black text-ink-3/90" dir="rtl">
              <Sparkles className="size-5 text-primary-300" />
              {n}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* ── Stats ── */
export function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="grid gap-4 md:grid-cols-[1.15fr_1fr_1fr]">
        <Reveal className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#0e0e13] p-7 text-white md:row-span-2">
          <div className="absolute -left-20 -top-20 size-64 rounded-full bg-primary-500/40 blur-[90px]" />
          <div className="absolute -bottom-24 right-0 size-56 rounded-full bg-secondary-500/30 blur-[90px]" />
          <div className="relative">
            <Eyebrow dark>اینو در یک نگاه</Eyebrow>
            <h3 className="mt-5 text-2xl font-black leading-[1.5] md:text-[28px]">
              بزرگ‌ترین شبکه‌ی رزرو آنلاین
              <br />
              خدمات زیبایی در ایران
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">هر روز هزاران نفر با اینو نوبت می‌گیرن و صدها سالن تقویمشون رو با اینو مدیریت می‌کنن.</p>
          </div>
          <span className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#e4ff6b] px-3 py-1.5 text-xs font-bold text-[#171717]">
            <TrendingUp className="size-4" /> رشد ۳ برابری در سال گذشته
          </span>
        </Reveal>
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={0.08 * (i + 1)} className="rounded-[28px] bg-surface-2 p-7 ring-1 ring-line/60">
            <p className="text-4xl font-black tracking-tight text-ink md:text-5xl">
              <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
            </p>
            <div className="my-4 h-px bg-line" />
            <p className="text-sm text-ink-2">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Feature bento ── (visual style: layered mini-UI scenes on a soft stage, faded edges, glow) */
const SLOTS = ["۱۰:۰۰", "۱۰:۳۰", "۱۱:۰۰", "۱۱:۳۰", "۱۲:۰۰", "۱۶:۰۰", "۱۶:۳۰", "۱۷:۰۰", "۱۸:۳۰"];
const TAKEN = [1, 3, 6];
const DAYS = [
  ["شنبه", "۲۲"],
  ["یکشنبه", "۲۳"],
  ["دوشنبه", "۲۴"],
  ["سه‌شنبه", "۲۵"],
];

function Stage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative h-60 overflow-hidden rounded-[22px] bg-[var(--lp-panel)] md:h-64", className)}>
      <div className="grid-lines fade-radial pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-300/30 blur-[70px] dark:bg-primary-500/25" />
      {children}
    </div>
  );
}

function SlotsVisual() {
  const free = SLOTS.map((_, i) => i).filter((i) => !TAKEN.includes(i));
  const [k, setK] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setK((v) => (v + 1) % free.length), 1700);
    return () => clearInterval(t);
  }, [free.length]);
  const sel = free[k];
  return (
    <Stage>
      {/* back card */}
      <div className="absolute left-1/2 top-9 w-[78%] max-w-[360px] -translate-x-[46%] -rotate-[5deg] rounded-2xl bg-surface/70 p-3 opacity-70 lp-card">
        <div className="h-2 w-16 rounded-full bg-ink/10" />
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-9 rounded-lg bg-surface-2" />
          ))}
        </div>
      </div>
      {/* front card */}
      <div className="fade-b absolute left-1/2 top-6 w-[86%] max-w-[390px] -translate-x-1/2 rounded-2xl bg-surface p-3.5 shadow-[0_0_0_1px_var(--lp-ring),0_24px_40px_-20px_rgba(34,25,76,0.35)]">
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-black text-ink">انتخاب زمان</span>
          <span className="rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-bold text-success">● زنده</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {DAYS.map(([d, n], i) => (
            <div key={d} className={cn("rounded-xl py-1.5 text-center", i === 1 ? "brand-gradient text-white shadow-[0_6px_14px_-6px_rgba(105,79,253,0.8)]" : "bg-surface-2 text-ink-2")}>
              <p className="text-[10px] opacity-80">{d}</p>
              <p className="text-sm font-black">{n}</p>
            </div>
          ))}
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {SLOTS.map((s, i) => (
            <div
              key={s}
              className={cn(
                "relative grid h-9 place-items-center rounded-lg text-[13px] font-semibold tabular-nums transition-colors duration-300",
                TAKEN.includes(i) ? "bg-surface-2 text-ink-3 line-through" : "text-ink ring-1 ring-inset ring-[var(--lp-ring)]",
                sel === i && "text-white ring-0",
              )}
            >
              {sel === i && (
                <>
                  <motion.span layoutId="slot-sel" className="absolute inset-0 rounded-lg btn-fancy" transition={{ type: "spring", stiffness: 320, damping: 28 }} />
                  <motion.span
                    key={k}
                    className="absolute inset-0 rounded-lg ring-2 ring-primary-400"
                    initial={{ scale: 1, opacity: 0.9 }}
                    animate={{ scale: 1.25, opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </>
              )}
              <span className="relative">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

const ORBIT = [
  { r: 0, a: 20, hue: 262, n: "رز" },
  { r: 0, a: 200, hue: 30, n: "پا" },
  { r: 1, a: 80, hue: 320, n: "لی" },
  { r: 1, a: 250, hue: 190, n: "آوا" },
  { r: 2, a: 140, hue: 150, n: "نی" },
  { r: 2, a: 320, hue: 0, n: "ما" },
];
const RADII = [62, 104, 146];

function RadarVisual() {
  return (
    <Stage>
      <div className="fade-radial absolute inset-0">
        <div className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2">
          {RADII.map((r, i) => (
            <span
              key={r}
              className={cn("absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border", i === 2 ? "border-dashed border-primary-300/60" : "border-primary-300/50")}
              style={{ width: r * 2, height: r * 2 }}
            />
          ))}
          {/* sweep */}
          <motion.span
            className="absolute left-1/2 top-1/2 size-[292px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_0deg,rgba(105,79,253,0.22),transparent_25%)]"
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
          <motion.div className="absolute left-0 top-0" animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}>
            {ORBIT.map((o) => {
              const rad = (o.a * Math.PI) / 180;
              const x = Math.cos(rad) * RADII[o.r];
              const y = Math.sin(rad) * RADII[o.r];
              return (
                <motion.span
                  key={o.n}
                  className="absolute rounded-full ring-[3px] ring-surface shadow-md"
                  style={{ left: x - 16, top: y - 16 }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                >
                  <Avatar name={o.n} hue={o.hue} size={32} />
                </motion.span>
              );
            })}
          </motion.div>
          {/* you */}
          <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl brand-gradient text-white shadow-[0_10px_30px_-6px_rgba(105,79,253,0.9)]">
            <MapPin className="size-6" />
          </span>
        </div>
      </div>
      <div className="lp-float absolute bottom-3 right-3 flex items-center gap-2 rounded-xl px-3 py-2 text-xs backdrop-blur">
        <span className="size-2 rounded-full bg-success shadow-[0_0_0_3px_rgba(0,201,81,0.2)]" />
        <span className="font-bold text-ink">۱۲ سالن</span>
        <span className="text-ink-3">در ۲ کیلومتری شما</span>
      </div>
    </Stage>
  );
}

const NOTIFS = [
  { t: "نوبت فردا ساعت ۱۸:۳۰", s: "سالن رز · براشینگ", c: "bg-primary-50 text-primary-500", i: <Bell className="size-4" /> },
  { t: "پرداخت موفق بود", s: "۳۵۰٬۰۰۰ تومان", c: "bg-success-soft text-success", i: <Check className="size-4" /> },
  { t: "نظرت رو ثبت کن ⭐", s: "تجربه‌ات چطور بود؟", c: "bg-caution-soft text-caution", i: <Star className="size-4" /> },
  { t: "یه وقت خالی پیدا شد!", s: "ناخن‌کده لیلی · امروز ۱۷:۰۰", c: "bg-info-soft text-info", i: <CalendarCheck2 className="size-4" /> },
];

function NotifVisual() {
  const list = [...NOTIFS, ...NOTIFS];
  return (
    <Stage>
      <div className="fade-y absolute inset-0 overflow-hidden px-5 pt-4">
        <motion.div className="flex flex-col gap-3 pb-3" animate={{ y: ["0%", "-50%"] }} transition={{ duration: 14, repeat: Infinity, ease: "linear" }}>
          {list.map((it, i) => (
            <div key={i} className="lp-float flex items-center gap-3 rounded-2xl p-3 backdrop-blur">
              <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl", it.c)}>{it.i}</span>
              <span className="min-w-0 text-right">
                <span className="block truncate text-[13px] font-bold text-ink">{it.t}</span>
                <span className="block truncate text-[11px] text-ink-3">{it.s}</span>
              </span>
              <span className="ms-auto shrink-0 text-[10px] text-ink-3">الان</span>
            </div>
          ))}
        </motion.div>
      </div>
    </Stage>
  );
}

function WalletVisual() {
  return (
    <Stage>
      <div className="absolute left-1/2 top-[46%] w-[78%] max-w-[260px] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 translate-y-5 rotate-[9deg] scale-[0.92] rounded-[20px] bg-[linear-gradient(135deg,#f0c6ff,#c7ceff)] opacity-80 dark:opacity-40" />
        <div className="absolute inset-0 translate-y-2.5 -rotate-[6deg] scale-[0.96] rounded-[20px] bg-[linear-gradient(135deg,#a5abff,#8780ff)] opacity-80 dark:opacity-50" />
        <motion.div
          whileHover={{ rotate: -2, y: -4 }}
          className="relative overflow-hidden rounded-[20px] p-4 text-white brand-gradient shadow-[0_24px_40px_-18px_rgba(105,79,253,0.9)]"
        >
          <div className="absolute -left-8 -top-10 size-32 rounded-full bg-white/20 blur-2xl" />
          <div className="relative flex items-center justify-between text-[11px] text-white/75">
            <span>کیف پول اینو</span>
            <span className="h-4 w-6 rounded-[4px] bg-gradient-to-br from-yellow-200 to-amber-400 opacity-90" />
          </div>
          <p className="relative mt-5 text-2xl font-black tabular-nums">
            <Counter value={1250000} />
            <span className="ms-1 text-xs font-medium text-white/70">تومان</span>
          </p>
          <p className="relative mt-3 font-mono text-[11px] tracking-[0.2em] text-white/60" dir="ltr">
            •••• 4821
          </p>
        </motion.div>
        <motion.span
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="lp-float absolute -bottom-7 -left-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-black text-ink"
        >
          <span className="grid size-5 place-items-center rounded-full bg-caution text-[10px] text-white">٪</span>
          +۵٪ کش‌بک
        </motion.span>
      </div>
    </Stage>
  );
}

const CLOUD = [
  { x: 8, y: 14, s: 30, h: 200 },
  { x: 26, y: 70, s: 36, h: 320 },
  { x: 14, y: 44, s: 24, h: 30 },
  { x: 82, y: 18, s: 34, h: 150 },
  { x: 90, y: 56, s: 26, h: 262 },
  { x: 72, y: 78, s: 30, h: 0 },
  { x: 48, y: 8, s: 22, h: 190 },
  { x: 60, y: 86, s: 22, h: 290 },
  { x: 36, y: 22, s: 20, h: 100 },
];

const CLOUD_NAMES = ["س", "م", "ع", "ن", "پ", "ر", "ل", "آ", "ک"];

function ReviewsVisual() {
  return (
    <Stage>
      <div className="fade-radial absolute inset-0">
        {CLOUD.map((c, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full ring-2 ring-surface"
            style={{ left: `${c.x}%`, top: `${c.y}%` }}
            animate={{ y: [0, i % 2 ? -5 : 5, 0] }}
            transition={{ duration: 3 + (i % 3), repeat: Infinity, ease: "easeInOut" }}
          >
            <Avatar name={CLOUD_NAMES[i % CLOUD_NAMES.length]} hue={c.h} size={c.s} />
          </motion.span>
        ))}
      </div>
      <div className="absolute left-1/2 top-1/2 w-[72%] max-w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-surface p-3.5 shadow-[0_0_0_1px_var(--lp-ring),0_20px_40px_-18px_rgba(34,25,76,0.4)]">
        <div className="flex items-center justify-between">
          <span className="text-3xl font-black text-ink">۴٫۹</span>
          <div className="text-left">
            <div className="flex gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.span key={i} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.08, type: "spring" }}>
                  <Star className="size-3.5 fill-caution text-caution" />
                </motion.span>
              ))}
            </div>
            <p className="mt-0.5 text-[10px] text-ink-3">۱٬۲۴۰ نظر تأییدشده</p>
          </div>
        </div>
        <p className="mt-2.5 rounded-xl bg-surface-2 p-2.5 text-[11px] leading-5 text-ink-2">«کار تمیز و دقیق، دقیقاً همون ساعتی که رزرو کردم.»</p>
      </div>
    </Stage>
  );
}

function FeatureCard({
  title,
  desc,
  icon,
  children,
  className,
  delay = 0,
}: {
  title: string;
  desc: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={cn("lp-card lp-card-hover group flex flex-col rounded-[28px] bg-surface p-2.5 transition-shadow duration-300", className)}>
      {children}
      <div className="flex gap-3 px-3.5 pb-3.5 pt-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-500 [&>svg]:size-5">{icon}</span>
        <div>
          <h3 className="text-[17px] font-black text-ink">{title}</h3>
          <p className="mt-1 text-sm leading-7 text-ink-2">{desc}</p>
        </div>
      </div>
    </Reveal>
  );
}

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-24 bg-surface-2 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          eyebrow="چرا اینو؟"
          title={
            <>
              هر چیزی که برای یک نوبت
              <span className="text-gradient"> بی‌دردسر </span>
              لازم داری
            </>
          }
          desc="از پیدا کردن سالن نزدیک تا یادآوری قبل از نوبت؛ اینو همه‌ی مسیر رو برات ساده کرده."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-6">
          <FeatureCard className="md:col-span-3" icon={<Clock />} title="زمان‌های خالی، لحظه‌ای" desc="تقویم واقعی هر آرایشگر رو ببین و ساعت دلخواهت رو همون لحظه قفل کن.">
            <SlotsVisual />
          </FeatureCard>
          <FeatureCard className="md:col-span-3" delay={0.08} icon={<MapPin />} title="نزدیک‌ترین سالن‌ها" desc="سالن‌های اطرافت رو ببین و بر اساس فاصله، قیمت و امتیاز مقایسه کن.">
            <RadarVisual />
          </FeatureCard>
          <FeatureCard className="md:col-span-2" delay={0.04} icon={<Bell />} title="یادآوری هوشمند" desc="قبل از نوبت بهت خبر می‌دیم تا هیچ نوبتی از دستت نره.">
            <NotifVisual />
          </FeatureCard>
          <FeatureCard className="md:col-span-2" delay={0.12} icon={<Wallet />} title="پرداخت امن و کیف پول" desc="پرداخت آنلاین امن، بازگشت وجه سریع و کش‌بک روی هر رزرو.">
            <WalletVisual />
          </FeatureCard>
          <FeatureCard className="md:col-span-2" delay={0.2} icon={<Star />} title="نظرات واقعی" desc="فقط کسایی که واقعاً نوبت گرفتن می‌تونن نظر بدن.">
            <ReviewsVisual />
          </FeatureCard>
        </div>
        <Reveal className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            { i: <Repeat className="size-5" />, t: "لغو و جابه‌جایی آسان", d: "با یک لمس، بدون تماس" },
            { i: <ShieldCheck className="size-5" />, t: "سالن‌های تأییدشده", d: "مدارک همه‌ی سالن‌ها بررسی می‌شه" },
            { i: <Headset className="size-5" />, t: "پشتیبانی همیشگی", d: "هر روز هفته کنارتیم" },
          ].map((x) => (
            <div key={x.t} className="lp-card flex items-center gap-3 rounded-2xl bg-surface p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-500">{x.i}</span>
              <span>
                <span className="block text-sm font-bold text-ink">{x.t}</span>
                <span className="block text-xs text-ink-3">{x.d}</span>
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ── Categories ── */
export function Categories() {
  return (
    <section id="categories" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            align="start"
            eyebrow="دسته‌بندی‌ها"
            title="هر مراقبتی که دنبالشی، یک‌جا"
            desc="از کوتاهی مو و ناخن تا پوست، اسپا و حتی خدمات حیوانات خانگی."
          />
          <Reveal>
            <a href="#download" className={buttonClass({ size: "md", className: "group" })}>
              مشاهده همه‌ی خدمات
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            </a>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.07}>
              <a href="#download" className="group relative block aspect-[4/5] overflow-hidden rounded-[28px] bg-surface-2">
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                  <ImageSlot id={c.id} rounded="rounded-none" labelAt="top" />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                <span className="absolute right-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-bold text-[#171717] backdrop-blur">{c.count}</span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 md:p-5">
                  <div className="text-white">
                    <h3 className="text-lg font-black md:text-xl">{c.title}</h3>
                    <p className="mt-1 hidden text-xs text-white/75 sm:block">{c.desc}</p>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#171717] transition-transform duration-300 group-hover:-rotate-45">
                    <ArrowLeft className="size-4" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <Marquee duration={50} className="mt-8">
          {ALL_TYPES.map((t) => (
            <span key={t} className="flex shrink-0 items-center gap-2 rounded-full lp-card bg-surface px-4 py-2.5 text-sm font-semibold text-ink" dir="rtl">
              <Sparkles className="size-4 text-primary-500" />
              {t}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* ── How it works ── */
export function HowItWorks() {
  return (
    <section id="how" className="relative scroll-mt-24 overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full bg-[linear-gradient(180deg,var(--surface)_0%,#f3f1ff_50%,var(--surface)_100%)] dark:bg-[linear-gradient(180deg,var(--surface)_0%,#16132a_50%,var(--surface)_100%)]" />
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="چطور کار می‌کند" title="سه قدم تا صندلی سالن" desc="کمتر از یک دقیقه طول می‌کشه. جدی می‌گیم." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1} className="group relative flex flex-col overflow-hidden lp-card rounded-[28px] bg-surface">
              <div className="relative h-72 overflow-hidden bg-[var(--lp-panel)]">
                <div className="absolute left-1/2 top-8 w-[62%] -translate-x-1/2 transition-transform duration-700 ease-out group-hover:-translate-y-3">
                  <Phone app={s.app} />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent" />
              </div>
              <div className="p-6 pt-4">
                <span className="grid size-9 place-items-center rounded-full bg-ink text-sm font-black text-white">{s.n}</span>
                <h3 className="mt-4 text-lg font-black text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-7 text-ink-2">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── For businesses (dark) ── */
function MiniDashboard() {
  const bars = [38, 52, 44, 66, 58, 80, 72, 92, 84, 100, 88, 96];
  return (
    <div className="rounded-[24px] bg-[#16161d] p-4 ring-1 ring-white/10 md:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-white/50">درآمد این ماه</p>
          <p className="mt-1 text-2xl font-black text-white tabular-nums">
            <Counter value={186} suffix=" میلیون" />
          </p>
        </div>
        <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-bold text-[#5cf08f]">+۲۴٪</span>
      </div>
      <div className="mt-5 flex h-28 items-end gap-1.5" dir="ltr">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            className={cn("flex-1 rounded-t-md", i === bars.length - 3 ? "brand-gradient" : "bg-white/10")}
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE, delay: i * 0.04 }}
          />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          ["۴۸", "نوبت امروز"],
          ["۹۲٪", "پرشدگی"],
          ["۴٫۹", "امتیاز"],
        ].map(([v, l]) => (
          <div key={l} className="rounded-xl bg-white/5 p-3 ring-1 ring-white/5">
            <p className="text-base font-black text-white">{v}</p>
            <p className="text-[11px] text-white/50">{l}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        {[
          ["سارا م.", "براشینگ · ۱۶:۳۰", 262],
          ["نیلوفر ک.", "کاشت ناخن · ۱۷:۰۰", 320],
        ].map(([n, s, h]) => (
          <div key={n as string} className="flex items-center gap-3 rounded-xl bg-white/5 p-2.5 ring-1 ring-white/5">
            <Avatar name={n as string} hue={h as number} size={32} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-white">{n}</p>
              <p className="text-[11px] text-white/50">{s}</p>
            </div>
            <span className="rounded-full bg-primary-500/20 px-2 py-0.5 text-[11px] font-bold text-primary-300">تأیید شده</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Business() {
  return (
    <section id="business" className="relative scroll-mt-24 overflow-hidden bg-[#0b0b10] py-20 text-white md:py-28 dark:border-y dark:border-white/5 dark:bg-[#0c0a17]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-0 h-[500px] w-[600px] rounded-full bg-primary-500/25 blur-[140px]" />
        <div className="absolute -left-40 bottom-0 h-[400px] w-[500px] rounded-full bg-secondary-500/15 blur-[140px]" />
        <div className="dot-grid-dark absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div>
          <SectionTitle
            dark
            align="start"
            eyebrow="برای سالن‌ها و کسب‌وکارها"
            title={
              <>
                صندلی‌های خالی سالنت رو
                <br />
                <span className="text-gradient-light">پر از مشتری کن</span>
              </>
            }
            desc="اینو فقط یک اپ رزرو نیست؛ یک پنل کامل برای مدیریت نوبت‌ها، آرایشگرها، درآمد و مشتری‌هاست."
          />
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-3">
              {BUSINESS_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] leading-7 text-white/80">
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#e4ff6b] text-[#171717]">
                    <Check className="size-3.5" strokeWidth={2.5} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#download" className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-base font-bold text-[#171717] transition-all hover:bg-white/90 active:scale-[0.98]">
                ثبت رایگان سالن
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              </a>
              <a href="#faq" className="inline-flex h-12 items-center rounded-full px-6 text-base font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/10">
                تعرفه و کارمزد
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="relative">
          <div className="grid gap-4 sm:grid-cols-[0.85fr_1fr]">
            <div className="relative hidden overflow-hidden rounded-[24px] ring-1 ring-white/10 sm:block">
              <ImageSlot id="salon-owner" rounded="rounded-[24px]" labelAt="top" />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-black/50 p-3 backdrop-blur-md">
                <p className="text-sm font-bold">مریم کریمی</p>
                <p className="text-[11px] text-white/60">مدیر سالن رز · عضو اینو از ۱۴۰۲</p>
              </div>
            </div>
            <MiniDashboard />
          </div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-2xl bg-surface p-3 pe-5 text-ink shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)] md:flex"
          >
            <span className="grid size-10 place-items-center rounded-full bg-primary-50 text-primary-500">
              <CalendarCheck2 className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-black">+۳۸ نوبت جدید</span>
              <span className="block text-[11px] text-ink-3">در هفته‌ی گذشته</span>
            </span>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Testimonials ── */
function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <figure dir="rtl" className="flex w-[320px] shrink-0 flex-col justify-between lp-card rounded-[24px] bg-surface p-5 text-right md:w-[360px]">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="size-4 fill-caution text-caution" />
            ))}
          </div>
          <Quote className="size-6 text-primary-200" />
        </div>
        <blockquote className="mt-3 text-sm leading-7 text-ink-2">«{t.text}»</blockquote>
      </div>
      <figcaption className="mt-5 flex items-center gap-3">
        <Avatar name={t.name} hue={t.hue} size={38} />
        <span>
          <span className="block text-sm font-bold text-ink">{t.name}</span>
          <span className="block text-xs text-ink-3">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const half = Math.ceil(TESTIMONIALS.length / 2);
  return (
    <section className="overflow-hidden bg-surface-2 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle eyebrow="نظر کاربران" title="آدم‌ها درباره‌ی اینو چی می‌گن" desc="از مشتری‌هایی که دیگه پشت تلفن منتظر نمی‌مونن تا سالن‌هایی که تقویمشون پره." />
      </div>
      <div className="mt-14 space-y-4">
        <Marquee duration={90} repeat={3}>
          {TESTIMONIALS.slice(0, half).map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </Marquee>
        <Marquee duration={90} repeat={3} reverse>
          {TESTIMONIALS.slice(half).map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* ── FAQ ── */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_340px]">
        <div>
          <SectionTitle align="start" eyebrow="سوالات متداول" title="جواب سوال‌هات اینجاست" />
          <Reveal delay={0.1} className="mt-10 divide-y divide-line lp-card rounded-[28px] bg-surface px-6">
            {FAQ.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-right text-[15px] font-bold text-ink"
                  >
                    {f.q}
                    <span className={cn("grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300", isOpen ? "rotate-45 bg-primary-500 text-white" : "bg-surface-2 text-ink-2")}>
                      <Plus className="size-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, filter: "blur(4px)" }}
                        animate={{ height: "auto", opacity: 1, filter: "blur(0px)" }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pe-12 text-sm leading-8 text-ink-2">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </Reveal>
        </div>
        <Reveal delay={0.2} className="h-fit rounded-[28px] bg-surface-2 p-7 ring-1 ring-line/60 lg:sticky lg:top-28 lg:mt-[120px]">
          <span className="grid size-12 place-items-center rounded-2xl bg-surface text-primary-500 shadow-ring">
            <Headset className="size-6" />
          </span>
          <h3 className="mt-5 text-xl font-black text-ink">هنوز سوال داری؟</h3>
          <p className="mt-2 text-sm leading-7 text-ink-2">تیم پشتیبانی اینو هر روز هفته آماده‌ی پاسخ‌گوییه.</p>
          <div className="mt-6 space-y-2 text-sm">
            <a href={`tel:${FOOTER.contact.phone}`} className="flex items-center gap-2 rounded-xl bg-surface p-3 font-semibold text-ink shadow-ring">
              <PhoneIcon className="size-4 text-primary-500" /> {FOOTER.contact.phone}
            </a>
            <a href={`mailto:${FOOTER.contact.email}`} className="flex items-center gap-2 rounded-xl bg-surface p-3 font-semibold text-ink shadow-ring" dir="ltr">
              <Mail className="size-4 text-primary-500" /> {FOOTER.contact.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Download CTA ── */
export function DownloadCta() {
  return (
    <section id="download" className="scroll-mt-24 px-5 pb-20 md:pb-28">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] brand-gradient px-6 pt-14 text-white md:px-14 md:pt-0">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 size-80 rounded-full bg-white/20 blur-[90px]" />
          <div className="dot-grid-dark absolute inset-0 opacity-30" />
        </div>
        <div className="relative grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
          <div className="text-center md:py-16 md:text-right">
            <Eyebrow dark>رایگان برای همه</Eyebrow>
            <h2 className="mt-5 text-balance text-3xl font-black leading-[1.35] md:text-5xl md:leading-[1.3]">
              اولین نوبتت رو همین امروز با اینو بگیر
            </h2>
            <p className="mt-4 text-base leading-8 text-white/75">اپلیکیشن اینو رو نصب کن و اولین رزروت رو با ۲۰٪ تخفیف ثبت کن.</p>
            <StoreButtons onAccent className="mt-8 md:justify-start" />
          </div>
          <div className="relative mx-auto h-[360px] w-[240px] md:h-[460px] md:w-[270px]">
            <motion.div initial={{ y: 80 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE }} className="absolute inset-x-0 top-0">
              <Phone app="review" />
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ── Footer ── */
export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface pt-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-7 text-ink-2">اینو، پلتفرم رزرو آنلاین نوبت سالن‌های زیبایی، آرایشگاه‌ها و مراکز مراقبت پوست در سراسر ایران.</p>
          <div className="mt-5 flex gap-2">
            {[Instagram, Telegram, Linkedin].map((I, i) => (
              <a key={i} href="#top" aria-label={["اینستاگرام", "تلگرام", "لینکدین"][i]} className="grid size-10 place-items-center rounded-full bg-surface-2 text-ink-2 transition-colors hover:bg-primary-50 hover:text-primary-500">
                <I className="size-5" />
              </a>
            ))}
          </div>
        </div>
        {FOOTER.columns.map((c) => (
          <div key={c.title}>
            <p className="text-sm font-black text-ink">{c.title}</p>
            <ul className="mt-4 space-y-3">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#top" className="text-sm text-ink-2 transition-colors hover:text-primary-500">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line px-5 py-6 text-xs text-ink-3 md:flex-row">
        <span>© ۱۴۰۵ اینو. تمام حقوق محفوظ است.</span>
        <span>ساخته‌شده با ♥ برای زیبایی شما</span>
      </div>
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="footer-word -mb-[0.28em] text-center font-black leading-none">اینو</p>
      </div>
    </footer>
  );
}
