"use client";

import { AnimatePresence, motion, useAnimationControls, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, CalendarCheck2, Eye, EyeOff, Lock, ShieldCheck, Sparkles, Star, TrendingUp, UserRound } from "@/components/icons";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InoMark } from "@/components/ui/kit";
import { Avatar, Checkbox } from "@/components/ui/misc";
import { Modal } from "@/components/ui/overlay";
import { ThemeToggle } from "@/components/shell/shell";
import { getSession, signIn } from "@/lib/auth";
import { SERIES } from "@/lib/data";
import { fa } from "@/lib/format";

const SLIDES = [
  { title: "همه سالن‌ها، یک‌جا زیر نظر شما", desc: "درخواست‌های ایجاد سالن و شعبه را بررسی کنید، تأیید کنید و کیفیت پلتفرم را بالا نگه دارید." },
  { title: "جریان مالی شفاف و لحظه‌ای", desc: "بیعانه‌ها، کارمزد اینو، کیف پول سالن‌ها و درخواست‌های برداشت را در یک نگاه ببینید." },
  { title: "تصمیم با داده، نه حدس", desc: "قیف رزرو، ساعات اوج، نگهداشت مشتری و عملکرد شهرها را تحلیل کنید." },
];

const chart = SERIES.slice(-30).map((p) => ({ v: p.bookings }));

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const shaker = useAnimationControls();
  const shake = () => shaker.start({ x: [0, -10, 10, -6, 6, 0], transition: { duration: 0.4 } });
  const [slide, setSlide] = useState(0);
  const [forgot, setForgot] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const cardX = useTransform(sx, (v) => v * -18);
  const cardY = useTransform(sy, (v) => v * -18);
  const orbX = useTransform(sx, (v) => v * 40);
  const orbY = useTransform(sy, (v) => v * 40);

  useEffect(() => {
    if (getSession()) router.replace("/hq-1405/dashboard");
  }, [router]);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 5200);
    return () => clearInterval(t);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username || !password) {
      setError("نام کاربری و رمز عبور را وارد کنید.");
      shake();
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const s = signIn(username, password, remember);
      if (!s) {
        setLoading(false);
        setError("نام کاربری یا رمز عبور اشتباه است.");
        shake();
        return;
      }
      router.replace("/hq-1405/dashboard");
    }, 900);
  };

  return (
    <div
      className="relative flex min-h-dvh items-center justify-center overflow-hidden p-3 md:p-6"
      onMouseMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      {/* ambient background */}
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <motion.div style={{ x: orbX, y: orbY }} className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-primary-500/20 blur-[120px]" />
      <motion.div style={{ x: cardX, y: cardY }} className="pointer-events-none absolute -bottom-48 -left-40 size-[30rem] rounded-full bg-secondary-500/15 blur-[120px]" />

      <ThemeToggle className="absolute left-5 top-5 z-10" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98, filter: "blur(16px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative grid w-full max-w-[1120px] overflow-hidden rounded-[28px] bg-surface p-2 shadow-[0_30px_80px_-30px_rgba(34,25,76,0.35)] ring-1 ring-line lg:min-h-[680px] lg:grid-cols-[1fr_1.08fr]"
      >
        {/* ── form side ── */}
        <div className="flex flex-col px-6 py-8 sm:px-12 lg:py-10">
          <div className="flex items-center gap-3">
            <InoMark size={40} />
            <div>
              <p className="text-lg font-black leading-5">اینو</p>
              <p className="text-xs text-ink-3">پنل مدیریت</p>
            </div>
          </div>

          <div className="my-auto py-10">
            <motion.div initial="h" animate="s" variants={{ h: {}, s: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } } }}>
              <motion.div variants={fade}>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-500 ring-1 ring-inset ring-primary-200/60">
                  <ShieldCheck className="size-3.5" />
                  ورود امن مدیران
                </span>
              </motion.div>
              <motion.h1 variants={fade} className="mt-4 text-[32px] font-black leading-tight tracking-tight">
                خوش برگشتی 👋
              </motion.h1>
              <motion.p variants={fade} className="mt-2 text-sm leading-6 text-ink-2">
                برای مدیریت سالن‌ها، رزروها و امور مالی اینو وارد حساب مدیریت شوید.
              </motion.p>

              <motion.div variants={fade}>
              <motion.form onSubmit={submit} className="mt-8 space-y-4" animate={shaker}>
                <label className="block space-y-1.5">
                  <span className="text-sm font-semibold">نام کاربری</span>
                  <Input
                    icon={<UserRound />}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="نام کاربری خود را وارد کنید"
                    autoComplete="username"
                    dir="ltr"
                    className="h-12 rounded-xl text-right placeholder:text-right"
                    invalid={!!error}
                    autoFocus
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="flex items-center justify-between text-sm font-semibold">
                    رمز عبور
                    <button type="button" onClick={() => setForgot(true)} className="text-xs font-semibold text-primary-500 hover:underline">
                      رمز را فراموش کرده‌اید؟
                    </button>
                  </span>
                  <Input
                    icon={<Lock />}
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    dir="ltr"
                    className="h-12 rounded-xl text-right placeholder:text-right"
                    invalid={!!error}
                    end={
                      <button type="button" onClick={() => setShow((v) => !v)} className="grid size-8 place-items-center rounded-full text-ink-3 hover:bg-surface-2 hover:text-ink">
                        {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    }
                  />
                </label>

                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, height: 0, filter: "blur(4px)" }}
                      animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="rounded-xl bg-error-soft px-3 py-2.5 text-sm font-medium text-error-ink ring-1 ring-inset ring-error/20"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between pt-1">
                  <Checkbox checked={remember} onChange={setRemember} label="مرا به خاطر بسپار" />
                </div>

                <Button type="submit" variant="primary" size="lg" loading={loading} className="group mt-2 w-full justify-center">
                  {loading ? "در حال ورود…" : "ورود به پنل"}
                  {!loading && <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />}
                </Button>
              </motion.form>
              </motion.div>
            </motion.div>
          </div>

          <div className="flex items-center justify-between text-xs text-ink-3">
            <span>© {fa(1405)} اینو · همه حقوق محفوظ است</span>
            <span>نسخه {fa(1)}٫{fa(0)}</span>
          </div>
        </div>

        {/* ── brand side ── */}
        <div className="brand-gradient relative hidden overflow-hidden rounded-[22px] lg:block">
          <div className="grain absolute inset-0 opacity-[0.12] mix-blend-overlay" />
          <motion.div
            className="absolute -left-24 top-10 size-96 rounded-full bg-white/20 blur-3xl"
            animate={{ scale: [1, 1.15, 1], x: [0, 30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-20 right-0 size-80 rounded-full bg-[#2b1a9c]/50 blur-3xl"
            animate={{ scale: [1.1, 0.95, 1.1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* concentric rings like the Ino ring mark */}
          <svg className="absolute -left-40 -top-40 size-[560px] opacity-20" viewBox="0 0 200 200" fill="none">
            {[30, 50, 70, 90].map((r) => (
              <circle key={r} cx="100" cy="100" r={r} stroke="white" strokeWidth="0.4" />
            ))}
          </svg>

          {/* floating cards */}
          <motion.div style={{ x: cardX, y: cardY }} className="absolute inset-0">
            <motion.div
              initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute right-10 top-16 w-[300px] rounded-2xl bg-white/90 p-4 text-[#171717] shadow-2xl ring-1 ring-white/60 backdrop-blur-xl"
              style={{ animation: "float-y 7s ease-in-out infinite" }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#5c5c5c]">رزروهای ۳۰ روز اخیر</span>
                <span className="flex items-center gap-1 rounded-full bg-[#f0fdf4] px-1.5 py-0.5 text-[11px] font-bold text-[#016630]">
                  <TrendingUp className="size-3" /> ۱۸٫۴٪
                </span>
              </div>
              <p className="mt-1 text-2xl font-black">{fa(SERIES.slice(-30).reduce((a, p) => a + p.bookings, 0))}</p>
              <div className="-mx-4 -mb-4 mt-2 h-16">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chart}>
                    <defs>
                      <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#694ffd" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#694ffd" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area dataKey="v" type="monotone" stroke="#694ffd" strokeWidth={2} fill="url(#lg)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30, filter: "blur(12px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.75, duration: 0.8 }}
              className="absolute left-10 top-52 w-[250px] rounded-2xl bg-white/90 p-3.5 text-[#171717] shadow-2xl ring-1 ring-white/60 backdrop-blur-xl"
              style={{ animation: "float-y 8s ease-in-out -2s infinite" }}
            >
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-[#eff2ff] text-[#694ffd]">
                  <CalendarCheck2 className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-bold">رزرو جدید ثبت شد</p>
                  <p className="text-[11px] text-[#a3a3a3]">سالن زیبایی آریا · رنگ ریشه</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#f7f7f7] px-3 py-2 text-xs">
                <span className="text-[#5c5c5c]">بیعانه آنلاین</span>
                <span className="font-bold text-[#00a63e]">+۱۶۵٬۰۰۰ تومان</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute right-16 top-[370px] flex items-center gap-3 rounded-full bg-white/90 py-2 pl-4 pr-2 text-[#171717] shadow-2xl ring-1 ring-white/60 backdrop-blur-xl"
              style={{ animation: "float-y 6s ease-in-out -1s infinite" }}
            >
              <div className="flex -space-x-2 space-x-reverse">
                {["سارا محمدی", "مهسا کریمی", "ترانه موسوی", "یاسمن احمدی"].map((n, i) => (
                  <Avatar key={n} name={n} hue={[300, 255, 20, 180][i]} size={30} ring />
                ))}
              </div>
              <div>
                <p className="flex items-center gap-1 text-sm font-bold">
                  ۴٫۸ <Star className="size-3.5 fill-[#fe9a00] text-[#fe9a00]" />
                </p>
                <p className="text-[11px] text-[#a3a3a3]">میانگین رضایت مشتریان</p>
              </div>
            </motion.div>
          </motion.div>

          {/* carousel copy */}
          <div className="absolute inset-x-0 bottom-0 p-10 text-white">
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold ring-1 ring-inset ring-white/25 backdrop-blur">
              <Sparkles className="size-3.5" /> پلتفرم رزرو آنلاین سالن‌های زیبایی
            </span>
            <div className="relative h-[120px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide}
                  initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(10px)" }}
                  transition={{ duration: 0.55 }}
                  className="absolute inset-0"
                >
                  <h2 className="text-[28px] font-black leading-tight">{SLIDES[slide].title}</h2>
                  <p className="mt-2 max-w-md text-sm leading-6 text-white/75">{SLIDES[slide].desc}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-4 flex gap-1.5">
              {SLIDES.map((_, i) => (
                <button key={i} onClick={() => setSlide(i)} className="h-1.5 overflow-hidden rounded-full bg-white/30 transition-all" style={{ width: i === slide ? 32 : 8 }}>
                  {i === slide && <motion.span key={slide} className="block h-full bg-white" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 5.2, ease: "linear" }} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <Modal open={forgot} onClose={() => setForgot(false)} title="بازیابی رمز عبور" icon={<Lock />} desc="فعلاً ورود مدیران با حساب ثابت انجام می‌شود. برای بازنشانی رمز با سوپر ادمین تماس بگیرید. بعد از اتصال بک‌اند، بازیابی از طریق ایمیل فعال می‌شود." footer={<Button variant="primary" onClick={() => setForgot(false)}>متوجه شدم</Button>} />
    </div>
  );
}

const fade = {
  h: { opacity: 0, y: 12, filter: "blur(8px)" },
  s: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
} as const;
