"use client";
/* eslint-disable @next/next/no-img-element -- static export: plain img, no optimizer */

/* Real Ino customer-app screens, coded from the Figma file
   (page "01 · Customer App"). Each screen is laid out at the design's
   native 393 × 852 and scaled to fit the phone frame, so sizes, spacing
   and type match the design 1:1. The app UI stays light in both site themes,
   like the real app. */

import { useLayoutEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Calendar03Icon,
  Call02Icon,
  Cancel01Icon,
  Clock01Icon,
  FavouriteIcon,
  Home05Icon,
  Location01Icon,
  Notification01Icon,
  Search01Icon,
  Share08Icon,
  Store01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/cn";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const A = (f: string) => `${BASE}/landing/app/${f}`;

const W = 393;
const H = 852;

/* design tokens used by the app (Figma variables) */
const FANCY = {
  backgroundImage:
    "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 100%), linear-gradient(96deg, #c93efe 0%, #694ffd 45%)",
  boxShadow: "0 0 0 1px #694ffd, 0 1px 2px rgba(34,25,76,0.5)",
};
const RING = "shadow-[0_1px_2px_rgba(23,23,23,0.05),0_0_0_1px_#ebebeb]";

type IconDef = Parameters<typeof HugeiconsIcon>[0]["icon"];
function I({ icon, size = 20, className, stroke = 1.5 }: { icon: IconDef; size?: number; className?: string; stroke?: number }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={stroke} className={className} />;
}

function StarFill({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path
        fill="#FFBF1A"
        d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.32l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z"
      />
    </svg>
  );
}

/* ── scaling shell ── */
export function AppScreen({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ scale: 0, height: H });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const scale = e.contentRect.width / W;
      // scale by width, then stretch the layout to the screen's real height,
      // so bottom bars sit on the bottom edge exactly like on a device
      setBox({ scale, height: scale ? e.contentRect.height / scale : H });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("absolute inset-0 overflow-hidden bg-[#f7f7f7]", className)}>
      <div
        dir="rtl"
        className="absolute left-0 top-0 origin-top-left select-none text-[#171717] antialiased"
        style={{ width: W, height: box.height, transform: `scale(${box.scale})`, opacity: box.scale ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}

/* ── shared chrome ── */
function StatusBar({ light, className }: { light?: boolean; className?: string }) {
  const c = light ? "#fff" : "#171717";
  return (
    <div dir="ltr" className={cn("relative z-30 flex h-[59px] shrink-0 items-center", className)}>
      <span className="w-[136px] pl-[10px] text-center text-[16px] font-semibold tracking-[-0.32px]" style={{ color: c, fontFamily: "system-ui, -apple-system, sans-serif" }}>
        9:41
      </span>
      <span className="mx-auto h-[37px] w-[125px] rounded-full bg-black" />
      <span className="flex w-[136px] items-center justify-center gap-[5px] pr-[11px]">
        <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={i * 5} y={9 - i * 3} width="3" height={3 + i * 3} rx="1" fill={c} />
          ))}
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden>
          <path d="M8 11.5l2.4-2.6a3.4 3.4 0 00-4.8 0L8 11.5zM3.6 6.9a6.2 6.2 0 018.8 0l1.5-1.6a8.4 8.4 0 00-11.8 0l1.5 1.6zM.6 3.8a10.5 10.5 0 0114.8 0L16 3.1a11.6 11.6 0 00-16 0l.6.7z" fill={c} />
        </svg>
        <svg width="26" height="12" viewBox="0 0 26 12" aria-hidden>
          <rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke={c} strokeOpacity=".4" />
          <rect x="2" y="2" width="19" height="8" rx="2" fill={c} />
          <path d="M24 4v4c.8-.3 1.3-1.1 1.3-2S24.8 4.3 24 4z" fill={c} fillOpacity=".4" />
        </svg>
      </span>
    </div>
  );
}

function HomeIndicator({ light }: { light?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-[34px]">
      <span className={cn("absolute bottom-[8px] left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-full", light ? "bg-white" : "bg-[#171717]")} />
    </div>
  );
}

function FancyButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn("flex h-[48px] items-center justify-center gap-2 rounded-full border border-white/15 px-6 text-[16px] font-semibold text-white", className)}
      style={FANCY}
    >
      {children}
    </span>
  );
}

function GlassButton({ icon, dark, size = 32 }: { icon: IconDef; dark?: boolean; size?: number }) {
  return (
    <span
      className={cn(
        "grid place-items-center rounded-full border text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.28)] backdrop-blur-[10px]",
        dark ? "border-white/[0.18] bg-black/25" : "border-white/25 bg-white/15",
      )}
      style={{ width: size, height: size }}
    >
      <I icon={icon} />
    </span>
  );
}

function Header({ title }: { title: string }) {
  return (
    <div className="flex h-[60px] shrink-0 items-center gap-3 rounded-b-[20px] bg-white/90 px-4 shadow-[0_1px_3px_rgba(23,23,23,0.1),0_1px_2px_-1px_rgba(23,23,23,0.1)]">
      <span className="grid size-[32px] place-items-center rounded-full bg-[#f2f2f2]">
        <I icon={ArrowRight02Icon} />
      </span>
      <span className="flex-1 text-center text-[16px] font-semibold">{title}</span>
      <span className="grid size-[32px] place-items-center rounded-full bg-[#f2f2f2]">
        <I icon={Cancel01Icon} />
      </span>
    </div>
  );
}

function SectionHead({ title, link }: { title: string; link?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[16px] font-semibold leading-6">{title}</span>
      {link && <span className="text-[14px] font-semibold text-[#694ffd] underline underline-offset-4">مشاهده همه</span>}
    </div>
  );
}

/* ───────────────────────── Home ───────────────────────── */
const TYPES: [string, string][][] = [
  [
    ["beauty", "سالن زیبایی"],
    ["hair", "سالن مو"],
    ["barber", "آرایشگاه مردانه"],
    ["nail", "سالن ناخن"],
    ["massage", "مرکز ماساژ"],
    ["health", "مرکز سلامت"],
    ["spa", "اسپا و سونا"],
  ],
  [
    ["skin", "مراقبت پوست"],
    ["dental", "دندانپزشکی"],
    ["laser", "مرکز لیزر"],
    ["physio", "فیزیوتراپی"],
    ["fitness", "تناسب اندام"],
    ["pet", "خدمات حیوانات"],
  ],
];

type Salon = { cover: string; name: string; rate: string; count: string; area: string; tag: string };
const SUGGESTED: Salon[] = [
  { cover: "cover-gentleman-2.webp", name: "آرایشگاه مردانه جنتلمن شعبه گوهردشت", rate: "۴.۷", count: "(۳۲۰)", area: "گوهردشت، خیابان اصلی", tag: "آرایشگاه مردانه" },
  { cover: "cover-gentleman-1.webp", name: "آرایشگاه مردانه جنتلمن شعبه فردیس", rate: "۴.۵", count: "(۳۳۰)", area: "فردیس، فلکه دوم", tag: "آرایشگاه مردانه" },
];
const FEATURED: Salon[] = [
  { cover: "cover-royal-2.webp", name: "سالن زیبایی رویال شعبه عظیمیه", rate: "۴.۹", count: "(۶۲۰)", area: "عظیمیه، میدان مهران", tag: "سالن مو" },
  { cover: "cover-royal-1.webp", name: "سالن زیبایی رویال شعبه مهرشهر", rate: "۴.۷", count: "(۶۲۰)", area: "مهرشهر، بلوار ارم", tag: "سالن مو" },
];

function SalonCard({ s }: { s: Salon }) {
  return (
    <div className={cn("relative flex w-[267px] shrink-0 flex-col gap-[10px] overflow-hidden rounded-[20px] bg-white px-1 pb-4 pt-1", RING)}>
      <img src={A(s.cover)} alt="" className="aspect-[259/145] w-full rounded-[16px] object-cover" />
      <div className="flex flex-col gap-1 px-2">
        <p className="line-clamp-2 min-h-[40px] text-[14px] font-medium leading-5">{s.name}</p>
        <div className="flex items-center gap-1 text-[12px] leading-4">
          <StarFill />
          <span className="font-bold">{s.rate}</span>
          <span className="font-medium text-[#5c5c5c]">{s.count}</span>
        </div>
        <p className="text-[14px] leading-5 text-[#a3a3a3]">{s.area}</p>
      </div>
      <span className="absolute right-[10px] top-[10px] rounded-full bg-white/80 px-[10px] py-[2px] text-[12px] font-medium leading-4 backdrop-blur-[8px]">{s.tag}</span>
      <span className="absolute left-[10px] top-[10px]">
        <GlassButton icon={FavouriteIcon} />
      </span>
    </div>
  );
}

function BottomNav() {
  const items: [IconDef, string, boolean?][] = [
    [Home05Icon, "خانه", true],
    [Search01Icon, "جستجو"],
    [Calendar03Icon, "رزروها"],
    [UserIcon, "پروفایل"],
  ];
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[102px] bg-gradient-to-t from-[#f7f7f7] via-[#f7f7f7]/80 to-transparent" />
      <div className="absolute bottom-[42px] left-1/2 z-30 flex w-[328px] -translate-x-1/2 gap-1 rounded-full bg-white p-[6px] shadow-[0_1px_3px_rgba(23,23,23,0.1),0_1px_2px_-1px_rgba(23,23,23,0.1),0_0_0_1px_#ebebeb]">
        {items.map(([icon, label, on]) => (
          <span
            key={label}
            className={cn("flex flex-1 flex-col items-center gap-1 rounded-full p-1 text-[12px] font-medium leading-4", on && "border border-white/15 text-white")}
            style={on ? FANCY : undefined}
          >
            <I icon={icon} />
            {label}
          </span>
        ))}
      </div>
    </>
  );
}

export function HomeScreen() {
  return (
    <div className="relative flex h-full flex-col">
      <StatusBar className="bg-white" />
      <div className="relative z-10 flex h-[60px] shrink-0 items-center gap-[10px] rounded-b-[20px] bg-white/90 px-4 shadow-[0_1px_3px_rgba(23,23,23,0.1),0_1px_2px_-1px_rgba(23,23,23,0.1)]">
        <img src={A("user-sara.webp")} alt="" className="size-[40px] rounded-full bg-[#c7ceff] object-cover" />
        <div className="flex-1 text-right">
          <p className="text-[14px] leading-5">صبح بخیر، سارا ✨</p>
          <p className="mt-1 text-[12px] leading-4">امروز به چه خدمات زیبایی نیاز داری؟</p>
        </div>
        {[Search01Icon, Notification01Icon].map((ic, i) => (
          <span key={i} className="grid size-[40px] place-items-center rounded-full border border-[#ebebeb] bg-white shadow-[0_1px_2px_rgba(23,23,23,0.05)]">
            <I icon={ic} />
          </span>
        ))}
      </div>

      <div className="flex flex-col">
        <section className="flex flex-col gap-4 p-4">
          <SectionHead title="انواع سالن ها" />
          <div className="flex flex-col gap-3">
            {TYPES.map((row, r) => (
              <div key={r} className="flex gap-2">
                {row.map(([k, label]) => (
                  <div key={k} className="flex w-[78px] shrink-0 flex-col items-center gap-2">
                    <span className={cn("grid size-[56px] place-items-center rounded-full bg-white p-[6px]", RING)}>
                      <img src={A(`cat-${k}.svg`)} alt="" className="size-[36px]" />
                    </span>
                    <span className="text-center text-[11px] font-medium leading-3">{label}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
        <section className="flex flex-col gap-4 p-4">
          <SectionHead title="سالن های پیشنهادی" link />
          <div className="flex gap-3">
            {SUGGESTED.map((s) => (
              <SalonCard key={s.name} s={s} />
            ))}
          </div>
        </section>
        <section className="flex flex-col gap-4 p-4">
          <SectionHead title="سالن های ویژه" link />
          <div className="flex gap-3">
            {FEATURED.map((s) => (
              <SalonCard key={s.name} s={s} />
            ))}
          </div>
        </section>
      </div>
      <BottomNav />
      <HomeIndicator />
    </div>
  );
}

/* ───────────────────────── View salon ───────────────────────── */
export function SalonScreen() {
  return (
    <div className="relative flex h-full flex-col bg-white">
      <div className="relative h-[260px] shrink-0">
        <img src={A("cover-aria-tall.webp")} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#171717]/60" />
        <StatusBar light className="absolute inset-x-0 top-0" />
        <span className="absolute right-4 top-[59px]">
          <GlassButton icon={ArrowRight02Icon} dark />
        </span>
        <span className="absolute left-4 top-[59px] flex gap-2">
          <GlassButton icon={FavouriteIcon} dark />
          <GlassButton icon={Share08Icon} dark />
        </span>
        <div className="absolute inset-x-4 bottom-4 flex gap-2">
          {["cover-aria.webp", "gal-1.webp", "gal-2.webp", "gal-3.webp"].map((g, i) => (
            <span key={g} className={cn("relative size-[40px] overflow-hidden rounded-[10px] opacity-80", i === 0 ? "border-2 border-white" : "border border-white/25")}>
              <img src={A(g)} alt="" className="size-full object-cover" />
              {i > 0 && <span className="absolute inset-0 bg-black/25" />}
            </span>
          ))}
          <span className="grid size-[40px] place-items-center rounded-[10px] border border-white/25 bg-white/15 text-[14px] font-semibold text-white backdrop-blur-[10px]">+۴</span>
        </div>
      </div>

      <div className="relative flex flex-col px-4 pb-4">
        <span className="absolute -top-8 right-4 grid size-[64px] place-items-center rounded-full bg-white p-1 shadow-[0_1px_3px_rgba(23,23,23,0.1),0_1px_2px_-1px_rgba(23,23,23,0.1)]">
          <img src={A("logo-aria.webp")} alt="" className="size-[56px] rounded-full object-cover" />
        </span>
        <p className="mt-[42px] text-[20px] font-semibold leading-7">سالن زیبایی آریا شعبه جهانشهر</p>
        <p className="mt-1 text-[14px] font-medium leading-5 text-[#694ffd]">سالن مو</p>
        <p className="mt-4 flex items-center gap-1 text-[14px] leading-5 text-[#5c5c5c]">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
            <circle cx="12" cy="12" r="9" fill="none" stroke="#1fc16b" strokeWidth="1.8" />
            <path d="M12 7.5V12l2.5 1.5" fill="none" stroke="#1fc16b" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span className="font-semibold text-[#1fc16b]">باز</span>– تا ساعت ۲۳:۰۰
        </p>
        <div className="mt-4 grid h-[60px] grid-cols-3 divide-x divide-x-reverse divide-[#ebebeb] rounded-[16px] border border-[#ebebeb]">
          {[
            ["۴.۸", "امتیاز", true],
            ["۴۵۰", "نظر"],
            ["۳,۲۰۰", "نوبت انجام‌شده"],
          ].map(([v, l, star]) => (
            <div key={l as string} className="flex flex-col items-center justify-center gap-0.5">
              <span className="flex items-center gap-1 text-[16px] font-bold leading-6">
                {star && <StarFill />}
                {v}
              </span>
              <span className="text-[12px] leading-4 text-[#a3a3a3]">{l}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex h-[44px] items-center gap-2 rounded-[12px] border border-[#ebebeb] bg-[#f7f7f7] px-3 text-[14px] leading-5">
          <I icon={Location01Icon} />
          کمتر از ۲٫۱ کیلومتر • گوهردشت، فاز ۲
        </div>
        <p className="mt-6 text-[16px] font-semibold leading-6">درباره ما</p>
        <p className="mt-4 text-[14px] leading-6 text-[#5c5c5c]">
          شعبه تخصصی خدمات مو با ارائه کوتاهی، رنگ، استایل و مراقبت‌های حرفه‌ای مو. دارای فضای آرام و مناسب برای خدمات زیبایی بانوان.
        </p>
      </div>
      <div className="flex h-[48px] shrink-0 gap-1 border-b border-[#ebebeb] px-2 text-[14px] leading-5">
        {["درباره ما", "خدمات", "متخصصین", "نظرات", "نمونه کار"].map((t, i) => (
          <span key={t} className={cn("relative grid place-items-center whitespace-nowrap px-3", i === 0 ? "font-semibold" : "text-[#5c5c5c]")}>
            {t}
            {i === 0 && <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#694ffd]" />}
          </span>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 flex h-[106px] items-start justify-between border-t border-[#ebebeb] bg-white px-4 pt-3">
        <span className="pt-3 text-[14px] leading-5 text-[#5c5c5c]">۱۷۰ سرویس قابل رزرو</span>
        <FancyButton className="w-[121px]">رزرو نوبت</FancyButton>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ───────────────────────── Select date & time ───────────────────────── */
const DAYS = [
  ["یکشنبه", "۱۵"],
  ["دوشنبه", "۱۶"],
  ["سه‌شنبه", "۱۷"],
  ["چهارشنبه", "۱۸"],
  ["پنجشنبه", "۱۹"],
  ["جمعه", "۲۰"],
];
const TIMES = ["۱۰:۰۰", "۱۰:۱۵", "۱۰:۳۰", "۱۰:۴۵", "۱۱:۰۰", "۱۱:۱۵", "۱۱:۳۰", "۱۱:۴۵", "۱۲:۰۰"];

export function TimeScreen() {
  return (
    <div className="relative flex h-full flex-col">
      <StatusBar className="bg-white" />
      <Header title="انتخاب روز و ساعت" />
      <div className="flex flex-col gap-4 px-4 pt-4">
        <p className="text-[16px] font-semibold leading-6">انتخاب روز</p>
        <div className="flex gap-2">
          {DAYS.map(([d, n], i) => (
            <span
              key={d}
              className={cn(
                "flex h-[102px] w-[66px] shrink-0 flex-col items-center justify-center gap-1 rounded-[16px] text-center",
                i === 0 ? "border border-white/15 text-white" : cn("bg-white", RING),
              )}
              style={i === 0 ? FANCY : undefined}
            >
              <span className={cn("text-[12px] leading-4", i ? "text-[#5c5c5c]" : "")}>{d}</span>
              <span className="text-[22px] font-bold leading-8">{n}</span>
              <span className={cn("text-[12px] leading-4", i ? "text-[#5c5c5c]" : "")}>شهریور</span>
            </span>
          ))}
        </div>
        <p className="mt-2 text-[16px] font-semibold leading-6">انتخاب ساعت</p>
        <div className="flex flex-col gap-[10px]">
          {TIMES.map((t, i) => (
            <span
              key={t}
              className={cn(
                "grid h-[44px] place-items-center rounded-[14px] text-[14px] font-semibold",
                i === 2 ? "border border-white/15 text-white" : cn("bg-white", RING),
              )}
              style={i === 2 ? FANCY : undefined}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-20 flex h-[106px] items-start justify-between border-t border-[#ebebeb] bg-white/95 px-4 pt-3 backdrop-blur">
        <span className="flex flex-col gap-1 pt-1">
          <span className="text-[16px] font-bold leading-6">۴۵۰,۰۰۰ تومان</span>
          <span className="text-[12px] leading-4 text-[#a3a3a3]">۱ خدمت • ۷۵ دقیقه</span>
        </span>
        <FancyButton className="w-[121px]">
          ادامه <I icon={ArrowLeft02Icon} />
        </FancyButton>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ───────────────────────── Appointment confirmed ───────────────────────── */
export function AppointmentScreen() {
  return (
    <div className="relative flex h-full flex-col">
      <div className="relative h-[260px] shrink-0">
        <img src={A("cover-aria-tall.webp")} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/60" />
        <StatusBar light className="absolute inset-x-0 top-0" />
        <span className="absolute left-4 top-[59px]">
          <GlassButton icon={ArrowLeft02Icon} dark />
        </span>
        <p className="absolute bottom-5 right-4 text-[20px] font-semibold leading-7 text-white">سالن زیبایی آریا شعبه جهانشهر</p>
      </div>
      <div className="flex flex-col px-4 pt-4">
        <span className="flex w-fit items-center gap-1.5 rounded-full bg-[#e0e3ff] px-2.5 py-0.5 text-[12px] font-medium leading-5 text-[#3a2a9e]">
          <span className="size-1.5 rounded-full bg-[#3a2a9e]" />
          رزرو شده
        </span>
        <p className="mt-2 text-[18px] font-semibold leading-7">شنبه، ۱۸ مهر ۱۴۰۵، ساعت ۱۱:۰۰</p>
        <p className="mt-2 text-[14px] leading-5 text-[#a3a3a3]">۱۰۵ دقیقه</p>
        <div className={cn("mt-6 flex flex-col gap-1 rounded-[20px] bg-white p-3", RING)}>
          {[
            [Location01Icon, "مسیریابی"],
            [Call02Icon, "تماس با سالن"],
            [Store01Icon, "مشاهده  سالن"],
          ].map(([ic, l]) => (
            <span key={l as string} className="flex h-[56px] items-center gap-4 px-1">
              <span className="grid size-[40px] place-items-center rounded-full bg-[#eef0ff] text-[#694ffd]">
                <I icon={ic as IconDef} />
              </span>
              <span className="flex-1 text-[14px] leading-5">{l as string}</span>
              <I icon={ArrowLeft01Icon} className="text-[#5c5c5c]" />
            </span>
          ))}
        </div>
        <p className="mt-6 flex items-center gap-2 text-[16px] font-semibold leading-6">
          خدمات و متخصصان
          <span className={cn("grid size-[22px] place-items-center rounded-full bg-white text-[12px]", RING)}>۲</span>
        </p>
        <div className={cn("mt-4 rounded-[20px] bg-white p-5", RING)}>
          <p className="text-[16px] leading-6">کوتاهی مو بلند</p>
          <p className="mt-1 text-[12px] leading-4 text-[#a3a3a3]">۷۵ دقیقه</p>
          <p className="mt-4 rounded-full bg-[#f7f7f7] px-3 py-1.5 text-[13px] font-semibold">۴۵۰,۰۰۰ تومان</p>
          <p className="mt-2 flex items-center gap-2 rounded-full bg-[#eef0ff] px-3 py-1 text-[13px] font-medium text-[#694ffd]">
            <img src={A("staff-sara.webp")} alt="" className="size-[22px] rounded-full object-cover" />
            مهسا کریمی
          </p>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* ───────────────────────── Booking review (used in the CTA) ───────────────────────── */
export function ReviewScreen() {
  return (
    <div className="relative flex h-full flex-col">
      <StatusBar className="bg-white" />
      <Header title="بررسی رزرو" />
      <div className="flex flex-col gap-3 px-4 pt-4">
        <div className={cn("flex items-center gap-3 rounded-[20px] bg-white p-3", RING)}>
          <img src={A("cover-aria.webp")} alt="" className="h-[62px] w-[84px] rounded-[10px] object-cover" />
          <div className="flex-1">
            <p className="text-[14px] font-medium leading-5">سالن زیبایی آریا شعبه جهانشهر</p>
            <p className="mt-1 flex items-center gap-1 text-[12px] leading-4">
              <StarFill size={14} />
              <b>۴.۶</b>
              <span className="text-[#5c5c5c]">(۴۴۰)</span>
            </p>
            <p className="mt-1 text-[13px] leading-5 text-[#a3a3a3]">جهانشهر، بلوار جمهوری</p>
          </div>
        </div>
        <div className={cn("rounded-[20px] bg-white p-2", RING)}>
          <div className="flex h-[52px] items-center rounded-[14px] bg-[#eef0ff] px-3 text-[13px]">
            <span className="flex flex-1 items-center gap-2 border-l border-[#d6dbff]">
              <I icon={Calendar03Icon} size={18} className="text-[#694ffd]" />
              یکشنبه ۱۵ شهریور
            </span>
            <span className="flex flex-1 items-center justify-center gap-2">
              <I icon={Clock01Icon} size={18} className="text-[#694ffd]" />
              ۱۰:۳۰ – ۱۲:۱۵
            </span>
          </div>
        </div>
        <p className="mt-3 flex items-center gap-2 text-[16px] font-semibold leading-6">
          خدمات و متخصصان
          <span className={cn("grid size-[22px] place-items-center rounded-full bg-white text-[12px]", RING)}>۲</span>
        </p>
        <div className={cn("flex flex-col rounded-[20px] bg-white px-5", RING)}>
          {[
            ["کوتاهی مو بلند", "۷۵ دقیقه", "۴۵۰,۰۰۰ تومان"],
            ["کوتاهی کودک", "۳۰ دقیقه", "۱۸۰,۰۰۰ تومان"],
          ].map(([n, d, p], i) => (
            <div key={n} className={cn("py-5", i && "border-t border-[#ebebeb]")}>
              <p className="text-[16px] leading-6">{n}</p>
              <p className="mt-1 text-[12px] leading-4 text-[#a3a3a3]">{d}</p>
              <p className="mt-4 rounded-full bg-[#f7f7f7] px-3 py-1.5 text-[13px] font-semibold">{p}</p>
              <p className="mt-2 flex items-center gap-2 rounded-full bg-[#eef0ff] px-3 py-1 text-[13px] font-medium text-[#694ffd]">
                <img src={A("staff-sara.webp")} alt="" className="size-[22px] rounded-full object-cover" />
                مهسا کریمی
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-[#ebebeb] bg-white px-4 pb-[46px] pt-3">
        <FancyButton>ادامه به پرداخت</FancyButton>
      </div>
      <HomeIndicator />
    </div>
  );
}

export const SCREENS = {
  home: HomeScreen,
  salon: SalonScreen,
  time: TimeScreen,
  appointment: AppointmentScreen,
  review: ReviewScreen,
};
export type ScreenName = keyof typeof SCREENS;
