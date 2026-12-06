"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, Flag, MessageSquareText, ShieldCheck, Star, Trash2 } from "@/components/icons";
import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { PageHeader, SearchBox, StatCard } from "@/components/ui/kit";
import { Avatar, Empty, SalonLogo, Stars } from "@/components/ui/misc";
import { Item, Stagger } from "@/components/ui/motion";
import { ConfirmModal, useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { REVIEWS, NOW, expertById, salonById, type Review, type ReviewStatus } from "@/lib/data";
import { ago, fa, pct } from "@/lib/format";
import { useList } from "@/lib/hooks";
import { REVIEW_STATUS } from "@/lib/status";

export default function ReviewsPage() {
  const toast = useToast();
  const { rows, patch, remove } = useList<Review>(REVIEWS);
  const [tab, setTab] = useState<"reported" | "all" | "hidden" | "low">("reported");
  const [q, setQ] = useState("");
  const [del, setDel] = useState<Review | null>(null);

  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        if (tab === "reported" && r.status !== "reported") return false;
        if (tab === "hidden" && r.status !== "hidden") return false;
        if (tab === "low" && r.rating > 2) return false;
        return !q || `${r.customer} ${r.text} ${salonById(r.salonId)?.name}`.includes(q);
      }),
    [rows, tab, q],
  );
  const dist = [5, 4, 3, 2, 1].map((s) => ({ s: `${fa(s)} ستاره`, n: rows.filter((r) => r.rating === s).length }));
  const avg = rows.reduce((a, r) => a + r.rating, 0) / rows.length;

  const set = (r: Review, status: ReviewStatus, msg: string) => {
    patch(r.id, { status });
    toast({ title: msg, tone: "success" });
  };

  return (
    <div>
      <PageHeader title="نظرات" desc="مدیریت نظرات مشتریان و رسیدگی به گزارش‌های سالن‌ها" />
      <div className="mb-4 grid gap-4 xl:grid-cols-3">
        <Stagger className="grid grid-cols-2 gap-4 xl:col-span-2">
          <Item>
            <StatCard label="میانگین امتیاز پلتفرم" value={avg} format={(n) => new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 }).format(n)} icon={<Star />} color="var(--caution)" />
          </Item>
          <Item>
            <StatCard label="گزارش‌های باز" value={rows.filter((r) => r.status === "reported").length} icon={<Flag />} color="var(--error)" />
          </Item>
          <Item>
            <StatCard label="نظرات این ماه" value={rows.length * 37} icon={<MessageSquareText />} delta={9.2} />
          </Item>
          <Item>
            <StatCard label="پنهان‌شده" value={rows.filter((r) => r.status === "hidden").length} icon={<EyeOff />} color="var(--ink-3)" />
          </Item>
        </Stagger>
        <Card className="flex flex-col">
          <CardHeader title="توزیع امتیازها" subtitle={`${fa(rows.length)} نظر ثبت‌شده`} />
          <div className="flex flex-1 items-center gap-5 p-5">
            <div className="flex w-28 shrink-0 flex-col items-center gap-1.5 rounded-2xl bg-caution-soft px-3 py-4 text-center ring-1 ring-inset ring-caution/20">
              <p className="text-4xl font-black leading-none text-ink">{new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 }).format(avg)}</p>
              <Stars value={avg} size={13} />
              <p className="text-[11px] text-ink-3">از ۵ امتیاز</p>
            </div>
            <ul className="min-w-0 flex-1 space-y-2.5">
              {dist.map((d, i) => {
                const share = rows.length ? (d.n / rows.length) * 100 : 0;
                const color = ["var(--success)", "#7ccf00", "var(--caution)", "var(--warning)", "var(--error)"][i];
                return (
                  <li key={d.s} className="flex items-center gap-2.5 text-xs">
                    <span className="flex w-7 shrink-0 items-center gap-0.5 font-bold text-ink">
                      {fa(5 - i)}
                      <Star className="size-3 fill-caution text-caution" />
                    </span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
                      <motion.span
                        className="block h-full rounded-full"
                        style={{ background: color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${share}%` }}
                        transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </span>
                    <span className="w-14 shrink-0 text-left text-ink-2">
                      <b className="text-ink">{fa(d.n)}</b> · {pct(share, 0)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Card>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Segmented
          value={tab}
          onChange={setTab}
          options={[
            { value: "reported", label: "گزارش‌شده", count: rows.filter((r) => r.status === "reported").length },
            { value: "low", label: "امتیاز پایین" },
            { value: "hidden", label: "پنهان" },
            { value: "all", label: "همه" },
          ]}
        />
        <SearchBox value={q} onChange={setQ} placeholder="متن، مشتری یا سالن" className="w-full sm:mr-auto sm:w-72" />
      </div>

      {filtered.length === 0 ? (
        <Card>
          {q ? (
            <Empty variant="search" title="نظری پیدا نشد" desc="با این عبارت نظری پیدا نکردیم. عبارت دیگری را امتحان کنید." action={<Button size="sm" onClick={() => setQ("")}>پاک کردن جست‌وجو</Button>} />
          ) : tab === "reported" ? (
            <Empty variant="done" title="همه گزارش‌ها بررسی شده‌اند" desc="گزارش جدیدی برای رسیدگی وجود ندارد. وقتی کاربری نظری را گزارش کند، اینجا می‌بینید." action={<Button size="sm" onClick={() => setTab("all")}>مشاهده همه نظرات</Button>} />
          ) : (
            <Empty title="نظری در این بخش نیست" desc="در این دسته فعلاً نظری ثبت نشده است." action={<Button size="sm" onClick={() => setTab("all")}>مشاهده همه نظرات</Button>} />
          )}
        </Card>
      ) : (
        <div className="grid gap-3 lg:grid-cols-2">
          <AnimatePresence>
            {filtered.slice(0, 30).map((r) => {
              const s = salonById(r.salonId)!;
              return (
                <motion.div key={r.id} layout initial={{ opacity: 0, y: 10, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}>
                  <Card className="flex h-full flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={r.customer} hue={(r.rating * 70) % 360} size={40} />
                        <div>
                          <p className="font-bold">{r.customer}</p>
                          <p className="text-xs text-ink-3">
                            {r.service} · {ago(r.at, NOW)}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Stars value={r.rating} />
                        <StatusBadge meta={REVIEW_STATUS} value={r.status} />
                      </div>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-7 text-ink">{r.text}</p>
                    {r.status === "reported" && (
                      <div className="mt-3 flex items-center gap-2 rounded-xl bg-error-soft p-3 text-xs text-error-ink ring-1 ring-inset ring-error/20">
                        <Flag className="size-3.5 shrink-0" /> گزارش توسط {r.reportedBy}: <b>{r.reportReason}</b>
                      </div>
                    )}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                      <span className="flex min-w-0 items-center gap-2 text-xs text-ink-2">
                        <SalonLogo name={s.name} hue={s.hue} size={24} />
                        <span className="truncate">
                          {s.name} · {expertById(r.expertId)?.name}
                        </span>
                      </span>
                      <div className="flex shrink-0 gap-1">
                        {r.status !== "hidden" ? (
                          <Button size="xs" variant="secondary" onClick={() => set(r, "hidden", "نظر پنهان شد")}>
                            <EyeOff className="size-3.5" /> پنهان
                          </Button>
                        ) : (
                          <Button size="xs" variant="secondary" onClick={() => set(r, "published", "نظر دوباره منتشر شد")}>
                            <Eye className="size-3.5" /> انتشار
                          </Button>
                        )}
                        {r.status === "reported" && (
                          <Button size="xs" variant="soft" onClick={() => set(r, "published", "گزارش رد شد و نظر باقی ماند")}>
                            <ShieldCheck className="size-3.5" /> رد گزارش
                          </Button>
                        )}
                        <Button size="icon-sm" variant="ghost" onClick={() => setDel(r)}>
                          <Trash2 className="size-4 text-error" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <ConfirmModal
        open={!!del}
        onClose={() => setDel(null)}
        tone="error"
        title="حذف نظر"
        desc="نظر برای همیشه حذف و از میانگین امتیاز سالن کسر می‌شود."
        confirmLabel="حذف نظر"
        onConfirm={() => {
          if (del) remove(del.id);
          toast({ title: "نظر حذف شد", tone: "error" });
        }}
      />
    </div>
  );
}
