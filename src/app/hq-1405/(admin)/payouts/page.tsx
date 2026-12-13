"use client";

import { Banknote, CheckCircle2, Clock, CreditCard, Send, XCircle } from "@/components/icons";
import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, Row } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/input";
import { PageHeader, SearchBox, StatCard } from "@/components/ui/kit";
import { Checkbox, SalonLogo } from "@/components/ui/misc";
import { Item, Stagger } from "@/components/ui/motion";
import { Modal, useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { DataTable, type Column } from "@/components/ui/table";
import { POLICY, WITHDRAWALS, NOW, salonById, type Withdrawal, type WithdrawStatus } from "@/lib/data";
import { ago, compact, dateTime, fa, maskCard, toFaDigits, toman } from "@/lib/format";
import { useList } from "@/lib/hooks";
import { WITHDRAW_STATUS } from "@/lib/status";

export default function PayoutsPage() {
  const toast = useToast();
  const { rows, patch } = useList<Withdrawal>(WITHDRAWALS);
  const [tab, setTab] = useState<"requested" | "processing" | "paid" | "rejected" | "all">("requested");
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [payOpen, setPayOpen] = useState<Withdrawal[] | null>(null);
  const [rejectOpen, setRejectOpen] = useState<Withdrawal | null>(null);
  const [track, setTrack] = useState("");

  const filtered = useMemo(
    () => rows.filter((w) => (tab === "all" || w.status === tab) && (!q || `${salonById(w.salonId)?.name} ${w.id} ${w.requestedBy}`.includes(q))),
    [rows, tab, q],
  );
  const pending = rows.filter((w) => w.status === "requested");
  const cnt = (s: WithdrawStatus) => rows.filter((w) => w.status === s).length;

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const columns: Column<Withdrawal>[] = [
    ...(tab === "requested"
      ? [
          {
            key: "pick",
            header: <Checkbox checked={picked.length > 0 && picked.length === filtered.length} onChange={(v) => setPicked(v ? filtered.map((w) => w.id) : [])} />,
            cell: (w: Withdrawal) => (
              <span onClick={(e) => e.stopPropagation()}>
                <Checkbox checked={picked.includes(w.id)} onChange={() => toggle(w.id)} />
              </span>
            ),
          },
        ]
      : []),
    {
      key: "s",
      header: "سالن",
      cell: (w) => {
        const s = salonById(w.salonId)!;
        return (
          <div className="flex items-center gap-3">
            <SalonLogo name={s.name} hue={s.hue} size={36} />
            <div>
              <p className="font-bold">
                {s.name} <span className="font-normal text-ink-3">{s.branch}</span>
              </p>
              <p className="text-xs text-ink-3">درخواست‌دهنده: {w.requestedBy}</p>
            </div>
          </div>
        );
      },
    },
    { key: "a", header: "مبلغ", sort: (w) => w.amount, cell: (w) => <span className="text-base font-black">{toman(w.amount)}</span> },
    {
      key: "c",
      header: "مقصد",
      cell: (w) => (
        <div>
          <p className="text-xs font-semibold">{w.bank}</p>
          <p className="text-xs text-ink-3" dir="ltr">
            {maskCard(w.card)}
          </p>
        </div>
      ),
    },
    { key: "t", header: "زمان درخواست", sort: (w) => w.requestedAt, cell: (w) => <span className="text-xs">{ago(w.requestedAt, NOW)}</span> },
    { key: "st", header: "وضعیت", cell: (w) => <StatusBadge meta={WITHDRAW_STATUS} value={w.status} /> },
    {
      key: "act",
      header: "",
      cell: (w) =>
        w.status === "requested" || w.status === "processing" ? (
          <div className="flex justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
            <Button size="xs" variant="secondary" className="text-error" onClick={() => setRejectOpen(w)}>
              رد
            </Button>
            <Button size="xs" variant="primary" onClick={() => setPayOpen([w])}>
              پرداخت
            </Button>
          </div>
        ) : w.paidAt ? (
          <span className="text-xs text-ink-3">واریز {dateTime(w.paidAt)}</span>
        ) : null,
    },
  ];

  const payTotal = (payOpen ?? []).reduce((a, w) => a + w.amount, 0);

  return (
    <div>
      <PageHeader title="درخواست‌های برداشت" desc={`تسویه کیف پول سالن‌ها · چرخه تسویه ${POLICY.settlementCycle} · حداقل برداشت ${toman(POLICY.minWithdraw)}`} />
      <Stagger className="mb-4 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Item>
          <StatCard label="در انتظار پرداخت" value={pending.reduce((a, w) => a + w.amount, 0)} format={compact} suffix="تومان" icon={<Clock />} hint={`${fa(pending.length)} درخواست`} color="var(--chart-4)" />
        </Item>
        <Item>
          <StatCard label="در حال پرداخت" value={cnt("processing")} icon={<Send />} color="var(--chart-1)" />
        </Item>
        <Item>
          <StatCard label="پرداخت‌شده ۳۰ روز" value={rows.filter((w) => w.status === "paid").reduce((a, w) => a + w.amount, 0)} format={compact} suffix="تومان" icon={<Banknote />} color="var(--chart-3)" />
        </Item>
        <Item>
          <StatCard label="میانگین زمان تسویه" value={1.6} format={(n) => new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 }).format(n)} suffix="روز" icon={<CheckCircle2 />} color="var(--chart-5)" />
        </Item>
      </Stagger>

      <Card>
        <div className="flex flex-wrap items-center gap-3 p-4">
          <Segmented
            size="sm"
            value={tab}
            onChange={(v) => {
              setTab(v);
              setPicked([]);
            }}
            options={[
              { value: "requested", label: "در انتظار", count: cnt("requested") },
              { value: "processing", label: "در حال پرداخت", count: cnt("processing") },
              { value: "paid", label: "واریز شده" },
              { value: "rejected", label: "رد شده" },
              { value: "all", label: "همه" },
            ]}
          />
          <SearchBox value={q} onChange={setQ} placeholder="سالن یا کد درخواست" className="w-full sm:mr-auto sm:w-64" />
        </div>
        {picked.length > 0 && (
          <div className="mx-4 mb-3 flex items-center justify-between rounded-xl bg-primary-50 px-4 py-2.5 ring-1 ring-inset ring-primary-200/60">
            <span className="text-sm font-semibold text-primary-500">
              {fa(picked.length)} درخواست انتخاب شده · {toman(rows.filter((w) => picked.includes(w.id)).reduce((a, w) => a + w.amount, 0))}
            </span>
            <Button size="sm" variant="primary" onClick={() => setPayOpen(rows.filter((w) => picked.includes(w.id)))}>
              <Send className="size-4" /> پرداخت گروهی
            </Button>
          </div>
        )}
        <DataTable rows={filtered} columns={columns} rowKey={(w) => w.id} onReset={() => { setTab("all"); setQ(""); }} />
      </Card>

      <Modal
        open={!!payOpen}
        onClose={() => setPayOpen(null)}
        icon={<CreditCard />}
        title={payOpen && payOpen.length > 1 ? `پرداخت گروهی ${fa(payOpen.length)} درخواست` : "تأیید پرداخت"}
        desc="پس از ثبت، مبلغ از کیف پول سالن کسر و پیامک واریز برای مالک ارسال می‌شود."
        footer={
          <>
            <Button onClick={() => setPayOpen(null)}>انصراف</Button>
            <Button
              variant="primary"
              onClick={() => {
                payOpen?.forEach((w) => patch(w.id, { status: "paid", paidAt: NOW }));
                toast({ title: "پرداخت ثبت شد", desc: toman(payTotal), tone: "success" });
                setPayOpen(null);
                setPicked([]);
                setTrack("");
              }}
            >
              ثبت واریز
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <div className="rounded-xl bg-surface-2 px-4 ring-1 ring-inset ring-line">
            <Row label="جمع مبلغ" value={<span className="text-lg font-black text-primary-500">{toman(payTotal)}</span>} />
            {payOpen?.length === 1 && (
              <>
                <Row label="بانک" value={payOpen[0].bank} />
                <Row label="شبا" value={<span dir="ltr" className="font-mono text-xs">{toFaDigits(payOpen[0].sheba.slice(0, 6))}…{toFaDigits(payOpen[0].sheba.slice(-4))}</span>} />
              </>
            )}
          </div>
          <Field label="روش پرداخت">
            <Select>
              <option>انتقال پایا</option>
              <option>انتقال ساتنا</option>
              <option>کارت به کارت</option>
            </Select>
          </Field>
          <Field label="شماره پیگیری بانک" hint="اختیاری — برای پرداخت گروهی بعداً ثبت می‌شود">
            <Input value={track} onChange={(e) => setTrack(e.target.value)} dir="ltr" />
          </Field>
        </div>
      </Modal>

      <Modal
        open={!!rejectOpen}
        onClose={() => setRejectOpen(null)}
        tone="error"
        icon={<XCircle />}
        title="رد درخواست برداشت"
        desc="مبلغ به کیف پول سالن برمی‌گردد و دلیل رد برای مالک ارسال می‌شود."
        footer={
          <>
            <Button onClick={() => setRejectOpen(null)}>انصراف</Button>
            <Button
              variant="danger"
              onClick={() => {
                if (rejectOpen) patch(rejectOpen.id, { status: "rejected" });
                toast({ title: "درخواست رد شد", tone: "error" });
                setRejectOpen(null);
              }}
            >
              رد درخواست
            </Button>
          </>
        }
      >
        <Field label="دلیل">
          <Select>
            <option>اطلاعات حساب با نام مالک مطابقت ندارد</option>
            <option>شماره شبا نامعتبر است</option>
            <option>سالن دارای بدهی یا اختلاف باز است</option>
          </Select>
        </Field>
      </Modal>
    </div>
  );
}
