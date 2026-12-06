import { POLICY, typeById } from "./data";

export type Scenario = "completed" | "cancel_on_time" | "cancel_late" | "no_show" | "cancel_salon" | "rejected";

export const SCENARIOS: { value: Scenario; label: string }[] = [
  { value: "completed", label: "انجام‌شده" },
  { value: "cancel_late", label: "لغو دیرهنگام مشتری" },
  { value: "no_show", label: "عدم حضور مشتری" },
  { value: "cancel_on_time", label: "لغو به‌موقع مشتری" },
  { value: "cancel_salon", label: "لغو توسط سالن" },
  { value: "rejected", label: "رد توسط سالن" },
];

export type Breakdown = {
  amount: number;
  deposit: number;
  paidInSalon: number;
  refund: number;
  fee: number;
  salonWallet: number;
  salonTotal: number;
  customerCost: number;
  capped: boolean;
  explain: string;
};

/** Ino money flow per scenario — same rules as the «شبیه‌ساز مالی اینو» in Figma */
export function simulate(amount: number, typeId: string, s: Scenario, rate = POLICY.commissionRate, depositRate = POLICY.depositRate, capOverride?: number): Breakdown {
  const t = typeById(typeId);
  const cap = capOverride ?? t.cap;
  const deposit = Math.round(amount * depositRate);
  const f = (base: number) => Math.min(Math.round(base * rate), cap);
  switch (s) {
    case "completed": {
      const fee = f(amount);
      return {
        amount,
        deposit,
        paidInSalon: amount - deposit,
        refund: 0,
        fee,
        salonWallet: deposit - fee,
        salonTotal: amount - fee,
        customerCost: amount,
        capped: amount * rate > cap,
        explain: `مشتری ${fmt(amount - deposit)} تومان را در سالن پرداخت می‌کند. بعد از انجام نوبت، کارمزد اینو از بیعانه کم و ${fmt(deposit - fee)} تومان به کیف پول سالن واریز می‌شود.${amount * rate > cap ? ` چون ${fmt(Math.round(rate * 100))}٪ این نوبت از سقف «${t.name}» بیشتر است، کارمزد روی ${fmt(cap)} تومان ثابت می‌ماند.` : ""}`,
      };
    }
    case "cancel_late":
    case "no_show": {
      const fee = f(deposit);
      return {
        amount,
        deposit,
        paidInSalon: 0,
        refund: 0,
        fee,
        salonWallet: deposit - fee,
        salonTotal: deposit - fee,
        customerCost: deposit,
        capped: false,
        explain: `${s === "no_show" ? "مشتری سر نوبت حاضر نشد" : `مشتری کمتر از ${fmt(POLICY.freeCancelHours)} ساعت قبل لغو کرد`}؛ بیعانه بازگردانده نمی‌شود و پس از کسر کارمزد به سالن می‌رسد.`,
      };
    }
    case "cancel_on_time":
      return { amount, deposit, paidInSalon: 0, refund: deposit, fee: 0, salonWallet: 0, salonTotal: 0, customerCost: 0, capped: false, explain: "لغو در بازه مجاز انجام شد؛ کل بیعانه به کیف پول مشتری برمی‌گردد و کارمزدی دریافت نمی‌شود." };
    case "cancel_salon":
    case "rejected":
      return { amount, deposit, paidInSalon: 0, refund: deposit, fee: 0, salonWallet: 0, salonTotal: 0, customerCost: 0, capped: false, explain: "لغو یا رد از طرف سالن بوده؛ کل بیعانه به کیف پول مشتری برمی‌گردد. این مورد در امتیاز قابل‌اعتماد بودن سالن ثبت می‌شود." };
  }
}

const fmt = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

export const statusToScenario: Record<string, Scenario> = {
  completed: "completed",
  reserved: "completed",
  cancelled_customer: "cancel_on_time",
  cancelled_customer_late: "cancel_late",
  cancelled_salon: "cancel_salon",
  rejected: "rejected",
  no_show: "no_show",
};
