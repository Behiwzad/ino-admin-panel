"use client";

import { motion } from "framer-motion";
import {
  Bath,
  Brush,
  Dog,
  Dumbbell,
  Flower2,
  Hand,
  HeartPulse,
  type IconType,
  Plus,
  Scissors,
  Smile,
  Sparkles,
  Store,
  Zap,
} from "@/components/icons";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/kit";
import { Switch } from "@/components/ui/misc";
import { Drawer, Modal, useToast } from "@/components/ui/overlay";
import { SALONS, SALON_TYPES, SERVICES, TIERS, type SalonType, type Tier } from "@/lib/data";
import { fa, toman } from "@/lib/format";
import { cn } from "@/lib/cn";

const ICONS: Record<string, IconType> = {
  barber: Scissors,
  gym: Dumbbell,
  pet: Dog,
  nail: Hand,
  hair: Brush,
  beauty: Sparkles,
  massage: Flower2,
  skin: Smile,
  spa: Bath,
  laser: Zap,
  physio: HeartPulse,
  dental: Smile,
};

export default function CatalogPage() {
  const toast = useToast();
  const [types, setTypes] = useState<SalonType[]>(SALON_TYPES);
  const [services, setServices] = useState(SERVICES);
  const [sel, setSel] = useState<SalonType | null>(null);
  const [addType, setAddType] = useState(false);
  const [nt, setNt] = useState({ name: "", tier: 2 as Tier });
  const [ns, setNs] = useState({ name: "", min: 200000, max: 500000, mins: 45 });

  return (
    <div>
      <PageHeader
        title="انواع سالن و خدمات"
        desc="دسته‌بندی‌های صفحه خانه اپ و خدمات پایه هر نوع سالن"
        actions={
          <Button variant="primary" onClick={() => setAddType(true)}>
            <Plus className="size-4" /> نوع سالن جدید
          </Button>
        }
      />

      {([1, 2, 3] as Tier[]).map((tier) => (
        <div key={tier} className="mb-6">
          <p className="mb-3 text-sm font-bold text-ink-2">{TIERS[tier]}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
            {types
              .filter((t) => t.tier === tier)
              .map((t, i) => {
                const Icon = ICONS[t.id] ?? Store;
                const count = SALONS.filter((s) => s.typeId === t.id).length;
                return (
                  <motion.button
                    key={t.id}
                    initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -4 }}
                    onClick={() => setSel(t)}
                    className={cn("card group p-4 text-right transition-shadow hover:shadow-md", !t.enabled && "opacity-55")}
                  >
                    <div className="flex items-start justify-between">
                      {/* Figma: Icon Container — circular, bg/50 + ring */}
                      <span className="grid size-14 place-items-center rounded-full bg-primary-50 text-primary-500 ring-1 ring-inset ring-primary-200/60 transition-transform group-hover:scale-110">
                        <Icon className="size-6" strokeWidth={1.6} />
                      </span>
                      {!t.enabled && <Badge tone="neutral">غیرفعال</Badge>}
                    </div>
                    <p className="mt-3 font-bold">{t.name}</p>
                    <p className="text-xs text-ink-3">
                      {fa(count)} سالن · {fa(services[t.id]?.length ?? 0)} خدمت
                    </p>
                  </motion.button>
                );
              })}
          </div>
        </div>
      ))}

      <Drawer
        open={!!sel}
        onClose={() => setSel(null)}
        title={sel?.name}
        subtitle={sel && TIERS[sel.tier]}
        footer={
          <Button variant="primary" className="flex-1 justify-center" onClick={() => { toast({ title: "تغییرات ذخیره شد", tone: "success" }); setSel(null); }}>
            ذخیره
          </Button>
        }
      >
        {sel && (
          <div className="space-y-5">
            <div className="flex items-center justify-between rounded-xl bg-surface-2 p-4 ring-1 ring-inset ring-line">
              <div>
                <p className="font-semibold">نمایش در اپ مشتری</p>
                <p className="text-xs text-ink-3">در «انواع سالن‌ها» صفحه خانه</p>
              </div>
              <Switch
                checked={types.find((t) => t.id === sel.id)!.enabled}
                onChange={(v) => setTypes((ts) => ts.map((t) => (t.id === sel.id ? { ...t, enabled: v } : t)))}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="پله کارمزد">
                <Select defaultValue={sel.tier}>
                  {([1, 2, 3] as Tier[]).map((t) => (
                    <option key={t} value={t}>
                      {TIERS[t]}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="سقف کارمزد" hint="از صفحه کارمزد قابل تغییر است">
                <Input value={toman(sel.cap)} disabled />
              </Field>
            </div>
            <div>
              <p className="mb-2 font-bold">خدمات پایه</p>
              <div className="space-y-2">
                {(services[sel.id] ?? []).map((s) => (
                  <div key={s.name} className="flex items-center justify-between rounded-xl px-3 py-2.5 ring-1 ring-inset ring-line">
                    <div>
                      <p className="text-sm font-semibold">{s.name}</p>
                      <p className="text-xs text-ink-3">
                        {fa(s.mins)} دقیقه · {fa(s.price[0])} تا {fa(s.price[1])} تومان
                      </p>
                    </div>
                    <Badge tone="success">فعال</Badge>
                  </div>
                ))}
              </div>
              <div className="mt-3 space-y-2 rounded-xl bg-surface-2 p-3 ring-1 ring-inset ring-line">
                <p className="text-sm font-semibold">افزودن خدمت پایه</p>
                <Input placeholder="نام خدمت" value={ns.name} onChange={(e) => setNs({ ...ns, name: e.target.value })} />
                <div className="grid grid-cols-3 gap-2">
                  <Input type="number" value={ns.min} onChange={(e) => setNs({ ...ns, min: +e.target.value })} dir="ltr" title="حداقل قیمت" />
                  <Input type="number" value={ns.max} onChange={(e) => setNs({ ...ns, max: +e.target.value })} dir="ltr" title="حداکثر قیمت" />
                  <Input type="number" value={ns.mins} onChange={(e) => setNs({ ...ns, mins: +e.target.value })} dir="ltr" title="مدت (دقیقه)" />
                </div>
                <Button
                  size="sm"
                  variant="soft"
                  disabled={!ns.name}
                  onClick={() => {
                    setServices((s) => ({ ...s, [sel.id]: [...(s[sel.id] ?? []), { name: ns.name, price: [ns.min, ns.max], mins: ns.mins }] }));
                    setNs({ name: "", min: 200000, max: 500000, mins: 45 });
                  }}
                >
                  <Plus className="size-4" /> افزودن
                </Button>
              </div>
            </div>
          </div>
        )}
      </Drawer>

      <Modal
        open={addType}
        onClose={() => setAddType(false)}
        icon={<Store />}
        title="نوع سالن جدید"
        footer={
          <>
            <Button onClick={() => setAddType(false)}>انصراف</Button>
            <Button
              variant="primary"
              disabled={!nt.name}
              onClick={() => {
                const cap = nt.tier === 1 ? 15000 : nt.tier === 2 ? 30000 : 50000;
                setTypes((t) => [...t, { id: `t${Date.now()}`, name: nt.name, tier: nt.tier, cap, highCap: cap * 20, enabled: false }]);
                setAddType(false);
                setNt({ name: "", tier: 2 });
                toast({ title: "نوع سالن اضافه شد", desc: "تا فعال‌سازی در اپ نمایش داده نمی‌شود", tone: "success" });
              }}
            >
              افزودن
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <Field label="نام">
            <Input value={nt.name} onChange={(e) => setNt({ ...nt, name: e.target.value })} placeholder="مثلاً: کلینیک تغذیه" />
          </Field>
          <Field label="پله کارمزد">
            <Select value={nt.tier} onChange={(e) => setNt({ ...nt, tier: +e.target.value as Tier })}>
              {([1, 2, 3] as Tier[]).map((t) => (
                <option key={t} value={t}>
                  {TIERS[t]}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </Modal>
    </div>
  );
}
