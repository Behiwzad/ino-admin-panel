"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronsRight,
  CornerDownLeft,
  LogOut,
  Menu,
  Moon,
  Search,
  Sun,
  UserRound,
  X,
} from "@/components/icons";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useMounted } from "@/lib/hooks";
import { cn } from "@/lib/cn";
import { ACTIVITY, BOOKINGS, CUSTOMERS, SALONS, customerById, salonLabel } from "@/lib/data";
import { ago, fa } from "@/lib/format";
import { readSessionRaw, signOut, type Session } from "@/lib/auth";
import { ALL_NAV, NAV } from "@/lib/nav";
import { InoMark } from "@/components/ui/kit";
import { Avatar, Kbd } from "@/components/ui/misc";

/* ─────────── Theme toggle ─────────── */

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      aria-label="تغییر تم"
      onClick={() => setTheme(dark ? "light" : "dark")}
      className={cn("relative grid size-10 place-items-center overflow-hidden rounded-full bg-surface text-ink-2 shadow-ring hover:text-ink", className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ y: 14, opacity: 0, rotate: -60, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, rotate: 0, filter: "blur(0px)" }}
          exit={{ y: -14, opacity: 0, rotate: 60, filter: "blur(4px)" }}
          transition={{ duration: 0.25 }}
        >
          {dark ? <Moon className="size-[18px]" /> : <Sun className="size-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/* ─────────── Sidebar ─────────── */

function SidebarContent({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const path = usePathname();
  return (
    <nav className="no-scrollbar flex-1 space-y-3 overflow-y-auto overflow-x-hidden px-3 py-3 [@media(max-height:820px)]:space-y-1 [@media(max-height:820px)]:py-2">
      {NAV.map((g) => (
        <div key={g.title}>
          <p className={cn("mb-1 px-3 text-[11px] font-semibold leading-4 text-ink-3 transition-opacity", collapsed && "lg:opacity-0")}>{g.title}</p>
          <ul className="space-y-px">
            {g.items.map((it) => {
              const active = path === it.href || path.startsWith(it.href + "/");
              const Icon = it.icon;
              return (
                <li key={it.href}>
                  <Link
                    href={it.href}
                    onClick={onNavigate}
                    title={collapsed ? it.label : undefined}
                    className={cn(
                      "group relative flex h-9 items-center gap-3 rounded-full px-3 text-[13px] font-semibold transition-colors [@media(max-height:820px)]:h-8",
                      active ? "text-primary-500" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-primary-50 ring-1 ring-inset ring-primary-200/70"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <Icon className="relative size-[18px] shrink-0" strokeWidth={active ? 2.3 : 1.9} />
                    <span className={cn("relative truncate transition-opacity", collapsed && "lg:pointer-events-none lg:opacity-0")}>{it.label}</span>
                    {!!it.badge && (
                      <span
                        className={cn(
                          "relative mr-auto grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[10px] font-bold",
                          active ? "bg-primary-500 text-white" : "bg-error text-white",
                          collapsed && "lg:absolute lg:-left-0.5 lg:top-0.5 lg:mr-0 lg:h-4 lg:min-w-4 lg:px-1",
                        )}
                      >
                        {fa(it.badge)}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

const subscribeNoop = () => () => {};
function Shortcut() {
  const mac = useSyncExternalStore(subscribeNoop, () => /Mac|iPhone|iPad/.test(navigator.platform), () => false);
  return (
    <span className="hidden h-7 shrink-0 items-center gap-1 rounded-full bg-surface-2 px-2 ring-1 ring-inset ring-line sm:flex" dir="ltr">
      <Kbd>{mac ? "⌘" : "Ctrl"}</Kbd>
      <Kbd>K</Kbd>
    </span>
  );
}

function Sidebar({ collapsed, setCollapsed }: { collapsed: boolean; setCollapsed: (v: boolean) => void }) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 84 : 272 }}
      transition={{ type: "spring", stiffness: 300, damping: 34 }}
      className="sticky top-0 z-30 hidden h-dvh shrink-0 flex-col border-l border-line bg-surface lg:flex"
    >
      {/* header row shares the topbar's 72px height and bottom border, so one line runs across the whole app */}
      <div className="flex h-[72px] shrink-0 items-center gap-3 border-b border-line px-[22px]">
        <InoMark size={38} />
        <div className={cn("min-w-0 transition-opacity", collapsed && "opacity-0")}>
          <p className="text-lg font-black leading-5 text-ink">اینو</p>
          <p className="truncate text-[11px] text-ink-3">پنل مدیریت پلتفرم</p>
        </div>
      </div>
      {/* collapse toggle sits on the seam between the sidebar and the content, right on the header line */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? "باز کردن منو" : "جمع کردن منو"}
        title={collapsed ? "باز کردن منو" : "جمع کردن منو"}
        className="absolute -left-3 top-[60px] z-10 grid size-6 place-items-center rounded-full bg-surface text-ink-3 shadow-ring transition-colors hover:text-primary-500"
      >
        <motion.span animate={{ rotate: collapsed ? 180 : 0 }} className="grid place-items-center">
          <ChevronsRight className="size-3.5" />
        </motion.span>
      </button>
      <SidebarContent collapsed={collapsed} />
    </motion.aside>
  );
}

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-[var(--overlay)] backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside
            className="fixed inset-y-0 right-0 z-50 flex w-72 flex-col bg-surface lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
              <div className="flex items-center gap-3">
                <InoMark size={38} />
                <p className="text-lg font-black">اینو</p>
              </div>
              <button onClick={onClose} className="grid size-9 place-items-center rounded-full shadow-ring">
                <X className="size-4" />
              </button>
            </div>
            <SidebarContent collapsed={false} onNavigate={onClose} />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* ─────────── Command palette (⌘K) ─────────── */

function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  const results = useMemo(() => {
    const s = q.trim();
    const pages = ALL_NAV.filter((n) => !s || n.label.includes(s) || n.desc?.includes(s)).map((n) => ({ group: "صفحات", label: n.label, sub: n.desc, href: n.href, icon: n.icon }));
    if (!s) return pages;
    const salons = SALONS.filter((x) => salonLabel(x).includes(s) || x.id.includes(s.toUpperCase()))
      .slice(0, 5)
      .map((x) => ({ group: "سالن‌ها", label: salonLabel(x), sub: `${x.city} · ${x.id}`, href: `/hq-1405/salons/${x.id}`, icon: undefined }));
    const customers = CUSTOMERS.filter((c) => c.name.includes(s) || c.phone.includes(s))
      .slice(0, 4)
      .map((c) => ({ group: "مشتریان", label: c.name, sub: c.id, href: `/hq-1405/customers?q=${encodeURIComponent(c.name)}`, icon: undefined }));
    const bookings = BOOKINGS.filter((b) => b.id.includes(s.toUpperCase()))
      .slice(0, 4)
      .map((b) => ({ group: "رزروها", label: b.id, sub: customerById(b.customerId)?.name, href: `/hq-1405/bookings?q=${b.id}`, icon: undefined }));
    return [...pages, ...salons, ...customers, ...bookings];
  }, [q]);

  const close = () => {
    onClose();
    setQ("");
    setIdx(0);
  };
  const go = (href: string) => {
    close();
    router.push(href);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[60] bg-[var(--overlay)] backdrop-blur-[3px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <div className="pointer-events-none fixed inset-x-0 top-[12vh] z-[60] flex justify-center px-4">
            <motion.div
              className="pointer-events-auto w-full max-w-xl overflow-hidden rounded-2xl bg-surface shadow-lg ring-1 ring-line"
              initial={{ opacity: 0, y: -12, scale: 0.97, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, scale: 0.98, filter: "blur(8px)" }}
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <Search className="size-5 text-ink-3" />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setIdx(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") setIdx((i) => Math.min(results.length - 1, i + 1));
                    if (e.key === "ArrowUp") setIdx((i) => Math.max(0, i - 1));
                    if (e.key === "Enter" && results[idx]) go(results[idx].href);
                  }}
                  placeholder="جست‌وجوی صفحه، سالن، مشتری یا کد رزرو…"
                  className="h-14 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-3"
                />
                <Kbd>Esc</Kbd>
              </div>
              <div className="max-h-[50vh] overflow-y-auto p-2">
                {results.length === 0 && <p className="py-10 text-center text-sm text-ink-3">نتیجه‌ای پیدا نشد</p>}
                {results.map((r, i) => (
                  <div key={r.href + i}>
                    {(i === 0 || results[i - 1].group !== r.group) && <p className="px-3 pb-1 pt-2 text-[11px] font-semibold text-ink-3">{r.group}</p>}
                    <button
                      onMouseEnter={() => setIdx(i)}
                      onClick={() => go(r.href)}
                      className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-right", i === idx ? "bg-primary-50" : "")}
                    >
                      <span className={cn("grid size-8 place-items-center rounded-lg ring-1 ring-line", i === idx ? "bg-surface text-primary-500" : "bg-surface-2 text-ink-2")}>
                        {r.icon ? <r.icon className="size-4" /> : <Search className="size-3.5" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-ink">{r.label}</span>
                        {r.sub && <span className="block truncate text-xs text-ink-3">{r.sub}</span>}
                      </span>
                      {i === idx && <CornerDownLeft className="size-4 text-primary-500" />}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ─────────── Popover ─────────── */

function Popover({ open, onClose, children, className }: { open: boolean; onClose: () => void; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => !ref.current?.parentElement?.contains(e.target as Node) && onClose();
    setTimeout(() => window.addEventListener("click", h));
    return () => window.removeEventListener("click", h);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -6, scale: 0.97, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -4, scale: 0.98, filter: "blur(6px)" }}
          transition={{ type: "spring", stiffness: 480, damping: 34 }}
          className={cn("absolute left-0 top-12 z-40 origin-top-left overflow-hidden rounded-2xl bg-surface shadow-lg ring-1 ring-line", className)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const activityColor: Record<string, string> = {
  booking: "bg-primary-500",
  salon: "bg-info",
  payout: "bg-warning",
  review: "bg-error",
  cancel: "bg-caution",
  customer: "bg-success",
};

/* ─────────── Topbar ─────────── */

function Topbar({ onMenu, onSearch, session }: { onMenu: () => void; onSearch: () => void; session: Session | null }) {
  const router = useRouter();
  const path = usePathname();
  const [notif, setNotif] = useState(false);
  const [user, setUser] = useState(false);
  const current = ALL_NAV.find((n) => path.startsWith(n.href));

  return (
    <header className="sticky top-0 z-20 flex h-[72px] items-center gap-2 border-b border-line bg-glass px-4 backdrop-blur-xl sm:gap-3 md:px-8">
      <button onClick={onMenu} className="grid size-10 shrink-0 place-items-center rounded-full bg-surface shadow-ring lg:hidden">
        <Menu className="size-5" />
      </button>
      <div className="hidden min-w-0 text-sm md:block">
        <span className="text-ink-3">اینو</span>
        <span className="mx-2 text-ink-3">/</span>
        <span className="font-semibold text-ink">{current?.label ?? "پنل"}</span>
      </div>

      <button
        onClick={onSearch}
        className="group mx-auto flex h-10 w-full min-w-0 max-w-md items-center gap-2 rounded-full bg-surface pr-4 pl-1.5 text-sm text-ink-3 shadow-ring transition-shadow hover:shadow-[0_0_0_1px_var(--primary-200),0_1px_2px_rgba(23,23,23,0.05)]"
      >
        <Search className="size-4 transition-colors group-hover:text-primary-500" />
        <span className="min-w-0 flex-1 truncate text-right">
          <span className="sm:hidden">جست‌وجو…</span>
          <span className="hidden sm:inline">جست‌وجوی صفحه، سالن، مشتری یا رزرو…</span>
        </span>
        <Shortcut />
      </button>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <ThemeToggle />
        <div className="relative">
          <button onClick={() => setNotif((v) => !v)} className="relative grid size-10 place-items-center rounded-full bg-surface text-ink-2 shadow-ring hover:text-ink">
            <Bell className="size-[18px]" />
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-error ring-2 ring-surface" />
          </button>
          <Popover open={notif} onClose={() => setNotif(false)} className="w-[340px]">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <p className="font-bold">رویدادهای زنده</p>
              <span className="flex items-center gap-1.5 text-xs text-success-ink">
                <span className="live-dot size-2 rounded-full bg-success" />
                آنلاین
              </span>
            </div>
            <ul className="max-h-96 overflow-y-auto p-2">
              {ACTIVITY.map((a, i) => (
                <li key={i} className="flex gap-3 rounded-xl px-2 py-2.5 hover:bg-surface-2">
                  <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", activityColor[a.kind])} />
                  <div className="min-w-0">
                    <p className="text-sm leading-6 text-ink">{a.text}</p>
                    <p className="text-xs text-ink-3">{ago(a.at)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Popover>
        </div>
        <div className="relative">
          <button onClick={() => setUser((v) => !v)} className="flex items-center gap-2 rounded-full bg-surface p-1 pl-3 shadow-ring">
            <Avatar name={session?.name ?? "مدیر"} hue={255} size={32} />
            <span className="hidden text-sm font-semibold md:block">{session?.name ?? "مدیر"}</span>
          </button>
          <Popover open={user} onClose={() => setUser(false)} className="w-60">
            <div className="flex items-center gap-3 border-b border-line p-4">
              <Avatar name={session?.name ?? "مدیر"} hue={255} size={40} />
              <div>
                <p className="font-bold">{session?.name}</p>
                <p className="text-xs text-ink-3" dir="ltr">
                  @{session?.username}
                </p>
              </div>
            </div>
            <div className="p-2">
              <Link href="/hq-1405/settings" onClick={() => setUser(false)} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm hover:bg-surface-2">
                <UserRound className="size-4 text-ink-2" /> حساب و تنظیمات
              </Link>
              <button
                onClick={() => {
                  signOut();
                  router.replace("/hq-1405/login");
                }}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-error hover:bg-error-soft"
              >
                <LogOut className="size-4" /> خروج از حساب
              </button>
            </div>
          </Popover>
        </div>
      </div>
    </header>
  );
}

/* ─────────── App shell + auth guard ─────────── */

function subscribeStorage(cb: () => void) {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  // undefined on the server, null when signed out, the stored JSON when signed in
  const raw = useSyncExternalStore(subscribeStorage, readSessionRaw, () => undefined);
  const session = useMemo<Session | null>(() => (raw ? (JSON.parse(raw) as Session) : null), [raw]);
  const ready = !!session;
  const storedCollapsed = useSyncExternalStore(subscribeStorage, () => localStorage.getItem("ino-sidebar") === "1", () => false);
  const [collapsedOverride, setCollapsed] = useState<boolean | null>(null);
  const collapsed = collapsedOverride ?? storedCollapsed;
  const [mobile, setMobile] = useState(false);
  const [palette, setPalette] = useState(false);

  useEffect(() => {
    if (raw === null) router.replace("/hq-1405/login");
  }, [raw, router]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      // e.code keeps the shortcut working on the Persian keyboard layout too
      if ((e.ctrlKey || e.metaKey) && (e.code === "KeyK" || e.key.toLowerCase() === "k")) {
        e.preventDefault();
        setPalette((v) => !v);
      } else if (!typing && (e.key === "/" || e.code === "Slash") && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setPalette(true);
      }
      if (e.key === "Escape") setPalette(false);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  return (
    <div className="flex min-h-dvh">
      {/* children always render (needed for prerender validation); the splash covers them until the session check passes */}
      <AnimatePresence>
        {!ready && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-canvas"
            exit={{ opacity: 0, filter: "blur(10px)", scale: 1.04 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }} transition={{ repeat: Infinity, duration: 1.4 }}>
              <InoMark size={56} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Sidebar
        collapsed={collapsed}
        setCollapsed={(v) => {
          setCollapsed(v);
          localStorage.setItem("ino-sidebar", v ? "1" : "0");
        }}
      />
      <MobileNav open={mobile} onClose={() => setMobile(false)} />
      <div className="relative flex min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setMobile(true)} onSearch={() => setPalette(true)} session={session} />
        <main className="relative mx-auto w-full max-w-[1480px] flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </div>
  );
}
