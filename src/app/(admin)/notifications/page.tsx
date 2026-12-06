"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bell, CalendarClock, MessageSquare, Send, Smartphone } from "@/components/icons";
import { useState } from "react";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { InoMark, PageHeader } from "@/components/ui/kit";
import { Progress } from "@/components/ui/misc";
import { useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { DataTable } from "@/components/ui/table";
import { CAMPAIGNS, NOW, type Campaign } from "@/lib/data";
import { dateShort, dateTime, fa, pct, time, weekday } from "@/lib/format";
import { CAMPAIGN_STATUS } from "@/lib/status";

const AUDIENCES = [
  { v: "همه مشتریان", n: 29960 },
  { v: "مشتریان غیرفعال ۳۰ روز", n: 18420 },
  { v: "مشتریان جدید (بدون رزرو)", n: 4210 },
  { v: "مالکان سالن", n: 612 },
  { v: "همه متخصصان", n: 1840 },
  { v: "کاربران تبریز", n: 6400 },
];
const CH = { push: "پوش", sms: "پیامک", inapp: "درون‌برنامه" };

export default function NotificationsPage() {
  const toast = useToast();
  const [rows, setRows] = useState(CAMPAIGNS);
  const [title, setTitle] = useState("نوبت بعدیت رو رزرو کن ✨");
  const [body, setBody] = useState("سالن محبوبت این هفته وقت خالی داره. همین الان رزرو کن.");
  const [aud, setAud] = useState(AUDIENCES[0].v);
  const [ch, setCh] = useState<Campaign["channel"]>("push");
  const [when, setWhen] = useState<"now" | "later">("now");

  const reach = AUDIENCES.find((a) => a.v === aud)!.n;
  const submit = () => {
    setRows((r) => [{ id: `N-${82 + r.length}`, title, body, audience: aud, channel: ch, sentAt: when === "now" ? NOW : NOW + 86400000, reach: when === "now" ? reach : 0, opened: 0, status: when === "now" ? "sent" : "scheduled" }, ...r]);
    toast({ title: when === "now" ? "اعلان ارسال شد" : "اعلان زمان‌بندی شد", desc: `${fa(reach)} گیرنده`, tone: "success" });
  };

  return (
    <div>
      <PageHeader title="اعلان‌ها" desc="ارسال پوش، پیامک و اعلان درون‌برنامه برای مشتریان و سالن‌ها" />
      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader icon={<Bell />} title="اعلان جدید" />
          <div className="grid gap-4 p-5 md:grid-cols-2">
            <Field label="کانال" className="md:col-span-2">
              <Segmented
                value={ch}
                onChange={setCh}
                options={[
                  { value: "push", label: "پوش نوتیفیکیشن" },
                  { value: "sms", label: "پیامک" },
                  { value: "inapp", label: "درون‌برنامه" },
                ]}
              />
            </Field>
            <Field label="مخاطبان" hint={`حدود ${fa(reach)} گیرنده`}>
              <Select value={aud} onChange={(e) => setAud(e.target.value)}>
                {AUDIENCES.map((a) => (
                  <option key={a.v}>{a.v}</option>
                ))}
              </Select>
            </Field>
            <Field label="لینک مقصد در اپ">
              <Select>
                <option>صفحه خانه</option>
                <option>جست‌وجوی سالن‌ها</option>
                <option>رزروهای من</option>
                <option>کیف پول</option>
              </Select>
            </Field>
            {ch !== "sms" && (
              <Field label="عنوان" className="md:col-span-2" hint={`${fa(title.length)} / ۶۵ کاراکتر`}>
                <Input value={title} onChange={(e) => setTitle(e.target.value.slice(0, 65))} />
              </Field>
            )}
            <Field label="متن پیام" className="md:col-span-2" hint={ch === "sms" ? `${fa(Math.ceil(body.length / 70))} پیامک` : undefined}>
              <Textarea value={body} onChange={(e) => setBody(e.target.value)} />
            </Field>
            <Field label="زمان ارسال">
              <Segmented value={when} onChange={setWhen} options={[{ value: "now", label: "همین الان" }, { value: "later", label: "زمان‌بندی" }]} />
            </Field>
            <AnimatePresence>
              {when === "later" && (
                <motion.div initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }}>
                  <Field label="تاریخ و ساعت">
                    <Input type="datetime-local" dir="ltr" />
                  </Field>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="flex justify-end gap-2 border-t border-line p-4">
            <Button onClick={() => toast({ title: "پیش‌نویس ذخیره شد", tone: "info" })}>ذخیره پیش‌نویس</Button>
            <Button variant="primary" onClick={submit} disabled={!body.trim()}>
              {when === "now" ? <Send className="size-4" /> : <CalendarClock className="size-4" />}
              {when === "now" ? "ارسال" : "زمان‌بندی"}
            </Button>
          </div>
        </Card>

        {/* live phone preview */}
        <div className="relative mx-auto w-[300px]">
          <div className="relative h-[600px] overflow-hidden rounded-[48px] bg-[#0b0b10] p-3 shadow-2xl ring-1 ring-black/20">
            <div className="relative h-full overflow-hidden rounded-[38px] bg-gradient-to-b from-[#c7ceff] via-[#a89aff] to-[#694ffd]">
              <div className="absolute inset-x-0 top-2 mx-auto h-7 w-28 rounded-full bg-black" />
              <p className="mt-16 text-center text-6xl font-light text-white/95">{time(NOW)}</p>
              <p className="text-center text-sm text-white/80">{weekday(NOW)} {dateShort(NOW)}</p>
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={ch + title + body}
                  initial={{ opacity: 0, y: -20, scale: 0.95, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 26 }}
                  className="mx-3 mt-8 rounded-3xl bg-white/80 p-3 text-[#171717] shadow-lg backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2 text-[11px] text-[#5c5c5c]">
                    {ch === "sms" ? <MessageSquare className="size-4 text-[#00c951]" /> : <InoMark size={20} />}
                    <span className="font-semibold">{ch === "sms" ? "پیامک · INO" : "اینو"}</span>
                    <span className="mr-auto">اکنون</span>
                  </div>
                  {ch !== "sms" && <p className="mt-1.5 text-sm font-bold">{title}</p>}
                  <p className="mt-0.5 text-xs leading-5 text-[#5c5c5c]">{body}</p>
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-2 mx-auto h-1 w-32 rounded-full bg-white/70" />
            </div>
          </div>
          <p className="mt-3 flex items-center justify-center gap-1 text-xs text-ink-3">
            <Smartphone className="size-3.5" /> پیش‌نمایش زنده
          </p>
        </div>
      </div>

      <Card className="mt-4">
        <CardHeader title="تاریخچه ارسال" />
        <div className="mt-3">
          <DataTable
            rows={rows}
            rowKey={(c) => c.id}
            columns={[
              {
                key: "t",
                header: "عنوان",
                cell: (c) => (
                  <div className="max-w-80">
                    <p className="truncate font-bold">{c.title}</p>
                    <p className="truncate text-xs text-ink-3">{c.body}</p>
                  </div>
                ),
              },
              { key: "a", header: "مخاطب", cell: (c) => <span className="text-ink-2">{c.audience}</span> },
              { key: "c", header: "کانال", cell: (c) => CH[c.channel] },
              { key: "r", header: "گیرنده", cell: (c) => fa(c.reach) },
              {
                key: "o",
                header: "نرخ باز شدن",
                cell: (c) =>
                  c.reach ? (
                    <div className="flex w-32 items-center gap-2">
                      <Progress value={(c.opened / c.reach) * 100} className="flex-1" />
                      <span className="text-xs font-bold">{pct((c.opened / c.reach) * 100, 0)}</span>
                    </div>
                  ) : (
                    "—"
                  ),
              },
              { key: "d", header: "زمان", cell: (c) => <span className="text-xs">{dateTime(c.sentAt)}</span> },
              { key: "s", header: "وضعیت", cell: (c) => <StatusBadge meta={CAMPAIGN_STATUS} value={c.status} /> },
            ]}
          />
        </div>
      </Card>
    </div>
  );
}
