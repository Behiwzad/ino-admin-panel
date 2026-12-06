"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownUp, ChevronLeft, ChevronRight } from "@/components/icons";
import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { fa } from "@/lib/format";
import { Empty } from "./misc";
import { Button } from "./button";

export type Column<T> = {
  key: string;
  header: React.ReactNode;
  cell: (row: T) => React.ReactNode;
  sort?: (row: T) => number | string;
  className?: string;
  hideOnMobile?: boolean;
};

export function DataTable<T>({
  rows,
  columns,
  rowKey,
  onRowClick,
  pageSize = 10,
  empty,
  dense,
  onReset,
}: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (r: T) => string;
  onRowClick?: (r: T) => void;
  pageSize?: number;
  empty?: React.ReactNode;
  dense?: boolean;
  /** shows a "clear filters" action in the default empty state */
  onReset?: () => void;
}) {
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 } | null>(null);
  const [page, setPage] = useState(0);

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sort) return rows;
    return [...rows].sort((a, b) => {
      const x = col.sort!(a);
      const y = col.sort!(b);
      return (x > y ? 1 : x < y ? -1 : 0) * sort.dir;
    });
  }, [rows, sort, columns]);

  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const p = Math.min(page, pages - 1);
  const view = sorted.slice(p * pageSize, p * pageSize + pageSize);

  if (!rows.length)
    return (
      <>
        {empty ?? (
          <Empty
            variant="search"
            title="موردی پیدا نشد"
            desc="با این فیلترها نتیجه‌ای نداریم. فیلترها را تغییر دهید یا عبارت دیگری جست‌وجو کنید."
            action={
              onReset && (
                <Button size="sm" onClick={onReset}>
                  پاک کردن فیلترها
                </Button>
              )
            }
          />
        )}
      </>
    );

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-y border-line bg-surface-2/70 text-xs text-ink-3">
              {columns.map((c) => (
                <th key={c.key} className={cn("whitespace-nowrap px-4 py-2.5 text-right font-semibold first:pr-5 last:pl-5", c.hideOnMobile && "max-lg:hidden", c.className)}>
                  {c.sort ? (
                    <button
                      className="inline-flex items-center gap-1 hover:text-ink"
                      onClick={() => setSort((s) => (s?.key === c.key ? { key: c.key, dir: s.dir === 1 ? -1 : 1 } : { key: c.key, dir: -1 }))}
                    >
                      {c.header}
                      <ArrowDownUp className={cn("size-3", sort?.key === c.key && "text-primary-500")} />
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout" initial={false}>
              {view.map((r, i) => (
                <motion.tr
                  key={rowKey(r)}
                  layout="position"
                  initial={{ opacity: 0, filter: "blur(6px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)", transition: { delay: i * 0.02 } }}
                  exit={{ opacity: 0 }}
                  onClick={() => onRowClick?.(r)}
                  className={cn(
                    "group border-b border-line last:border-0 transition-colors",
                    onRowClick && "cursor-pointer hover:bg-primary-50/50",
                  )}
                >
                  {columns.map((c) => (
                    <td key={c.key} className={cn("whitespace-nowrap px-4 first:pr-5 last:pl-5", dense ? "py-2" : "py-3", c.hideOnMobile && "max-lg:hidden", c.className)}>
                      {c.cell(r)}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <div className="flex items-center justify-between gap-3 px-5 py-3 text-xs text-ink-3">
          <span>
            نمایش {fa(p * pageSize + 1)} تا {fa(Math.min(sorted.length, (p + 1) * pageSize))} از {fa(sorted.length)}
          </span>
          <div className="flex items-center gap-1">
            <button disabled={p === 0} onClick={() => setPage(p - 1)} className="grid size-8 place-items-center rounded-full shadow-ring hover:bg-surface-2 disabled:opacity-40">
              <ChevronRight className="size-4" />
            </button>
            {Array.from({ length: pages }, (_, i) => i)
              .filter((i) => i === 0 || i === pages - 1 || Math.abs(i - p) <= 1)
              .map((i, idx, arr) => (
                <span key={i} className="flex items-center gap-1">
                  {idx > 0 && arr[idx - 1] !== i - 1 && <span className="px-1">…</span>}
                  <button
                    onClick={() => setPage(i)}
                    className={cn("grid size-8 place-items-center rounded-full font-semibold", i === p ? "bg-primary-500 text-white" : "hover:bg-surface-2")}
                  >
                    {fa(i + 1)}
                  </button>
                </span>
              ))}
            <button disabled={p === pages - 1} onClick={() => setPage(p + 1)} className="grid size-8 place-items-center rounded-full shadow-ring hover:bg-surface-2 disabled:opacity-40">
              <ChevronLeft className="size-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
