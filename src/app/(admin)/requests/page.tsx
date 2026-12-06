"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock3, FileText, MapPin, MessageSquareWarning, Phone, ShieldCheck, Store, UserRound, XCircle } from "@/components/icons";
import { useMemo, useState } from "react";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, Row } from "@/components/ui/card";
import { Field, Select, Textarea } from "@/components/ui/input";
import { PageHeader, SearchBox } from "@/components/ui/kit";
import { Avatar, Empty, SalonLogo } from "@/components/ui/misc";
import { Modal, useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { REQUESTS, typeById, type RequestStatus, type SalonRequest } from "@/lib/data";
import { ago, date, fa, phone } from "@/lib/format";
import { useList } from "@/lib/hooks";
import { REQUEST_KIND, REQUEST_STATUS, ROLE } from "@/lib/status";
import { cn } from "@/lib/cn";

type Tab = "in_review" | "needs_changes" | "done" | "all";
const REJECT_REASONS = ["مدارک ناقص یا نامعتبر است", "اطلاعات سالن با واقعیت مطابقت ندارد", "سالن تکراری است", "نوع سالن در این شهر پشتیبانی نمی‌شود", "سایر"];

export default function RequestsPage() {
  const toast = useToast();
  const { rows, patch } = useList<SalonRequest>(REQUESTS);
  const [tab, setTab] = useState<Tab>("in_review");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string | null>(REQUESTS.find((r) => r.status === "in_review")?.id ?? null);
  const [dialog, setDialog] = useState<null | "approve" | "changes" | "reject">(null);
  const [note, setNote] = useState("");
  const [reason, setReason] = useState(REJECT_REASONS[0]);

  const filtered = useMemo(
    () =>
      rows
        .filter((r) =>
          tab === "all" ? true : tab === "done" ? ["approved", "rejected", "cancelled"].includes(r.status) : r.status === tab,
        )
        .filter((r) => !q || r.salonName.includes(q) || r.applicant.includes(q) || r.city.includes(q) || r.id.includes(q.toUpperCase())),
    [rows, tab, q],
  );
  const current = rows.find((r) => r.id === sel) ?? null;
  const count = (s: RequestStatus[]) => rows.filter((r) => s.includes(r.status)).length;

  const act = (status: RequestStatus, msg: string, text = note) => {
    if (!current) return;
    patch(current.id, { status, note: text || current.note });
    toast({ title: msg, desc: `${current.salonName} · ${current.id}`, tone: status === "approved" ? "success" : status === "rejected" ? "error" : "info" });
    setDialog(null);
    setNote("");
    const next = filtered.find((r) => r.id !== current.id && r.status === "in_review");
    setSel(next?.id ?? current.id);
  };

  return (
    <div>
      <PageHeader title="درخواست‌ها" desc="بررسی درخواست‌های ایجاد سالن، افزودن شعبه، ویرایش اطلاعات و عضویت در سالن">
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge tone="info">{fa(count(["in_review"]))} در انتظار بررسی</Badge>
          <Badge tone="caution">{fa(count(["needs_changes"]))} منتظر اصلاح متقاضی</Badge>
          <Badge tone="neutral">میانگین زمان بررسی: {fa(5)} ساعت</Badge>
        </div>
      </PageHeader>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Segmented
          value={tab}
          onChange={setTab}
          options={[
            { value: "in_review", label: "در حال بررسی", count: count(["in_review"]) },
            { value: "needs_changes", label: "نیاز به اصلاح", count: count(["needs_changes"]) },
            { value: "done", label: "بررسی‌شده", count: count(["approved", "rejected", "cancelled"]) },
            { value: "all", label: "همه" },
          ]}
        />
        <SearchBox value={q} onChange={setQ} placeholder="نام سالن، متقاضی، شهر یا کد…" className="w-full sm:mr-auto sm:w-72" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[380px_1fr]">
        {/* list */}
        <Card className="max-h-[calc(100dvh-260px)] overflow-y-auto p-2 lg:sticky lg:top-24">
          {filtered.length === 0 &&
            (q ? (
              <Empty compact variant="search" title="نتیجه‌ای پیدا نشد" desc="درخواستی با این عبارت در این صف نیست." action={<Button size="sm" onClick={() => setQ("")}>پاک کردن جست‌وجو</Button>} />
            ) : (
              <Empty compact variant="done" title="صف خالی است" desc="درخواستی در این وضعیت باقی نمانده. کارِ این صف تمام شده است." action={tab !== "all" ? <Button size="sm" onClick={() => setTab("all" as Tab)}>نمایش همه درخواست‌ها</Button> : undefined} />
            ))}
          <AnimatePresence initial={false}>
            {filtered.map((r) => (
              <motion.button
                layout
                key={r.id}
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, height: 0 }}
                onClick={() => setSel(r.id)}
                className={cn("relative flex w-full items-start gap-3 rounded-xl p-3 text-right transition-colors", sel === r.id ? "bg-primary-50" : "hover:bg-surface-2")}
              >
                {sel === r.id && <motion.span layoutId="req-sel" className="absolute inset-y-3 right-0 w-1 rounded-full bg-primary-500" />}
                <SalonLogo name={r.salonName} hue={r.hue} size={42} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-bold">{r.salonName}</p>
                    <span className="shrink-0 text-[11px] text-ink-3">{ago(r.submittedAt)}</span>
                  </div>
                  <p className="truncate text-xs text-ink-3">
                    {REQUEST_KIND[r.kind]} · {typeById(r.typeId).name} · {r.city}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <StatusBadge meta={REQUEST_STATUS} value={r.status} />
                    {r.docs.some((d) => !d.ok) && <span className="text-[11px] font-semibold text-warning">مدرک ناقص</span>}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </Card>

        {/* detail */}
        <AnimatePresence mode="wait">
          {current ? (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(6px)" }}
              transition={{ duration: 0.35 }}
              className="space-y-4"
            >
              <Card className="overflow-hidden">
                <div className="brand-gradient relative h-24">
                  <div className="grain absolute inset-0 opacity-10" />
                </div>
                <div className="px-6 pb-5">
                  <div className="relative -mt-10 flex items-end justify-between gap-3">
                    <div className="rounded-2xl bg-surface p-1 shadow-ring">
                      <SalonLogo name={current.salonName} hue={current.hue} size={72} />
                    </div>
                    <StatusBadge meta={REQUEST_STATUS} value={current.status} />
                  </div>
                  <h2 className="mt-3 text-xl font-black">{current.salonName}</h2>
                  <p className="mt-0.5 text-sm text-ink-3">
                    {REQUEST_KIND[current.kind]} · ثبت در {date(current.submittedAt)} · <span dir="ltr">{current.id}</span>
                  </p>
                </div>
                {current.note && (
                  <div className="mx-6 mb-5 flex gap-2 rounded-xl bg-caution-soft p-3 text-sm text-caution-ink ring-1 ring-inset ring-caution/25">
                    <MessageSquareWarning className="size-4 shrink-0" /> {current.note}
                  </div>
                )}
              </Card>

              <div className="grid gap-4 xl:grid-cols-2">
                <Card className="p-5">
                  <p className="mb-2 flex items-center gap-2 font-bold">
                    <Store className="size-4 text-primary-500" /> اطلاعات سالن
                  </p>
                  <div className="divide-y divide-line">
                    <Row label="نوع سالن" value={typeById(current.typeId).name} />
                    <Row label="شهر و محله" value={`${current.city}، ${current.district}`} />
                    <Row label="ساعات کاری" value={current.hours} />
                    <Row label="نقش متقاضی" value={ROLE[current.role]} />
                  </div>
                  <div className="dot-grid relative mt-4 grid h-36 place-items-center overflow-hidden rounded-xl bg-surface-2 ring-1 ring-inset ring-line">
                    <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="grid size-10 place-items-center rounded-full bg-primary-500 text-white shadow-fancy">
                      <MapPin className="size-5" />
                    </motion.div>
                    <span className="absolute bottom-2 right-3 text-[11px] text-ink-3">موقعیت روی نقشه · {current.district}</span>
                  </div>
                </Card>

                <Card className="p-5">
                  <p className="mb-3 flex items-center gap-2 font-bold">
                    <UserRound className="size-4 text-primary-500" /> متقاضی
                  </p>
                  <div className="flex items-center gap-3 rounded-xl bg-surface-2 p-3 ring-1 ring-inset ring-line">
                    <Avatar name={current.applicant} hue={current.hue} size={44} />
                    <div>
                      <p className="font-bold">{current.applicant}</p>
                      <p className="flex items-center gap-1 text-xs text-ink-3">
                        <Phone className="size-3" /> {phone(current.phone)}
                      </p>
                    </div>
                  </div>
                  <p className="mb-2 mt-5 flex items-center gap-2 font-bold">
                    <FileText className="size-4 text-primary-500" /> مدارک
                  </p>
                  <ul className="space-y-2">
                    {current.docs.map((d) => (
                      <li key={d.name} className="flex items-center justify-between rounded-xl px-3 py-2.5 ring-1 ring-inset ring-line">
                        <span className="flex items-center gap-2 text-sm">
                          {d.ok ? <ShieldCheck className="size-4 text-success" /> : <XCircle className="size-4 text-error" />}
                          {d.name}
                        </span>
                        <Badge tone={d.ok ? "success" : "error"}>{d.ok ? "معتبر" : "نیاز به بررسی"}</Badge>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>

              <Card className="p-5">
                <p className="mb-3 flex items-center gap-2 font-bold">
                  <Clock3 className="size-4 text-primary-500" /> سوابق درخواست
                </p>
                <ol className="relative space-y-4 border-r border-line pr-5">
                  <li className="relative">
                    <span className="absolute -right-[26px] top-1 size-3 rounded-full bg-primary-500 ring-4 ring-surface" />
                    <p className="text-sm font-semibold">درخواست ثبت شد</p>
                    <p className="text-xs text-ink-3">{date(current.submittedAt)} · توسط {current.applicant}</p>
                  </li>
                  {current.status !== "in_review" && (
                    <li className="relative">
                      <span className="absolute -right-[26px] top-1 size-3 rounded-full bg-success ring-4 ring-surface" />
                      <p className="text-sm font-semibold">وضعیت به «{REQUEST_STATUS[current.status].label}» تغییر کرد</p>
                      <p className="text-xs text-ink-3">توسط تیم بررسی سالن‌ها</p>
                    </li>
                  )}
                </ol>
              </Card>

              {(current.status === "in_review" || current.status === "needs_changes") && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="sticky bottom-4 z-10 flex flex-wrap items-center gap-2 rounded-2xl bg-glass p-3 shadow-lg ring-1 ring-line backdrop-blur-xl"
                >
                  <p className="ml-auto px-2 text-sm text-ink-2">تصمیم شما درباره این درخواست؟</p>
                  <Button variant="secondary" onClick={() => setDialog("reject")} className="text-error">
                    <XCircle className="size-4" /> رد درخواست
                  </Button>
                  <Button variant="secondary" onClick={() => setDialog("changes")}>
                    <MessageSquareWarning className="size-4" /> درخواست اصلاح
                  </Button>
                  <Button variant="primary" onClick={() => setDialog("approve")}>
                    <CheckCircle2 className="size-4" /> تأیید و فعال‌سازی
                  </Button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <Card>
              <Empty variant="select" title="یک درخواست را انتخاب کنید" desc="از فهرست کنار، درخواستی را انتخاب کنید تا مدارک و جزئیات آن برای بررسی اینجا نمایش داده شود." />
            </Card>
          )}
        </AnimatePresence>
      </div>

      <Modal
        open={dialog === "approve"}
        onClose={() => setDialog(null)}
        tone="success"
        icon={<CheckCircle2 />}
        title="تأیید درخواست"
        desc={`با تأیید، «${current?.salonName}» در اپلیکیشن مشتری قابل مشاهده و رزرو می‌شود و به متقاضی اطلاع داده می‌شود.`}
        footer={
          <>
            <Button onClick={() => setDialog(null)}>انصراف</Button>
            <Button variant="success" onClick={() => act("approved", "درخواست تأیید شد")}>
              تأیید نهایی
            </Button>
          </>
        }
      />
      <Modal
        open={dialog === "changes"}
        onClose={() => setDialog(null)}
        tone="warning"
        icon={<MessageSquareWarning />}
        title="درخواست اصلاح"
        desc="متقاضی پیام شما را در اپ می‌بیند و می‌تواند اطلاعات را ویرایش و دوباره ارسال کند."
        footer={
          <>
            <Button onClick={() => setDialog(null)}>انصراف</Button>
            <Button variant="primary" disabled={!note.trim()} onClick={() => act("needs_changes", "درخواست اصلاح ارسال شد")}>
              ارسال برای متقاضی
            </Button>
          </>
        }
      >
        <Field label="چه چیزی باید اصلاح شود؟">
          <Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="مثلاً: تصویر جواز کسب خوانا نیست…" />
        </Field>
      </Modal>
      <Modal
        open={dialog === "reject"}
        onClose={() => setDialog(null)}
        tone="error"
        icon={<XCircle />}
        title="رد درخواست"
        desc="این اقدام قابل بازگشت نیست؛ متقاضی باید درخواست جدید ثبت کند."
        footer={
          <>
            <Button onClick={() => setDialog(null)}>انصراف</Button>
            <Button
              variant="danger"
              onClick={() => act("rejected", "درخواست رد شد", note ? `${reason} — ${note}` : reason)}
            >
              رد درخواست
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <Field label="دلیل رد">
            <Select value={reason} onChange={(e) => setReason(e.target.value)}>
              {REJECT_REASONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </Select>
          </Field>
          <Field label="توضیحات (اختیاری)">
            <Textarea value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>
        </div>
      </Modal>
    </div>
  );
}
