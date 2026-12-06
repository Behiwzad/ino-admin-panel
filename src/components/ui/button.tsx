"use client";

import { forwardRef } from "react";
import { Loader2 } from "@/components/icons";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "soft" | "danger" | "success" | "dark";
type Size = "xs" | "sm" | "md" | "lg" | "icon" | "icon-sm";

const variants: Record<Variant, string> = {
  primary: "btn-fancy text-white hover:brightness-110 active:brightness-95",
  secondary:
    "bg-surface text-ink shadow-ring hover:bg-surface-2 active:bg-surface-3",
  ghost: "text-ink-2 hover:bg-surface-2 hover:text-ink",
  soft: "bg-primary-50 text-primary-500 hover:bg-primary-100",
  danger: "bg-error text-white shadow-[0_1px_2px_rgba(70,8,9,0.4),0_0_0_1px_var(--error)] hover:brightness-110",
  success: "bg-success text-white shadow-[0_1px_2px_rgba(1,102,48,0.4),0_0_0_1px_var(--success)] hover:brightness-110",
  dark: "bg-ink text-surface hover:opacity-90",
};

/* 🎚️ controls: xs 32 · sm 36 · md 40 · lg 48 — button radius is full in the app */
const sizes: Record<Size, string> = {
  xs: "h-8 px-3 text-xs gap-1.5",
  sm: "h-9 px-3.5 text-sm gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2",
  icon: "size-10 justify-center",
  "icon-sm": "size-8 justify-center",
};

export function buttonClass({ variant = "secondary", size = "md", className }: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "inline-flex shrink-0 select-none items-center justify-center text-center whitespace-nowrap rounded-full font-semibold transition-all duration-200 outline-none",
    "focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
    "disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
    variants[variant],
    sizes[size],
    className,
  );
}

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", size = "md", loading, className, children, disabled, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={buttonClass({ variant, size, className })}
      {...rest}
    >
      {loading && <Loader2 className="size-4 animate-spin" />}
      {children}
    </button>
  );
});
