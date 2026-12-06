"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Headset, Paperclip, SendHorizontal, Store, UserRound } from "@/components/icons";
import { useMemo, useRef, useState } from "react";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { PageHeader, SearchBox } from "@/components/ui/kit";
import { Avatar, Empty } from "@/components/ui/misc";
import { useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { NOW, TICKETS, type Ticket, type TicketStatus } from "@/lib/data";
import { ago, dateTime, fa } from "@/lib/format";
import { useList } from "@/lib/hooks";
import { PRIORITY, TICKET_STATUS } from "@/lib/status";
import { cn } from "@/lib/cn";

const MACROS = ["بیعانه طی ۲۴ ساعت به کیف پول شما برمی‌گردد.", "لطفاً شماره رزرو را ارسال کنید تا بررسی کنیم.", "درخواست شما به تیم مالی ارجاع شد.", "مشکل برطرف شد؛ لطفاً دوباره امتحان کنید."];

export default function SupportPage() {
  const toast = useToast();
  const { rows, patch } = useList<Ticket>(TICKETS);
  const [tab, setTab] = useState<"open" | "pending" | "answered" | "closed" | "all">("open");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string | null>(TICKETS.find((t) => t.status === "open")?.id ?? null);
  const [msg, setMsg] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => rows.filter((t) => (tab === "all" || t.status === tab) && (!q || `${t.subject} ${t.from} ${t.id}`.includes(q))), [rows, tab, q]);
  const cur = rows.find((t) => t.id === sel);
  const cnt = (s: TicketStatus) => rows.filter((t) => t.status === s).length;

  const send = () => {
    if (!cur || !msg.trim()) return;
    patch(cur.id, { messages: [...cur.messages, { from: "admin", text: msg, at: NOW + cur.messages.length * 60000 }], status: "answered" });
    setMsg("");
    toast({ title: "پاسخ ارسال شد", tone: "success" });
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <div>
      <PageHeader title="پشتیبانی" desc="تیکت‌های مشتریان و سالن‌ها">
        <div className="mt-3 flex gap-2">
          <Badge tone="info">{fa(cnt("open"))} تیکت باز</Badge>
          <Badge tone="error">{fa(rows.filter((t) => t.priority === "urgent" && t.status !== "closed").length)} فوری</Badge>
          <Badge tone="neutral">میانگین اولین پاسخ: {fa(38)} دقیقه</Badge>
        </div>
      </PageHeader>

      <div className="grid gap-4 lg:grid-cols-[400px_1fr]">
        <Card className="flex max-h-[calc(100dvh-230px)] min-h-[560px] flex-col">
          <div className="space-y-3 border-b border-line p-3">
            <Segmented
              size="sm"
              value={tab}
              onChange={setTab}
              options={[
                { value: "open", label: "باز", count: cnt("open") },
                { value: "pending", label: "منتظر کاربر" },
                { value: "answered", label: "پاسخ‌داده" },
                { value: "closed", label: "بسته" },
                { value: "all", label: "همه" },
              ]}
            />
            <SearchBox value={q} onChange={setQ} placeholder="موضوع، کاربر یا شماره تیکت" />
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {!filtered.length &&
              (q ? (
                <Empty compact variant="search" title="تیکتی پیدا نشد" desc="با این عبارت تیکتی نداریم." action={<Button size="sm" onClick={() => setQ("")}>پاک کردن جست‌وجو</Button>} />
              ) : (
                <Empty compact variant="done" title="تیکتی در این وضعیت نیست" desc="همه‌چیز مرتب است؛ تیکتی برای پیگیری نمانده." action={tab !== "all" ? <Button size="sm" onClick={() => setTab("all")}>همه تیکت‌ها</Button> : undefined} />
              ))}
            {filtered.map((t) => (
              <button key={t.id} onClick={() => setSel(t.id)} className={cn("relative flex w-full gap-3 rounded-xl p-3 text-right transition-colors", sel === t.id ? "bg-primary-50" : "hover:bg-surface-2")}>
                {sel === t.id && <motion.span layoutId="tk-sel" className="absolute inset-y-3 right-0 w-1 rounded-full bg-primary-500" />}
                <Avatar name={t.from} hue={t.hue} size={40} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-bold">{t.subject}</p>
                    <span className="shrink-0 text-[11px] text-ink-3">{ago(t.at, NOW)}</span>
                  </div>
                  <p className="flex items-center gap-1 truncate text-xs text-ink-3">
                    {t.fromType === "salon" ? <Store className="size-3" /> : <UserRound className="size-3" />} {t.from}
                  </p>
                  <div className="mt-1.5 flex gap-1.5">
                    <StatusBadge meta={PRIORITY} value={t.priority} />
                    <Badge tone="neutral" dot={false}>
                      {t.category}
                    </Badge>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <AnimatePresence mode="wait">
          {cur ? (
            <motion.div key={cur.id} initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }}>
              <Card className="flex max-h-[calc(100dvh-230px)] min-h-[560px] flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4">
                  <div>
                    <p className="font-bold">{cur.subject}</p>
                    <p className="text-xs text-ink-3">
                      <span dir="ltr">{cur.id}</span> · {cur.from} · {dateTime(cur.at)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Select value={cur.priority} onChange={(e) => patch(cur.id, { priority: e.target.value as Ticket["priority"] })} className="w-28">
                      {Object.entries(PRIORITY).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v.label}
                        </option>
                      ))}
                    </Select>
                    <Select value={cur.status} onChange={(e) => { patch(cur.id, { status: e.target.value as TicketStatus }); toast({ title: "وضعیت تیکت تغییر کرد", tone: "info" }); }} className="w-40">
                      {Object.entries(TICKET_STATUS).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v.label}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>
                <div className="dot-grid flex-1 space-y-4 overflow-y-auto bg-surface-2/40 p-5">
                  {cur.messages.map((m, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} className={cn("flex gap-2", m.from === "admin" && "flex-row-reverse")}>
                      {m.from === "admin" ? (
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-500 text-white">
                          <Headset className="size-4" />
                        </span>
                      ) : (
                        <Avatar name={cur.from} hue={cur.hue} size={32} />
                      )}
                      <div className={cn("max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-7 shadow-xs", m.from === "admin" ? "rounded-tl-md btn-fancy text-white" : "rounded-tr-md bg-surface ring-1 ring-line")}>
                        {m.text}
                        <p className={cn("mt-1 text-[10px]", m.from === "admin" ? "text-white/70" : "text-ink-3")}>{dateTime(m.at)}</p>
                      </div>
                    </motion.div>
                  ))}
                  <div ref={endRef} />
                </div>
                <div className="border-t border-line p-3">
                  <div className="mb-2 flex gap-1.5 overflow-x-auto">
                    {MACROS.map((m) => (
                      <button key={m} onClick={() => setMsg(m)} className="shrink-0 rounded-full bg-surface-2 px-3 py-1 text-xs text-ink-2 ring-1 ring-inset ring-line hover:text-primary-500">
                        {m.slice(0, 28)}…
                      </button>
                    ))}
                  </div>
                  <div className="flex items-end gap-2">
                    <Button size="icon" variant="ghost">
                      <Paperclip className="size-4" />
                    </Button>
                    <textarea
                      value={msg}
                      onChange={(e) => setMsg(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          send();
                        }
                      }}
                      rows={1}
                      placeholder="پاسخ خود را بنویسید… (Enter برای ارسال)"
                      className="max-h-32 min-h-10 flex-1 resize-none rounded-2xl bg-surface-2 px-4 py-2.5 text-sm outline-none ring-1 ring-inset ring-line focus:ring-primary-500"
                    />
                    <Button size="icon" variant="primary" onClick={send} disabled={!msg.trim()}>
                      <SendHorizontal className="size-4 -scale-x-100" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ) : (
            <Card>
              <Empty variant="chat" title="یک تیکت را انتخاب کنید" desc="گفت‌وگو و جزئیات تیکت انتخاب‌شده اینجا نمایش داده می‌شود." />
            </Card>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
