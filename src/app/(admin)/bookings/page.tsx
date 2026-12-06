"use client";

import { CalendarClock, CalendarX2, CheckCircle2, Download, Hand, RotateCcw, Tag, UserRound } from "@/components/icons";
import { useMemo, useState } from "react";
import { FeeBreakdown } from "@/components/fee-breakdown";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, Row } from "@/components/ui/card";
import { Field, Select, Textarea } from "@/components/ui/input";
import { PageHeader, SearchBox } from "@/components/ui/kit";
import { Avatar, SalonLogo } from "@/components/ui/misc";
import { Drawer, Modal, useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { DataTable, type Column } from "@/components/ui/table";
import { BOOKINGS, NOW, customerById, expertById, salonById, type Booking, type BookingStatus } from "@/lib/data";
import { simulate, statusToScenario } from "@/lib/fees";
import { date, dateTime, fa, time, toman, weekday } from "@/lib/format";
import { useList, useQueryParam } from "@/lib/hooks";
import { BOOKING_STATUS, PAYMENT } from "@/lib/status";

type Tab = "today" | "upcoming" | "completed" | "cancelled" | "all";

export default function BookingsPage() {
  const toast = useToast();
  const { rows, patch } = useList<Booking>(BOOKINGS);
  const [tab, setTab] = useState<Tab>("all");
  const [q, setQ] = useQueryParam("q");
  const [pay, setPay] = useState("all");
  const [sel, setSel] = useState<Booking | null>(null);
  const [cancel, setCancel] = useState(false);

  const isToday = (t: number) => date(t) === date(NOW);
  const filtered = useMemo(
    () =>
      rows.filter((b) => {
        if (tab === "today" && !isToday(b.at)) return false;
        if (tab === "upcoming" && !(b.status === "reserved" && b.at > NOW)) return false;
        if (tab === "completed" && b.status !== "completed") return false;
        if (tab === "cancelled" && !["cancelled_customer", "cancelled_customer_late", "cancelled_salon", "rejected", "no_show"].includes(b.status)) return false;
        if (pay !== "all" && b.payment !== pay) return false;
        if (!q) return true;
        return `${b.id} ${customerById(b.customerId)?.name} ${salonById(b.salonId)?.name} ${expertById(b.expertId)?.name}`.includes(q.toUpperCase()) || `${customerById(b.customerId)?.name} ${salonById(b.salonId)?.name}`.includes(q);
      }),
    [rows, tab, q, pay],
  );

  const columns: Column<Booking>[] = [
    { key: "id", header: "کد رزرو", cell: (b) => <span className="font-mono text-xs font-semibold" dir="ltr">{b.id}</span> },
    {
      key: "c",
      header: "مشتری",
      cell: (b) => {
        const c = customerById(b.customerId)!;
        return (
          <span className="flex items-center gap-2">
            <Avatar name={c.name} hue={c.hue} size={28} /> {c.name}
          </span>
        );
      },
    },
    {
      key: "s",
      header: "سالن / متخصص",
      cell: (b) => (
        <div>
          <p className="font-semibold">{salonById(b.salonId)?.name}</p>
          <p className="text-xs text-ink-3">{expertById(b.expertId)?.name}</p>
        </div>
      ),
    },
    { key: "sv", header: "خدمات", cell: (b) => <span className="text-ink-2">{b.services.map((s) => s.name).join("، ")}</span>, hideOnMobile: true },
    {
      key: "t",
      header: "زمان نوبت",
      sort: (b) => b.at,
      cell: (b) => (
        <div>
          <p className="font-semibold">{time(b.at)}</p>
          <p className="text-xs text-ink-3">{date(b.at)}</p>
        </div>
      ),
    },
    { key: "a", header: "مبلغ", sort: (b) => b.amount, cell: (b) => <span className="font-bold">{toman(b.amount - b.discount)}</span> },
    { key: "p", header: "پرداخت", cell: (b) => <span className="text-xs text-ink-2">{PAYMENT[b.payment]}</span>, hideOnMobile: true },
    { key: "st", header: "وضعیت", cell: (b) => <StatusBadge meta={BOOKING_STATUS} value={b.status} /> },
  ];

  const cnt = (f: (b: Booking) => boolean) => rows.filter(f).length;
  const bd = sel ? simulate(sel.amount - sel.discount, salonById(sel.salonId)!.typeId, statusToScenario[sel.status]) : null;

  return (
    <div>
      <PageHeader
        title="رزروها"
        desc="همه نوبت‌های ثبت‌شده در اپ مشتری و رزروهای دستی متخصصان"
        actions={
          <Button onClick={() => toast({ title: "خروجی رزروها آماده شد", tone: "success" })}>
            <Download className="size-4" /> خروجی
          </Button>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { l: "نوبت‌های امروز", v: cnt((b) => isToday(b.at)), i: CalendarClock, c: "text-primary-500 bg-primary-50" },
          { l: "پیش رو", v: cnt((b) => b.status === "reserved"), i: CalendarClock, c: "text-info bg-info-soft" },
          { l: "انجام‌شده", v: cnt((b) => b.status === "completed"), i: CheckCircle2, c: "text-success bg-success-soft" },
          { l: "لغو / عدم حضور", v: cnt((b) => !["completed", "reserved"].includes(b.status)), i: CalendarX2, c: "text-error bg-error-soft" },
        ].map((k) => (
          <Card key={k.l} className="flex items-center gap-3 p-4">
            <span className={`grid size-11 place-items-center rounded-xl ${k.c}`}>
              <k.i className="size-5" />
            </span>
            <div>
              <p className="text-xl font-black">{fa(k.v)}</p>
              <p className="text-xs text-ink-3">{k.l}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="flex flex-wrap items-center gap-3 p-4">
          <Segmented
            size="sm"
            value={tab}
            onChange={setTab}
            options={[
              { value: "all", label: "همه" },
              { value: "today", label: "امروز" },
              { value: "upcoming", label: "پیش رو" },
              { value: "completed", label: "انجام‌شده" },
              { value: "cancelled", label: "لغو و عدم حضور" },
            ]}
          />
          <div className="flex w-full flex-wrap gap-2 lg:mr-auto lg:w-auto">
            <Select value={pay} onChange={(e) => setPay(e.target.value)} className="w-40">
              <option value="all">همه روش‌های پرداخت</option>
              {Object.entries(PAYMENT).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </Select>
            <SearchBox value={q} onChange={setQ} placeholder="کد رزرو، مشتری یا سالن" className="w-full sm:w-64" />
          </div>
        </div>
        <DataTable rows={filtered} columns={columns} rowKey={(b) => b.id} onRowClick={setSel} onReset={() => { setTab("all"); setPay("all"); setQ(""); }} />
      </Card>

      <Drawer
        open={!!sel}
        onClose={() => setSel(null)}
        title="جزئیات رزرو"
        subtitle={<span dir="ltr">{sel?.id}</span>}
        width={560}
        footer={
          sel && (
            <>
              {sel.status === "reserved" ? (
                <Button variant="secondary" className="flex-1 text-error" onClick={() => setCancel(true)}>
                  <CalendarX2 className="size-4" /> لغو توسط پشتیبانی
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => toast({ title: "درخواست بازگشت وجه ثبت شد", desc: "تیم مالی بررسی می‌کند", tone: "info" })}
                >
                  <RotateCcw className="size-4" /> بازگشت دستی وجه
                </Button>
              )}
              <Button variant="primary" className="flex-1 justify-center" onClick={() => setSel(null)}>
                بستن
              </Button>
            </>
          )
        }
      >
        {sel && bd && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <StatusBadge meta={BOOKING_STATUS} value={sel.status} />
              <div className="flex gap-1.5">
                {sel.manual && (
                  <Badge tone="secondary">
                    <Hand className="size-3" /> رزرو دستی
                  </Badge>
                )}
                {sel.discount > 0 && (
                  <Badge tone="success">
                    <Tag className="size-3" /> تخفیف {toman(sel.discount)}
                  </Badge>
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-primary-50 p-4 ring-1 ring-inset ring-primary-200/60">
              <div className="flex items-center gap-3">
                <SalonLogo name={salonById(sel.salonId)!.name} hue={salonById(sel.salonId)!.hue} size={44} />
                <div>
                  <p className="font-bold">
                    {salonById(sel.salonId)!.name} {salonById(sel.salonId)!.branch}
                  </p>
                  <p className="text-xs text-ink-2">با {expertById(sel.expertId)?.name}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl bg-surface p-3 shadow-xs">
                  <p className="text-xs text-ink-3">تاریخ</p>
                  <p className="font-bold">
                    {weekday(sel.at)} {date(sel.at)}
                  </p>
                </div>
                <div className="rounded-xl bg-surface p-3 shadow-xs">
                  <p className="text-xs text-ink-3">ساعت</p>
                  <p className="font-bold">
                    {time(sel.at)} تا {time(sel.at + sel.services.reduce((a, s) => a + s.mins, 0) * 60000)}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="mb-2 font-bold">خدمات</p>
              <div className="divide-y divide-line rounded-xl px-4 ring-1 ring-inset ring-line">
                {sel.services.map((s, i) => (
                  <Row key={i} label={`${s.name} · ${fa(s.mins)} دقیقه`} value={toman(s.price)} />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl p-3 ring-1 ring-inset ring-line">
              <UserRound className="size-4 text-ink-3" />
              <span className="text-sm text-ink-2">مشتری:</span>
              <span className="text-sm font-bold">{customerById(sel.customerId)?.name}</span>
              <span className="mr-auto text-xs text-ink-3">ثبت {dateTime(sel.createdAt)}</span>
            </div>

            <div>
              <p className="mb-3 font-bold">گردش مالی این نوبت · {PAYMENT[sel.payment]}</p>
              <FeeBreakdown b={bd} />
            </div>
          </div>
        )}
      </Drawer>

      <Modal
        open={cancel}
        onClose={() => setCancel(false)}
        tone="error"
        icon={<CalendarX2 />}
        title="لغو نوبت توسط پشتیبانی"
        desc="بیعانه کامل به کیف پول مشتری برمی‌گردد و به مشتری و سالن اعلان ارسال می‌شود."
        footer={
          <>
            <Button onClick={() => setCancel(false)}>انصراف</Button>
            <Button
              variant="danger"
              onClick={() => {
                if (!sel) return;
                const s: BookingStatus = "cancelled_salon";
                patch(sel.id, { status: s, fee: 0 });
                setSel({ ...sel, status: s, fee: 0 });
                setCancel(false);
                toast({ title: "نوبت لغو شد", desc: `بیعانه ${toman(sel.deposit)} به مشتری برگشت`, tone: "success" });
              }}
            >
              لغو نوبت
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <Field label="دلیل لغو">
            <Select>
              <option>درخواست سالن (تعطیلی ناگهانی)</option>
              <option>درخواست مشتری از طریق پشتیبانی</option>
              <option>تداخل زمانی / خطای سیستم</option>
            </Select>
          </Field>
          <Field label="توضیح برای مشتری">
            <Textarea placeholder="اختیاری" />
          </Field>
        </div>
      </Modal>
    </div>
  );
}
