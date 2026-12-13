"use client";

import { motion } from "framer-motion";
import { Ban, CheckCircle2, Edit3, Eye, KeyRound, Monitor, Moon, Pencil, Plus, ScrollText, Shield, Smartphone, Sun, UserPlus, Wallet } from "@/components/icons";
import { useTheme } from "next-themes";
import { useState } from "react";
import { useMounted } from "@/lib/hooks";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/kit";
import { Avatar, Switch } from "@/components/ui/misc";
import { Modal, useToast } from "@/components/ui/overlay";
import { Segmented } from "@/components/ui/segmented";
import { ADMINS, AUDIT, NOW, ROLES } from "@/lib/data";
import { ADMIN_CREDENTIALS } from "@/lib/auth";
import { ago } from "@/lib/format";
import { cn } from "@/lib/cn";

type Tab = "general" | "admins" | "security" | "audit" | "appearance";
function AuditIcon({ kind }: { kind: string }) {
  const c = "size-3.5";
  if (kind === "approve") return <CheckCircle2 className={c} />;
  if (kind === "pay") return <Wallet className={c} />;
  if (kind === "block") return <Ban className={c} />;
  if (kind === "hide") return <Eye className={c} />;
  return <Edit3 className={c} />;
}

function Toggle({ title, desc, checked, onChange }: { title: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-xs text-ink-3">{desc}</p>
      </div>
      <Switch checked={checked} onChange={onChange} />
    </div>
  );
}

export default function SettingsPage() {
  const toast = useToast();
  const [tab, setTab] = useState<Tab>("general");
  const [admins, setAdmins] = useState(ADMINS);
  const [invite, setInvite] = useState(false);
  const [inv, setInv] = useState({ name: "", email: "", role: ROLES[1].name });
  const [cfg, setCfg] = useState({ maintenance: false, signup: true, manualBooking: true, autoApprove: false, sms: true, twofa: true, ipLock: false });
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const tg = (k: keyof typeof cfg) => ({ checked: cfg[k], onChange: (v: boolean) => setCfg({ ...cfg, [k]: v }) });

  return (
    <div>
      <PageHeader title="تنظیمات" desc="پیکربندی پلتفرم، مدیران و امنیت" />
      <Segmented
        value={tab}
        onChange={setTab}
        className="mb-4 max-w-full overflow-x-auto"
        options={[
          { value: "general", label: "عمومی" },
          { value: "admins", label: "مدیران و نقش‌ها" },
          { value: "security", label: "امنیت" },
          { value: "audit", label: "لاگ فعالیت" },
          { value: "appearance", label: "ظاهر" },
        ]}
      />

      {/* new tab renders straight away (no waiting on the old tab's exit), with a short blur-in */}
      <motion.div key={tab} initial={{ opacity: 0, y: 6, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}>
          {tab === "general" && (
            <div className="grid gap-4 xl:grid-cols-2">
              <Card>
                <CardHeader title="اطلاعات پلتفرم" />
                <div className="grid gap-4 p-5 sm:grid-cols-2">
                  <Field label="نام برند">
                    <Input defaultValue="اینو" />
                  </Field>
                  <Field label="تلفن پشتیبانی">
                    <Input defaultValue="۰۲۱-۹۱۰۰۴۶۰۰" />
                  </Field>
                  <Field label="ایمیل پشتیبانی">
                    <Input defaultValue="support@ino.app" dir="ltr" />
                  </Field>
                  <Field label="زبان پیش‌فرض">
                    <Select defaultValue="fa">
                      <option value="fa">فارسی</option>
                      <option value="en">English</option>
                      <option value="tr">Türkçe</option>
                    </Select>
                  </Field>
                  <Field label="متن «درباره اینو»" className="sm:col-span-2">
                    <Textarea defaultValue="اینو پلتفرم رزرو آنلاین سالن‌های زیبایی است؛ همه سالن‌ها در یک‌جا، نزدیک شما، با انتخابی مطمئن و رزرو در چند ثانیه." />
                  </Field>
                </div>
                <div className="flex justify-end border-t border-line p-4">
                  <Button variant="primary" onClick={() => toast({ title: "تنظیمات ذخیره شد", tone: "success" })}>
                    ذخیره تغییرات
                  </Button>
                </div>
              </Card>
              <div className="space-y-4">
                <Card className="px-5">
                  <div className="divide-y divide-line">
                    <Toggle {...tg("maintenance")} title="حالت تعمیر و نگهداری" desc="اپ مشتری و سالن پیام «در حال به‌روزرسانی» نمایش می‌دهند" />
                    <Toggle {...tg("signup")} title="ثبت‌نام کاربران جدید" desc="امکان ساخت حساب جدید در اپ مشتری" />
                    <Toggle {...tg("manualBooking")} title="رزرو دستی توسط متخصص" desc="ثبت نوبت برای مشتری حضوری از تقویم پنل کارکنان" />
                    <Toggle {...tg("autoApprove")} title="تأیید خودکار شعبه جدید" desc="شعبه‌های سالن‌های تأییدشده بدون بررسی فعال شوند" />
                    <Toggle {...tg("sms")} title="پیامک یادآوری نوبت" desc="۲ ساعت قبل از نوبت برای مشتری ارسال شود" />
                  </div>
                </Card>
                <Card>
                  <CardHeader title="نسخه اپلیکیشن‌ها" subtitle="حداقل نسخه مجاز برای اجبار به به‌روزرسانی" />
                  <div className="grid grid-cols-2 gap-3 p-5">
                    {[
                      ["اپ مشتری · اندروید", "2.4.0"],
                      ["اپ مشتری · iOS", "2.4.0"],
                      ["پنل کارکنان · اندروید", "1.9.2"],
                      ["پنل کارکنان · iOS", "1.9.1"],
                    ].map(([l, v]) => (
                      <Field key={l} label={l}>
                        <Input defaultValue={v} dir="ltr" />
                      </Field>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {tab === "admins" && (
            <div className="grid gap-4 xl:grid-cols-[1fr_380px]">
              <Card>
                <CardHeader
                  title="مدیران پنل"
                  action={
                    <Button size="sm" variant="primary" onClick={() => setInvite(true)}>
                      <UserPlus className="size-4" /> دعوت مدیر
                    </Button>
                  }
                />
                <div className="mt-3 divide-y divide-line">
                  {admins.map((a) => (
                    <div key={a.id} className="flex items-center gap-3 px-5 py-3">
                      <Avatar name={a.name} hue={a.hue} size={40} />
                      <div className="min-w-0 flex-1">
                        <p className="font-bold">{a.name}</p>
                        <p className="text-xs text-ink-3" dir="ltr">
                          {a.email}
                        </p>
                      </div>
                      <Badge tone={a.role === "سوپر ادمین" ? "primary" : "neutral"}>{a.role}</Badge>
                      <span className="hidden w-28 text-left text-xs text-ink-3 sm:block">{a.status === "invited" ? "دعوت ارسال شد" : ago(a.lastSeen, NOW)}</span>
                      <Button size="icon-sm" variant="ghost">
                        <Pencil className="size-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
              <Card>
                <CardHeader title="نقش‌ها و دسترسی‌ها" action={<Button size="icon-sm" variant="ghost"><Plus className="size-4" /></Button>} />
                <div className="space-y-2 p-5">
                  {ROLES.map((r) => (
                    <div key={r.name} className="rounded-xl p-3 ring-1 ring-inset ring-line">
                      <p className="flex items-center gap-2 font-semibold">
                        <Shield className="size-4 text-primary-500" /> {r.name}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {r.perms.map((p) => (
                          <Badge key={p} tone="neutral" dot={false}>
                            {p}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {tab === "security" && (
            <div className="grid gap-4 xl:grid-cols-2">
              <Card className="px-5">
                <div className="divide-y divide-line">
                  <Toggle {...tg("twofa")} title="تأیید دومرحله‌ای مدیران" desc="کد یکبار مصرف هنگام ورود به پنل" />
                  <Toggle {...tg("ipLock")} title="محدودیت IP" desc="ورود فقط از شبکه دفتر اینو" />
                  <div className="py-4">
                    <Field label="خروج خودکار پس از عدم فعالیت">
                      <Select defaultValue="60">
                        <option value="15">۱۵ دقیقه</option>
                        <option value="60">۱ ساعت</option>
                        <option value="480">۸ ساعت</option>
                      </Select>
                    </Field>
                  </div>
                </div>
              </Card>
              <Card>
                <CardHeader icon={<KeyRound />} title="حساب ورود فعلی" subtitle="ورود موقت تا اتصال بک‌اند به صورت ثابت تعریف شده است" />
                <div className="space-y-3 p-5">
                  <div className="flex items-center justify-between rounded-xl bg-surface-2 px-4 py-3 ring-1 ring-inset ring-line">
                    <span className="text-sm text-ink-2">نام کاربری</span>
                    <span className="font-mono font-bold" dir="ltr">
                      {ADMIN_CREDENTIALS.username}
                    </span>
                  </div>
                  <div className="rounded-xl bg-caution-soft p-3 text-xs leading-6 text-caution-ink ring-1 ring-inset ring-caution/25">
                    رمز عبور در فایل <span className="font-mono" dir="ltr">src/lib/auth.ts</span> تعریف شده است. پس از اتصال API، این حساب حذف و ورود از سرور انجام می‌شود.
                  </div>
                  <p className="pt-2 text-sm font-semibold">نشست‌های فعال</p>
                  {[
                    { d: "Chrome · Windows", ip: "۱۸۵٫۱۲٫۴۴٫۱۰", now: true, icon: Monitor },
                    { d: "Safari · iPhone", ip: "۵٫۱۲۰٫۹۸٫۳", now: false, icon: Smartphone },
                  ].map((s) => (
                    <div key={s.d} className="flex items-center gap-3 rounded-xl px-3 py-2.5 ring-1 ring-inset ring-line">
                      <s.icon className="size-4 text-ink-3" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold" dir="ltr">
                          {s.d}
                        </p>
                        <p className="text-xs text-ink-3">IP: {s.ip}</p>
                      </div>
                      {s.now ? <Badge tone="success">این دستگاه</Badge> : <Button size="xs" variant="secondary" className="text-error">خروج</Button>}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {tab === "audit" && (
            <Card>
              <CardHeader icon={<ScrollText />} title="لاگ فعالیت مدیران" subtitle="همه تغییرات حساس ثبت می‌شوند" />
              <ol className="relative mx-5 my-5 space-y-5 border-r border-line pr-6">
                {[...AUDIT, ...AUDIT.map((a) => ({ ...a, at: a.at - 2 * 86400000 }))].map((a, i) => {
                  return (
                    <motion.li key={i} className="relative" initial={{ opacity: 0, x: -10, filter: "blur(6px)" }} animate={{ opacity: 1, x: 0, filter: "blur(0px)" }} transition={{ delay: i * 0.04 }}>
                      <span className="absolute -right-[38px] grid size-7 place-items-center rounded-full bg-surface text-primary-500 shadow-ring">
                        <AuditIcon kind={a.kind} />
                      </span>
                      <p className="text-sm">
                        <b>{a.who}</b> {a.what}
                      </p>
                      <p className="text-xs text-ink-3">{ago(a.at, NOW)}</p>
                    </motion.li>
                  );
                })}
              </ol>
            </Card>
          )}

          {tab === "appearance" && (
            <Card className="p-5">
              <p className="mb-4 font-bold">تم پنل</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { v: "light", l: "روشن", i: Sun },
                  { v: "dark", l: "تیره", i: Moon },
                  { v: "system", l: "هماهنگ با سیستم", i: Monitor },
                ].map((t) => (
                  <button
                    key={t.v}
                    onClick={() => setTheme(t.v)}
                    className={cn("overflow-hidden rounded-2xl text-right ring-1 ring-line transition-all", mounted && theme === t.v ? "ring-2 ring-primary-500" : "hover:ring-line-strong")}
                  >
                    <div className={cn("flex h-28 gap-2 p-3", t.v === "dark" ? "bg-[#09090c]" : t.v === "light" ? "bg-[#f4f4f6]" : "bg-gradient-to-l from-[#09090c] from-50% to-[#f4f4f6] to-50%")}>
                      <div className={cn("w-1/4 rounded-lg", t.v === "dark" ? "bg-[#111116]" : "bg-white")} />
                      <div className="flex-1 space-y-2">
                        <div className={cn("h-3 w-1/2 rounded", t.v === "dark" ? "bg-[#22222a]" : "bg-[#ebebeb]")} />
                        <div className="h-10 rounded-lg bg-[#694ffd]/80" />
                      </div>
                    </div>
                    <p className="flex items-center gap-2 bg-surface p-3 text-sm font-semibold">
                      <t.i className="size-4" /> {t.l}
                    </p>
                  </button>
                ))}
              </div>
            </Card>
          )}
      </motion.div>

      <Modal
        open={invite}
        onClose={() => setInvite(false)}
        icon={<UserPlus />}
        title="دعوت مدیر جدید"
        desc="لینک فعال‌سازی به ایمیل ارسال می‌شود."
        footer={
          <>
            <Button onClick={() => setInvite(false)}>انصراف</Button>
            <Button
              variant="primary"
              disabled={!inv.name || !inv.email}
              onClick={() => {
                setAdmins((a) => [...a, { id: `A-${a.length + 1}`, name: inv.name, email: inv.email, role: inv.role, status: "invited", lastSeen: 0, hue: 90 }]);
                setInvite(false);
                setInv({ name: "", email: "", role: ROLES[1].name });
                toast({ title: "دعوت‌نامه ارسال شد", tone: "success" });
              }}
            >
              ارسال دعوت
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <Field label="نام">
            <Input value={inv.name} onChange={(e) => setInv({ ...inv, name: e.target.value })} />
          </Field>
          <Field label="ایمیل">
            <Input value={inv.email} onChange={(e) => setInv({ ...inv, email: e.target.value })} dir="ltr" />
          </Field>
          <Field label="نقش">
            <Select value={inv.role} onChange={(e) => setInv({ ...inv, role: e.target.value })}>
              {ROLES.map((r) => (
                <option key={r.name}>{r.name}</option>
              ))}
            </Select>
          </Field>
        </div>
      </Modal>
    </div>
  );
}
