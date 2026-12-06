import { cn } from "@/lib/cn";

export type BadgeTone = "primary" | "success" | "error" | "warning" | "info" | "caution" | "neutral" | "secondary";

const tones: Record<BadgeTone, { box: string; dot: string }> = {
  primary: { box: "bg-primary-50 text-primary-500 ring-primary-200/60", dot: "bg-primary-500" },
  success: { box: "bg-success-soft text-success-ink ring-success/20", dot: "bg-success" },
  error: { box: "bg-error-soft text-error-ink ring-error/20", dot: "bg-error" },
  warning: { box: "bg-warning-soft text-warning-ink ring-warning/20", dot: "bg-warning" },
  info: { box: "bg-info-soft text-info-ink ring-info/20", dot: "bg-info" },
  caution: { box: "bg-caution-soft text-caution-ink ring-caution/25", dot: "bg-caution" },
  neutral: { box: "bg-surface-2 text-ink-2 ring-line", dot: "bg-ink-3" },
  secondary: { box: "bg-secondary-200/40 text-secondary-500 ring-secondary-500/20", dot: "bg-secondary-500" },
};

export function Badge({
  tone = "neutral",
  dot = true,
  className,
  children,
}: {
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const t = tones[tone];
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-semibold ring-1 ring-inset",
        t.box,
        className,
      )}
    >
      {dot && <span className={cn("size-1.5 rounded-full", t.dot)} />}
      {children}
    </span>
  );
}

export function StatusBadge({ meta, value }: { meta: Record<string, { label: string; tone: BadgeTone }>; value: string }) {
  const m = meta[value] ?? { label: value, tone: "neutral" as const };
  return <Badge tone={m.tone}>{m.label}</Badge>;
}
