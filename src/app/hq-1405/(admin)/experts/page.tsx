"use client";

import { Award, Briefcase, Crown, Scissors, Star, UserX } from "@/components/icons";
import Link from "next/link";
import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, Row } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { MiniStat, PageHeader, SearchBox, StatCard } from "@/components/ui/kit";
import { Avatar, SalonLogo } from "@/components/ui/misc";
import { Item, Stagger } from "@/components/ui/motion";
import { ConfirmModal, Drawer, useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { DataTable, type Column } from "@/components/ui/table";
import { BOOKINGS, EXPERTS, customerById, salonById, type Expert, type StaffRole } from "@/lib/data";
import { compact, date, dateTime, fa, phone, toman } from "@/lib/format";
import { useList } from "@/lib/hooks";
import { BOOKING_STATUS, EXPERT_STATUS, ROLE } from "@/lib/status";

export default function ExpertsPage() {
  const toast = useToast();
  const { rows, patch } = useList<Expert>(EXPERTS);
  const [role, setRole] = useState<"all" | StaffRole>("all");
  const [status, setStatus] = useState("all");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<Expert | null>(null);
  const [deact, setDeact] = useState(false);

  const filtered = useMemo(
    () =>
      rows.filter(
        (e) =>
          (role === "all" || e.role === role) &&
          (status === "all" || e.status === status) &&
          (!q || `${e.name} ${e.jobTitle} ${salonById(e.salonId)?.name}`.includes(q)),
      ),
    [rows, role, status, q],
  );

  const columns: Column<Expert>[] = [
    {
      key: "n",
      header: "نام",
      sort: (e) => e.name,
      cell: (e) => (
        <div className="flex items-center gap-3">
          <Avatar name={e.name} hue={e.hue} />
          <div>
            <p className="font-bold">{e.name}</p>
            <p className="text-xs text-ink-3">{e.jobTitle}</p>
          </div>
        </div>
      ),
    },
    {
      key: "s",
      header: "سالن",
      cell: (e) => {
        const s = salonById(e.salonId)!;
        return (
          <span className="text-ink-2">
            {s.name} <span className="text-ink-3">{s.branch}</span>
          </span>
        );
      },
    },
    { key: "r", header: "نقش", cell: (e) => <span className="inline-flex items-center gap-1">{e.role !== "expert" && <Crown className="size-3.5 text-caution" />}{ROLE[e.role]}</span> },
    { key: "rt", header: "امتیاز", sort: (e) => e.rating, cell: (e) => (e.rating ? <span className="inline-flex items-center gap-1 font-semibold"><Star className="size-3.5 fill-caution text-caution" />{fa(e.rating)}</span> : "—") },
    { key: "c", header: "نوبت انجام‌شده", sort: (e) => e.completed, cell: (e) => fa(e.completed) },
    { key: "rev", header: "درآمد ۳۰ روز", sort: (e) => e.revenue30, cell: (e) => <span className="font-bold">{compact(e.revenue30)}</span> },
    { key: "st", header: "وضعیت", cell: (e) => <StatusBadge meta={EXPERT_STATUS} value={e.status} /> },
  ];

  const sb = sel ? BOOKINGS.filter((b) => b.expertId === sel.id) : [];

  return (
    <div>
      <PageHeader title="متخصصان" desc="مالکان و متخصصان فعال در سالن‌ها" />
      <Stagger className="mb-4 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Item>
          <StatCard label="کل متخصصان" value={rows.length} icon={<Scissors />} />
        </Item>
        <Item>
          <StatCard label="مالکان سالن" value={rows.filter((e) => e.role !== "expert").length} icon={<Crown />} color="var(--caution)" />
        </Item>
        <Item>
          <StatCard label="در مرخصی" value={rows.filter((e) => e.status === "leave").length} icon={<Briefcase />} color="var(--chart-4)" />
        </Item>
        <Item>
          <StatCard label="امتیاز بالای ۴٫۸" value={rows.filter((e) => e.rating >= 4.8).length} icon={<Award />} color="var(--chart-3)" />
        </Item>
      </Stagger>
      <Card>
        <div className="flex flex-wrap items-center gap-3 p-4">
          <Segmented
            size="sm"
            value={role}
            onChange={setRole}
            options={[
              { value: "all", label: "همه" },
              { value: "owner", label: "مالک" },
              { value: "owner_expert", label: "مالک و متخصص" },
              { value: "expert", label: "متخصص" },
            ]}
          />
          <div className="flex w-full flex-wrap gap-2 lg:mr-auto lg:w-auto">
            <Select value={status} onChange={(e) => setStatus(e.target.value)} className="w-36">
              <option value="all">همه وضعیت‌ها</option>
              <option value="active">فعال</option>
              <option value="leave">مرخصی</option>
              <option value="inactive">غیرفعال</option>
            </Select>
            <SearchBox value={q} onChange={setQ} placeholder="نام، تخصص یا سالن" className="w-full sm:w-64" />
          </div>
        </div>
        <DataTable rows={filtered} columns={columns} rowKey={(e) => e.id} onRowClick={setSel} onReset={() => { setRole("all"); setStatus("all"); setQ(""); }} />
      </Card>

      <Drawer
        open={!!sel}
        onClose={() => setSel(null)}
        title={sel?.name}
        subtitle={sel && `${sel.jobTitle} · ${sel.id}`}
        footer={
          sel && (
            <>
              <Button variant="secondary" className="flex-1 text-error" onClick={() => setDeact(true)}>
                <UserX className="size-4" /> {sel.status === "inactive" ? "فعال‌سازی حساب" : "غیرفعال‌سازی حساب"}
              </Button>
              <Link href={`/hq-1405/salons/${sel.salonId}`} className="flex-1">
                <Button variant="primary" className="w-full justify-center">
                  مشاهده سالن
                </Button>
              </Link>
            </>
          )
        }
      >
        {sel && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar name={sel.name} hue={sel.hue} size={64} />
              <div>
                <p className="text-lg font-black">{sel.name}</p>
                <StatusBadge meta={EXPERT_STATUS} value={sel.status} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <MiniStat label="امتیاز" value={sel.rating ? fa(sel.rating) : "—"} />
              <MiniStat label="انجام‌شده" value={fa(sel.completed)} tone="success" />
              <MiniStat label="عدم حضور مشتری" value={fa(sel.noShows)} tone="error" />
            </div>
            <div className="rounded-xl p-4 ring-1 ring-inset ring-line">
              <div className="mb-2 flex items-center gap-2">
                <SalonLogo name={salonById(sel.salonId)!.name} hue={salonById(sel.salonId)!.hue} size={32} />
                <p className="text-sm font-bold">
                  {salonById(sel.salonId)!.name} {salonById(sel.salonId)!.branch}
                </p>
              </div>
              <div className="divide-y divide-line">
                <Row label="نقش" value={ROLE[sel.role]} />
                <Row label="موبایل" value={phone(sel.phone)} />
                <Row label="زبان‌ها" value={sel.languages.join("، ")} />
                <Row label="درآمد ۳۰ روز" value={toman(sel.revenue30)} />
                <Row label="عضویت" value={date(sel.joinedAt)} />
              </div>
            </div>
            <div>
              <p className="mb-2 font-bold">آخرین نوبت‌ها</p>
              <div className="space-y-2">
                {sb.slice(0, 6).map((b) => (
                  <div key={b.id} className="flex items-center justify-between rounded-xl bg-surface-2 px-3 py-2.5 text-sm ring-1 ring-inset ring-line">
                    <div>
                      <p className="font-semibold">{customerById(b.customerId)?.name}</p>
                      <p className="text-xs text-ink-3">
                        {b.services.map((s) => s.name).join("، ")} · {dateTime(b.at)}
                      </p>
                    </div>
                    <StatusBadge meta={BOOKING_STATUS} value={b.status} />
                  </div>
                ))}
                {!sb.length && <p className="text-sm text-ink-3">نوبتی ثبت نشده است.</p>}
              </div>
            </div>
          </div>
        )}
      </Drawer>

      <ConfirmModal
        open={deact}
        onClose={() => setDeact(false)}
        tone={sel?.status === "inactive" ? "success" : "error"}
        title={sel?.status === "inactive" ? "فعال‌سازی حساب متخصص" : "غیرفعال‌سازی حساب متخصص"}
        desc="متخصص غیرفعال در لیست متخصصان سالن نمایش داده نمی‌شود و نوبت جدید نمی‌گیرد."
        onConfirm={() => {
          if (!sel) return;
          const next = sel.status === "inactive" ? "active" : "inactive";
          patch(sel.id, { status: next });
          setSel({ ...sel, status: next });
          toast({ title: next === "active" ? "حساب فعال شد" : "حساب غیرفعال شد", tone: next === "active" ? "success" : "error" });
        }}
      />
    </div>
  );
}
