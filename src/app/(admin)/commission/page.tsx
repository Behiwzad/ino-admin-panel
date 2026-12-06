"use client";

import { Calculator, Check, Pencil, Save, Settings2, ShieldCheck } from "@/components/icons";
import { useMemo, useState } from "react";
import { FeeBreakdown } from "@/components/fee-breakdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/kit";
import { Switch } from "@/components/ui/misc";
import { useToast } from "@/components/ui/overlay";
import { cn } from "@/lib/cn";
import { POLICY, SALON_TYPES, TIERS, type SalonType, type Tier } from "@/lib/data";
import { SCENARIOS, simulate, type Scenario } from "@/lib/fees";
import { fa, toman } from "@/lib/format";

const PRESETS = [150000, 450000, 600000, 1650000, 3000000];

export default function CommissionPage() {
  const toast = useToast();
  const [types, setTypes] = useState<SalonType[]>(SALON_TYPES);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState({ cap: 0, highCap: 0 });

  const [policy, setPolicy] = useState({
    rate: POLICY.commissionRate * 100,
    deposit: POLICY.depositRate * 100,
    freeCancel: POLICY.freeCancelHours,
    lateKeeps: POLICY.lateCancelKeepsDeposit,
    noShowKeeps: POLICY.noShowKeepsDeposit,
    cycle: "weekly",
    minWithdraw: POLICY.minWithdraw,
  });

  const [simType, setSimType] = useState("beauty");
  const [amount, setAmount] = useState(1650000);
  const [scenario, setScenario] = useState<Scenario>("completed");
  const sel = types.find((t) => t.id === simType)!;
  const bd = useMemo(() => simulate(amount, simType, scenario, policy.rate / 100, policy.deposit / 100, sel.cap), [amount, simType, scenario, policy.rate, policy.deposit, sel.cap]);

  return (
    <div>
      <PageHeader title="کارمزد و قوانین مالی" desc="نرخ کارمزد، سقف هر نوع سالن، بیعانه و قوانین لغو — همان منطق شبیه‌ساز مالی اینو" />

      <div className="grid gap-4 xl:grid-cols-[1fr_440px]">
        <div className="space-y-4">
          {/* policies */}
          <Card>
            <CardHeader
              icon={<Settings2 />}
              title="قوانین پایه"
              subtitle="روی همه رزروهای جدید اعمال می‌شود"
              action={
                <Button size="sm" variant="primary" onClick={() => toast({ title: "قوانین مالی ذخیره شد", desc: "از رزروهای جدید اعمال می‌شود", tone: "success" })}>
                  <Save className="size-4" /> ذخیره
                </Button>
              }
            />
            <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="نرخ کارمزد اینو" hint="درصد از مبلغ خدمات">
                <Input type="number" value={policy.rate} onChange={(e) => setPolicy({ ...policy, rate: +e.target.value })} end={<span className="px-1 text-sm text-ink-3">٪</span>} dir="ltr" />
              </Field>
              <Field label="بیعانه آنلاین" hint="درصد پرداخت هنگام رزرو">
                <Input type="number" value={policy.deposit} onChange={(e) => setPolicy({ ...policy, deposit: +e.target.value })} end={<span className="px-1 text-sm text-ink-3">٪</span>} dir="ltr" />
              </Field>
              <Field label="مهلت لغو رایگان" hint="ساعت قبل از نوبت">
                <Input type="number" value={policy.freeCancel} onChange={(e) => setPolicy({ ...policy, freeCancel: +e.target.value })} end={<span className="px-1 text-xs text-ink-3">ساعت</span>} dir="ltr" />
              </Field>
              <Field label="چرخه تسویه سالن‌ها">
                <Select value={policy.cycle} onChange={(e) => setPolicy({ ...policy, cycle: e.target.value })}>
                  <option value="daily">روزانه</option>
                  <option value="weekly">هفتگی</option>
                  <option value="biweekly">دوهفته‌ای</option>
                </Select>
              </Field>
              <Field label="حداقل مبلغ برداشت">
                <Input type="number" value={policy.minWithdraw} onChange={(e) => setPolicy({ ...policy, minWithdraw: +e.target.value })} end={<span className="px-1 text-xs text-ink-3">تومان</span>} dir="ltr" />
              </Field>
              <div className="space-y-3 rounded-xl bg-surface-2 p-3 ring-1 ring-inset ring-line">
                <label className="flex items-center justify-between gap-2 text-sm">
                  بیعانه در لغو دیرهنگام به سالن برسد
                  <Switch checked={policy.lateKeeps} onChange={(v) => setPolicy({ ...policy, lateKeeps: v })} />
                </label>
                <label className="flex items-center justify-between gap-2 text-sm">
                  بیعانه در عدم حضور به سالن برسد
                  <Switch checked={policy.noShowKeeps} onChange={(v) => setPolicy({ ...policy, noShowKeeps: v })} />
                </label>
              </div>
            </div>
          </Card>

          {/* caps by tier */}
          <Card>
            <CardHeader icon={<ShieldCheck />} title="سقف کارمزد انواع سالن" subtitle={`کارمزد ${fa(policy.rate)}٪ مبلغ خدمات است و از سقف هر نوع بیشتر نمی‌شود`} />
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-y border-line bg-surface-2/70 text-xs text-ink-3">
                    <th className="px-5 py-2.5 text-right font-semibold">نوع سالن</th>
                    <th className="px-4 py-2.5 text-right font-semibold">سقف کارمزد</th>
                    <th className="px-4 py-2.5 text-right font-semibold">سقف از نوبت‌های بالای</th>
                    <th className="px-4 py-2.5 text-right font-semibold">وضعیت</th>
                    <th className="px-5 py-2.5" />
                  </tr>
                </thead>
                <tbody>
                  {([1, 2, 3] as Tier[]).map((tier) => (
                    <TierRows
                      key={tier}
                      tier={tier}
                      types={types.filter((t) => t.tier === tier)}
                      selected={simType}
                      editing={editing}
                      draft={draft}
                      setDraft={setDraft}
                      onPick={setSimType}
                      onEdit={(t) => {
                        setEditing(t.id);
                        setDraft({ cap: t.cap, highCap: t.highCap });
                      }}
                      onSave={(id) => {
                        setTypes((ts) => ts.map((t) => (t.id === id ? { ...t, ...draft } : t)));
                        setEditing(null);
                        toast({ title: "سقف کارمزد به‌روز شد", tone: "success" });
                      }}
                      onToggle={(id, v) => setTypes((ts) => ts.map((t) => (t.id === id ? { ...t, enabled: v } : t)))}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* simulator */}
        <Card className="h-fit xl:sticky xl:top-24">
          <CardHeader icon={<Calculator />} title="شبیه‌ساز مالی اینو" subtitle="سهم مشتری، سالن و اینو در هر سناریوی رزرو" />
          <div className="space-y-4 p-5">
            <Field label="نوع سالن">
              <Select value={simType} onChange={(e) => setSimType(e.target.value)}>
                {types.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} · پله {fa(t.tier)}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="مبلغ خدمات (تومان)">
              <Input type="number" value={amount} onChange={(e) => setAmount(Math.max(0, +e.target.value))} dir="ltr" />
            </Field>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  onClick={() => setAmount(p)}
                  className={cn("h-8 rounded-full px-3 text-xs font-semibold transition-colors", p === amount ? "bg-primary-500 text-white shadow-fancy" : "bg-surface shadow-ring hover:bg-surface-2")}
                >
                  {fa(p)}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <Badge tone="primary" dot={false}>
                بیعانه {fa(policy.deposit)}٪: {toman(Math.round((amount * policy.deposit) / 100))}
              </Badge>
              <Badge tone={bd.capped ? "warning" : "neutral"} dot={false}>
                {bd.capped ? `کارمزد به سقف رسید: ${toman(sel.cap)}` : `سقف: ${toman(sel.cap)}`}
              </Badge>
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold">سناریو</p>
              <div className="grid grid-cols-2 gap-1.5">
                {SCENARIOS.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => setScenario(s.value)}
                    className={cn(
                      "h-10 rounded-xl px-2 text-xs font-semibold transition-all",
                      scenario === s.value ? "bg-primary-50 text-primary-500 ring-2 ring-primary-500" : "bg-surface shadow-ring hover:bg-surface-2",
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-line pt-4">
              <p className="mb-3 font-bold">
                {SCENARIOS.find((s) => s.value === scenario)?.label} · {sel.name}
              </p>
              <FeeBreakdown b={bd} />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function TierRows({
  tier,
  types,
  selected,
  editing,
  draft,
  setDraft,
  onPick,
  onEdit,
  onSave,
  onToggle,
}: {
  tier: Tier;
  types: SalonType[];
  selected: string;
  editing: string | null;
  draft: { cap: number; highCap: number };
  setDraft: (d: { cap: number; highCap: number }) => void;
  onPick: (id: string) => void;
  onEdit: (t: SalonType) => void;
  onSave: (id: string) => void;
  onToggle: (id: string, v: boolean) => void;
}) {
  return (
    <>
      <tr>
        <td colSpan={5} className="bg-surface-2/40 px-5 py-2 text-xs font-bold text-ink-2">
          {TIERS[tier]}
        </td>
      </tr>
      {types.map((t) => {
        const isEdit = editing === t.id;
        return (
          <tr key={t.id} onClick={() => onPick(t.id)} className={cn("cursor-pointer border-b border-line transition-colors", selected === t.id ? "bg-primary-50" : "hover:bg-surface-2/60")}>
            <td className={cn("px-5 py-3 font-semibold", selected === t.id && "text-primary-500")}>{t.name}</td>
            <td className="px-4 py-3" onClick={(e) => isEdit && e.stopPropagation()}>
              {isEdit ? <Input type="number" value={draft.cap} onChange={(e) => setDraft({ ...draft, cap: +e.target.value })} className="h-8 w-28" dir="ltr" /> : <span className="font-bold">{fa(t.cap)}</span>}
            </td>
            <td className="px-4 py-3 text-ink-2" onClick={(e) => isEdit && e.stopPropagation()}>
              {isEdit ? <Input type="number" value={draft.highCap} onChange={(e) => setDraft({ ...draft, highCap: +e.target.value })} className="h-8 w-32" dir="ltr" /> : fa(t.highCap)}
            </td>
            <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
              <Switch checked={t.enabled} onChange={(v) => onToggle(t.id, v)} />
            </td>
            <td className="px-5 py-3 text-left" onClick={(e) => e.stopPropagation()}>
              {isEdit ? (
                <Button size="icon-sm" variant="primary" onClick={() => onSave(t.id)}>
                  <Check className="size-4" />
                </Button>
              ) : (
                <Button size="icon-sm" variant="ghost" onClick={() => onEdit(t)}>
                  <Pencil className="size-4" />
                </Button>
              )}
            </td>
          </tr>
        );
      })}
    </>
  );
}
