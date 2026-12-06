import { cn } from "@/lib/cn";

export function Card({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("card", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
  icon,
  className,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex min-h-[68px] items-center justify-between gap-3 border-b border-line px-5 py-3", className)}>
      <div className="flex min-w-0 items-center gap-3">
        {icon ? (
          <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-primary-50 text-primary-500 ring-1 ring-inset ring-primary-200/60 [&>svg]:size-[18px]">
            {icon}
          </span>
        ) : (
          <span className="h-7 w-1 shrink-0 rounded-full bg-gradient-to-b from-primary-500 to-secondary-500" />
        )}
        <div className="min-w-0">
          <h3 className="truncate text-[15px] font-bold leading-6 text-ink">{title}</h3>
          {subtitle && <p className="truncate text-xs leading-5 text-ink-3">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
    </div>
  );
}

export function Row({ label, value, className }: { label: React.ReactNode; value: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center justify-between gap-4 py-2.5 text-sm", className)}>
      <span className="text-ink-2">{label}</span>
      <span className="text-left font-semibold text-ink">{value}</span>
    </div>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn("h-px bg-line", className)} />;
}
