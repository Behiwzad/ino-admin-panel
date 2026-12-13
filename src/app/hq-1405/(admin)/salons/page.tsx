"use client";

import { Ban, CheckCircle2, Download, MoreHorizontal, Sparkles, Star, Store } from "@/components/icons";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { PageHeader, SearchBox, StatCard } from "@/components/ui/kit";
import { SalonLogo } from "@/components/ui/misc";
import { Item, Stagger } from "@/components/ui/motion";
import { ConfirmModal, useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { DataTable, type Column } from "@/components/ui/table";
import { CITIES, SALONS, SALON_TYPES, typeById, type Salon, type SalonStatus } from "@/lib/data";
import { compact, date, fa } from "@/lib/format";
import { useList } from "@/lib/hooks";
import { SALON_STATUS } from "@/lib/status";

export default function SalonsPage() {
  const router = useRouter();
  const toast = useToast();
  const { rows, patch } = useList<Salon>(SALONS);
  const [status, setStatus] = useState<"all" | SalonStatus>("all");
  const [type, setType] = useState("all");
  const [city, setCity] = useState("all");
  const [q, setQ] = useState("");
  const [confirm, setConfirm] = useState<Salon | null>(null);

  const filtered = useMemo(
    () =>
      rows.filter(
        (s) =>
          (status === "all" || s.status === status) &&
          (type === "all" || s.typeId === type) &&
          (city === "all" || s.city === city) &&
          (!q || `${s.name} ${s.branch} ${s.owner} ${s.id}`.includes(q)),
      ),
    [rows, status, type, city, q],
  );
  const c = (s: SalonStatus) => rows.filter((x) => x.status === s).length;
  const active = rows.filter((s) => s.status === "active");

  const columns: Column<Salon>[] = [
    {
      key: "name",
      header: "سالن",
      sort: (s) => s.name,
      cell: (s) => (
        <div className="flex items-center gap-3">
          <SalonLogo name={s.name} hue={s.hue} />
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 font-bold">
              {s.name} {s.featured && <Sparkles className="size-3.5 text-secondary-500" />}
            </p>
            <p className="text-xs text-ink-3">
              {s.branch} · <span dir="ltr">{s.id}</span>
            </p>
          </div>
        </div>
      ),
    },
    { key: "type", header: "نوع", cell: (s) => <span className="text-ink-2">{typeById(s.typeId).name}</span>, hideOnMobile: true },
    { key: "city", header: "شهر", sort: (s) => s.city, cell: (s) => s.city },
    { key: "owner", header: "مالک", cell: (s) => <span className="text-ink-2">{s.owner}</span>, hideOnMobile: true },
    {
      key: "rating",
      header: "امتیاز",
      sort: (s) => s.rating,
      cell: (s) =>
        s.rating ? (
          <span className="inline-flex items-center gap-1 font-semibold">
            <Star className="size-3.5 fill-caution text-caution" /> {fa(s.rating)}
            <span className="text-xs font-normal text-ink-3">({fa(s.reviews)})</span>
          </span>
        ) : (
          <span className="text-ink-3">—</span>
        ),
    },
    { key: "bookings", header: "رزرو ۳۰ روز", sort: (s) => s.bookings30, cell: (s) => fa(s.bookings30) },
    { key: "gmv", header: "GMV ۳۰ روز", sort: (s) => s.gmv30, cell: (s) => <span className="font-bold">{compact(s.gmv30)}</span> },
    { key: "status", header: "وضعیت", cell: (s) => <StatusBadge meta={SALON_STATUS} value={s.status} /> },
    { key: "created", header: "عضویت", sort: (s) => s.createdAt, cell: (s) => <span className="text-xs text-ink-3">{date(s.createdAt)}</span>, hideOnMobile: true },
    {
      key: "act",
      header: "",
      cell: (s) => (
        <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
          {(s.status === "active" || s.status === "suspended") && (
            <Button size="icon-sm" variant="ghost" title={s.status === "active" ? "تعلیق" : "فعال‌سازی"} onClick={() => setConfirm(s)}>
              {s.status === "active" ? <Ban className="size-4 text-error" /> : <CheckCircle2 className="size-4 text-success" />}
            </Button>
          )}
          <Button size="icon-sm" variant="ghost" onClick={() => router.push(`/hq-1405/salons/${s.id}`)}>
            <MoreHorizontal className="size-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="سالن‌ها"
        desc="همه سالن‌ها و شعب ثبت‌شده در اینو"
        actions={
          <Button onClick={() => toast({ title: "خروجی اکسل سالن‌ها آماده شد", tone: "success" })}>
            <Download className="size-4" /> خروجی
          </Button>
        }
      />
      <Stagger className="mb-4 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Item>
          <StatCard label="سالن‌های فعال" value={active.length} icon={<Store />} hint={`از ${fa(rows.length)} سالن ثبت‌شده`} />
        </Item>
        <Item>
          <StatCard label="میانگین امتیاز" value={active.reduce((a, s) => a + s.rating, 0) / active.length} format={(n) => new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 }).format(n)} icon={<Star />} color="var(--caution)" />
        </Item>
        <Item>
          <StatCard label="GMV ۳۰ روز سالن‌ها" value={active.reduce((a, s) => a + s.gmv30, 0)} format={compact} suffix="تومان" icon={<Sparkles />} color="var(--chart-2)" />
        </Item>
        <Item>
          <StatCard label="موجودی کیف پول سالن‌ها" value={active.reduce((a, s) => a + s.wallet, 0)} format={compact} suffix="تومان" icon={<Store />} color="var(--chart-3)" hint="قابل برداشت" />
        </Item>
      </Stagger>

      <Card>
        <div className="flex flex-wrap items-center gap-3 p-4">
          <Segmented
            size="sm"
            value={status}
            onChange={setStatus}
            options={[
              { value: "all", label: "همه", count: rows.length },
              { value: "active", label: "فعال", count: c("active") },
              { value: "in_review", label: "در حال بررسی", count: c("in_review") },
              { value: "needs_changes", label: "نیاز به اصلاح", count: c("needs_changes") },
              { value: "suspended", label: "تعلیق", count: c("suspended") },
              { value: "rejected", label: "رد شده", count: c("rejected") },
            ]}
          />
          <div className="flex w-full flex-wrap gap-2 xl:mr-auto xl:w-auto">
            <Select value={type} onChange={(e) => setType(e.target.value)} className="w-40">
              <option value="all">همه انواع</option>
              {SALON_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </Select>
            <Select value={city} onChange={(e) => setCity(e.target.value)} className="w-32">
              <option value="all">همه شهرها</option>
              {CITIES.map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </Select>
            <SearchBox value={q} onChange={setQ} placeholder="نام، مالک یا کد سالن" className="w-full sm:w-60" />
          </div>
        </div>
        <DataTable rows={filtered} columns={columns} rowKey={(s) => s.id} onRowClick={(s) => router.push(`/hq-1405/salons/${s.id}`)} onReset={() => { setStatus("all"); setType("all"); setCity("all"); setQ(""); }} />
      </Card>

      <ConfirmModal
        open={!!confirm}
        onClose={() => setConfirm(null)}
        tone={confirm?.status === "active" ? "error" : "success"}
        title={confirm?.status === "active" ? "تعلیق سالن" : "فعال‌سازی دوباره سالن"}
        desc={
          confirm?.status === "active"
            ? `«${confirm?.name} ${confirm?.branch}» از نتایج اپ حذف می‌شود و رزرو جدید نمی‌پذیرد. نوبت‌های فعلی باقی می‌مانند.`
            : `«${confirm?.name}» دوباره در اپ نمایش داده می‌شود.`
        }
        confirmLabel={confirm?.status === "active" ? "تعلیق سالن" : "فعال‌سازی"}
        onConfirm={() => {
          if (!confirm) return;
          const next = confirm.status === "active" ? "suspended" : "active";
          patch(confirm.id, { status: next });
          toast({ title: next === "suspended" ? "سالن تعلیق شد" : "سالن فعال شد", tone: next === "suspended" ? "error" : "success" });
        }}
      />
    </div>
  );
}
