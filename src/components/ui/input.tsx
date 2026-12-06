"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "@/components/icons";
import { Children, Fragment, forwardRef, isValidElement, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useMounted } from "@/lib/hooks";
import { cn } from "@/lib/cn";

const base =
  "w-full rounded-lg bg-surface text-sm text-ink placeholder:text-ink-3 shadow-ring transition-all outline-none focus:shadow-[0_0_0_1px_var(--primary-500),0_0_0_4px_var(--primary-100)] disabled:opacity-60";

export const Input = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { icon?: React.ReactNode; end?: React.ReactNode; invalid?: boolean }
>(function Input({ className, icon, end, invalid, ...rest }, ref) {
  return (
    <div className="relative">
      {icon && (
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-ink-3 [&>svg]:size-[18px]">{icon}</span>
      )}
      <input
        ref={ref}
        className={cn(
          base,
          "h-10 px-3",
          icon && "pr-10",
          end && "pl-10",
          invalid && "shadow-[0_0_0_1px_var(--error),0_0_0_4px_var(--error-soft)]",
          className,
        )}
        {...rest}
      />
      {end && <span className="absolute inset-y-0 left-2 flex items-center">{end}</span>}
    </div>
  );
});

export function Textarea({ className, ...rest }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(base, "min-h-24 resize-y p-3 leading-6", className)} {...rest} />;
}

type Opt = { value: string; label: React.ReactNode; disabled?: boolean };

function textOf(n: React.ReactNode): string {
  if (n == null || typeof n === "boolean") return "";
  if (typeof n === "string" || typeof n === "number") return String(n);
  if (Array.isArray(n)) return n.map(textOf).join("");
  if (isValidElement<{ children?: React.ReactNode }>(n)) return textOf(n.props.children);
  return "";
}

function readOptions(children: React.ReactNode): Opt[] {
  const out: Opt[] = [];
  Children.forEach(children, (c) => {
    if (!isValidElement<{ value?: string | number; children?: React.ReactNode; disabled?: boolean }>(c)) return;
    if (c.type === Fragment) return void out.push(...readOptions(c.props.children));
    if (c.type === "option") out.push({ value: String(c.props.value ?? textOf(c.props.children)), label: c.props.children, disabled: c.props.disabled });
  });
  return out;
}

type MenuPos = { top: number; right: number; width: number; up: boolean; maxH: number };

/**
 * Custom dropdown with the same API as a native <select> (value / defaultValue / onChange(e) / <option> children),
 * so it drops in everywhere. The menu is portalled, animates in with a blur, and supports full keyboard control.
 */
export function Select({
  className,
  children,
  value,
  defaultValue,
  onChange,
  disabled,
  name,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  const options = readOptions(children);
  const [inner, setInner] = useState(() => String(defaultValue ?? options[0]?.value ?? ""));
  const current = value !== undefined ? String(value) : inner;
  const selected = options.find((o) => o.value === current) ?? options[0];
  const [pos, setPos] = useState<MenuPos | null>(null);
  const [active, setActive] = useState(0);
  const btn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const id = useId();
  const open = !!pos;
  const mounted = useMounted();

  const measure = () => {
    const r = btn.current?.getBoundingClientRect();
    if (!r) return null;
    const below = window.innerHeight - r.bottom - 12;
    const above = r.top - 12;
    const want = Math.min(288, options.length * 40 + 12);
    const up = below < want && above > below;
    return { top: up ? r.top - 6 : r.bottom + 6, right: Math.max(8, window.innerWidth - r.right), width: r.width, up, maxH: Math.max(140, Math.min(288, up ? above : below)) };
  };
  const show = () => {
    if (disabled) return;
    setActive(Math.max(0, options.findIndex((o) => o.value === current)));
    setPos(measure());
  };
  const close = () => setPos(null);
  const pick = (o: Opt) => {
    if (o.disabled) return;
    if (value === undefined) setInner(o.value);
    onChange?.({ target: { value: o.value, name }, currentTarget: { value: o.value, name } } as unknown as React.ChangeEvent<HTMLSelectElement>);
    close();
    btn.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const reposition = () => setPos(measure());
    const outside = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!btn.current?.contains(t) && !menu.current?.contains(t)) setPos(null);
    };
    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, true);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition, true);
      document.removeEventListener("pointerdown", outside);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (open) menu.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const step = (dir: 1 | -1, from = active) => {
    let i = from;
    for (let k = 0; k < options.length; k++) {
      i = (i + dir + options.length) % options.length;
      if (!options[i].disabled) return i;
    }
    return from;
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    if (e.key === "Escape" || e.key === "Tab") {
      if (e.key === "Escape") e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => step(1, a));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => step(-1, a));
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      setActive(e.key === "Home" ? step(1, -1) : step(-1, options.length));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (options[active]) pick(options[active]);
    }
  };

  return (
    <div className={cn("relative", className)}>
      <button
        ref={btn}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="listbox"
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        disabled={disabled}
        onClick={() => (open ? close() : show())}
        onKeyDown={onKey}
        id={rest.id}
        aria-label={rest["aria-label"]}
        className={cn(
          base,
          "flex h-10 items-center gap-2 pl-3 pr-3 text-right font-medium",
          open && "shadow-[0_0_0_1px_var(--primary-500),0_0_0_4px_var(--primary-100)]",
        )}
      >
        <span className="min-w-0 flex-1 truncate">{selected?.label}</span>
        <ChevronDown className={cn("size-4 shrink-0 text-ink-3 transition-transform duration-200", open && "rotate-180 text-primary-500")} />
      </button>
      {name && <input type="hidden" name={name} value={current} />}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {pos && (
              <motion.div
                ref={menu}
                id={id}
                role="listbox"
                initial={{ opacity: 0, y: pos.up ? 6 : -6, scale: 0.97, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: pos.up ? 4 : -4, scale: 0.98, filter: "blur(4px)" }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: "fixed",
                  right: pos.right,
                  maxWidth: "calc(100vw - 16px)",
                  top: pos.top,
                  minWidth: pos.width,
                  maxHeight: pos.maxH,
                  translate: pos.up ? "0 -100%" : undefined,
                  transformOrigin: pos.up ? "bottom" : "top",
                }}
                className="z-[200] overflow-y-auto overscroll-contain rounded-xl bg-surface p-1.5 shadow-lg ring-1 ring-line"
                dir="rtl"
              >
                {options.map((o, i) => {
                  const isSel = o.value === current;
                  return (
                    <div
                      key={o.value + i}
                      id={`${id}-${i}`}
                      data-i={i}
                      role="option"
                      aria-selected={isSel}
                      aria-disabled={o.disabled}
                      onPointerEnter={() => !o.disabled && setActive(i)}
                      onClick={() => pick(o)}
                      className={cn(
                        "flex h-9 cursor-pointer select-none items-center gap-2 whitespace-nowrap rounded-lg px-2.5 text-sm transition-colors",
                        i === active && "bg-surface-2",
                        isSel ? "font-bold text-primary-500" : "text-ink",
                        o.disabled && "cursor-not-allowed opacity-40",
                      )}
                    >
                      <span className="flex-1">{o.label}</span>
                      <Check className={cn("size-4 shrink-0", isSel ? "opacity-100" : "opacity-0")} />
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}

export function Field({
  label,
  hint,
  error,
  children,
  className,
}: {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block space-y-1.5", className)}>
      <span className="block text-sm font-semibold text-ink">{label}</span>
      {children}
      {error ? (
        <span className="block text-xs text-error">{error}</span>
      ) : hint ? (
        <span className="block text-xs text-ink-3">{hint}</span>
      ) : null}
    </label>
  );
}
