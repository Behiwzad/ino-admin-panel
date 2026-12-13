"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ADMIN_BASE } from "@/lib/routes";
import { buttonClass, Button } from "@/components/ui/button";
import { EmptyIllustration, type EmptyVariant } from "@/components/ui/empty";
import { InoMark } from "@/components/ui/kit";

/* Full-page status screen used by 404, error boundaries and other system pages. */
export function StatusScreen({
  code,
  variant,
  title,
  desc,
  onRetry,
  digest,
}: {
  code?: string;
  variant: EmptyVariant;
  title: string;
  desc: string;
  onRetry?: () => void;
  digest?: string;
}) {
  const router = useRouter();
  const inAdmin = (usePathname() ?? "").startsWith(ADMIN_BASE);
  const home = inAdmin ? `${ADMIN_BASE}/dashboard` : "/";
  const homeLabel = inAdmin ? "بازگشت به داشبورد" : "بازگشت به صفحه اصلی";
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden bg-surface-2 px-6 py-16">
      <div className="absolute inset-x-0 top-0 flex h-[72px] items-center justify-center border-b border-line bg-surface">
        <Link href={home} aria-label="اینو">
          <InoMark size={36} />
        </Link>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 12, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="card flex w-full max-w-md flex-col items-center px-8 py-10 text-center"
      >
        <EmptyIllustration variant={variant} className="w-[220px]" />
        {code && <span className="mt-5 rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-500">خطای {code}</span>}
        <h1 className="mt-3 text-xl font-black text-ink">{title}</h1>
        <p className="mt-2 max-w-sm text-sm leading-7 text-ink-3">{desc}</p>
        <div className="mt-7 flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
          {onRetry ? (
            <Button variant="primary" onClick={onRetry} className="sm:min-w-36">
              تلاش دوباره
            </Button>
          ) : (
            <Link href={home} className={buttonClass({ variant: "primary", className: "sm:min-w-36" })}>
              {homeLabel}
            </Link>
          )}
          {onRetry ? (
            <Link href={home} className={buttonClass({ className: "sm:min-w-36" })}>
              {homeLabel}
            </Link>
          ) : (
            <Button onClick={() => router.back()} className="sm:min-w-36">
              صفحه قبل
            </Button>
          )}
        </div>
        {digest && <p className="mt-5 font-mono text-[11px] text-ink-3" dir="ltr">ref: {digest}</p>}
      </motion.div>
    </main>
  );
}
