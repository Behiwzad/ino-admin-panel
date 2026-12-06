"use client";

import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useMounted } from "@/lib/hooks";
import { createPortal } from "react-dom";
import { CheckCircle2, Info, TriangleAlert, X, XCircle } from "@/components/icons";
import { cn } from "@/lib/cn";
import { Button } from "./button";

function usePortal() {
  return useMounted() ? document.body : null;
}

function useEsc(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", h);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);
}

const Backdrop = ({ onClick }: { onClick: () => void }) => (
  <motion.div
    className="fixed inset-0 z-50 bg-[var(--overlay)] backdrop-blur-[3px]"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClick}
  />
);

/* Status modal — mirrors the app's centered confirm modals (icon, title, text, 2 buttons) */
export function Modal({
  open,
  onClose,
  title,
  desc,
  icon,
  tone = "primary",
  children,
  footer,
  width = 440,
}: {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  desc?: React.ReactNode;
  icon?: React.ReactNode;
  tone?: "primary" | "error" | "success" | "warning";
  children?: React.ReactNode;
  footer?: React.ReactNode;
  width?: number;
}) {
  const portal = usePortal();
  useEsc(open, onClose);
  if (!portal) return null;
  const toneCls = {
    primary: "bg-primary-50 text-primary-500",
    error: "bg-error-soft text-error",
    success: "bg-success-soft text-success",
    warning: "bg-warning-soft text-warning",
  }[tone];
  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <Backdrop onClick={onClose} />
          <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-4">
            <motion.div
              role="dialog"
              className="pointer-events-auto w-full overflow-hidden rounded-2xl bg-surface shadow-lg ring-1 ring-line"
              style={{ maxWidth: width }}
              initial={{ opacity: 0, scale: 0.92, y: 16, filter: "blur(12px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.96, y: 8, filter: "blur(8px)" }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            >
              <div className="relative p-6">
                <button onClick={onClose} className="absolute left-4 top-4 grid size-8 place-items-center rounded-full text-ink-3 hover:bg-surface-2">
                  <X className="size-4" />
                </button>
                {icon && <div className={cn("mb-4 grid size-12 place-items-center rounded-2xl [&>svg]:size-6", toneCls)}>{icon}</div>}
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                {desc && <p className="mt-1.5 text-sm leading-6 text-ink-2">{desc}</p>}
                {children && <div className="mt-5">{children}</div>}
              </div>
              {footer && <div className="flex gap-2 border-t border-line bg-surface-2/60 px-6 py-4 [&>*]:flex-1">{footer}</div>}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    portal,
  );
}

/* Side sheet — the desktop counterpart of the app's bottom sheets */
export function Drawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  width = 520,
}: {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: number;
}) {
  const portal = usePortal();
  useEsc(open, onClose);
  if (!portal) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <Backdrop onClick={onClose} />
          <motion.aside
            className="fixed inset-y-2 left-2 z-50 flex w-[calc(100%-16px)] flex-col overflow-hidden rounded-2xl bg-surface shadow-lg ring-1 ring-line"
            style={{ maxWidth: width }}
            initial={{ x: "-104%", filter: "blur(10px)" }}
            animate={{ x: 0, filter: "blur(0px)" }}
            exit={{ x: "-104%", filter: "blur(6px)" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
          >
            <header className="flex items-start justify-between gap-3 border-b border-line px-6 py-4">
              <div className="min-w-0">
                <h3 className="truncate text-lg font-bold text-ink">{title}</h3>
                {subtitle && <div className="mt-0.5 text-xs text-ink-3">{subtitle}</div>}
              </div>
              <button onClick={onClose} className="grid size-9 shrink-0 place-items-center rounded-full text-ink-2 shadow-ring hover:bg-surface-2">
                <X className="size-4" />
              </button>
            </header>
            <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
            {footer && <footer className="flex gap-2 border-t border-line bg-surface-2/60 px-6 py-4">{footer}</footer>}
          </motion.aside>
        </>
      )}
    </AnimatePresence>,
    portal,
  );
}

export function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  desc,
  confirmLabel = "تأیید",
  tone = "primary",
  icon,
  children,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  desc?: React.ReactNode;
  confirmLabel?: string;
  tone?: "primary" | "error" | "success" | "warning";
  icon?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      desc={desc}
      tone={tone}
      icon={icon ?? (tone === "error" ? <TriangleAlert /> : tone === "success" ? <CheckCircle2 /> : <Info />)}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            انصراف
          </Button>
          <Button
            variant={tone === "error" ? "danger" : tone === "success" ? "success" : "primary"}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {children}
    </Modal>
  );
}

/* ─────────── Toasts (Figma: Alert & Toast) ─────────── */

type Toast = { id: number; title: string; desc?: string; tone: "success" | "error" | "info" };
const ToastCtx = createContext<(t: Omit<Toast, "id">) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);
  const push = useCallback((t: Omit<Toast, "id">) => {
    const id = Date.now() + Math.random();
    setItems((s) => [...s, { ...t, id }]);
    setTimeout(() => setItems((s) => s.filter((x) => x.id !== id)), 3600);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed bottom-5 left-1/2 z-[70] flex -translate-x-1/2 flex-col items-center gap-2">
        <AnimatePresence>
          {items.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 12, scale: 0.95, filter: "blur(8px)" }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="pointer-events-auto flex min-w-72 items-center gap-3 rounded-2xl bg-[#171717] px-4 py-3 text-white shadow-lg ring-1 ring-white/10 dark:bg-surface-3"
            >
              {t.tone === "success" ? (
                <CheckCircle2 className="size-5 shrink-0 text-success" />
              ) : t.tone === "error" ? (
                <XCircle className="size-5 shrink-0 text-error" />
              ) : (
                <Info className="size-5 shrink-0 text-primary-400" />
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold">{t.title}</p>
                {t.desc && <p className="text-xs text-white/60">{t.desc}</p>}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}
