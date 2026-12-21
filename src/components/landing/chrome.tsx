"use client";

/* Pieces shared by the landing page and the info / legal pages */
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { Moon, Sun } from "@/components/icons";
import { InoMark } from "@/components/ui/kit";
import { cn } from "@/lib/cn";
import { useMounted } from "@/lib/hooks";

export function Logo({ home = true }: { home?: boolean }) {
  const inner = (
    <>
      <InoMark size={34} />
      <span className="text-xl font-black tracking-tight text-ink">اینو</span>
    </>
  );
  return home ? (
    <a href="#top" className="flex items-center gap-2" aria-label="اینو">
      {inner}
    </a>
  ) : (
    <Link href="/" className="flex items-center gap-2" aria-label="اینو، صفحه اصلی">
      {inner}
    </Link>
  );
}

/* ── Light / dark switch ── */
export function ThemeSwitch({ className }: { className?: string }) {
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
