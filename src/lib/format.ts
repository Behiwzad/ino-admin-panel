import { NOW } from "./data";

const nf = new Intl.NumberFormat("fa-IR");
const nf1 = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 });

export const fa = (n: number) => nf.format(Math.round(n));
export const fa1 = (n: number) => nf1.format(n);
export const toman = (n: number) => `${fa(n)} تومان`;
export const pct = (n: number, digits = 1) =>
  `${new Intl.NumberFormat("fa-IR", { maximumFractionDigits: digits }).format(n)}٪`;

/** 12,400,000 → «۱۲٫۴ میلیون» */
export function compact(n: number) {
  const a = Math.abs(n);
  if (a >= 1_000_000_000) return `${fa1(n / 1_000_000_000)} میلیارد`;
  if (a >= 1_000_000) return `${fa1(n / 1_000_000)} میلیون`;
  if (a >= 1_000) return `${fa1(n / 1_000)} هزار`;
  return fa(n);
}

export const toFaDigits = (s: string | number) =>
  String(s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

const TZ = "Asia/Tehran";
const dFull = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric", timeZone: TZ });
const dShort = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { month: "short", day: "numeric", timeZone: TZ });
const dTime = new Intl.DateTimeFormat("fa-IR", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: TZ });
const dWeek = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { weekday: "long", timeZone: TZ });
const dWeekShort = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { weekday: "short", timeZone: TZ });
const dMonth = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { month: "long", timeZone: TZ });

export const date = (d: Date | number) => dFull.format(d);
export const dateShort = (d: Date | number) => dShort.format(d);
export const time = (d: Date | number) => dTime.format(d);
export const weekday = (d: Date | number) => dWeek.format(d);
export const weekdayShort = (d: Date | number) => dWeekShort.format(d);
export const monthName = (d: Date | number) => dMonth.format(d);
export const dateTime = (d: Date | number) => `${dShort.format(d)} · ${dTime.format(d)}`;

/* Mock data is anchored to NOW; switch the default to Date.now() (inside an effect) once data is live */
export function ago(d: Date | number, now = NOW) {
  const s = Math.max(1, Math.round((now - +d) / 1000));
  if (s < 60) return "همین الان";
  const m = Math.round(s / 60);
  if (m < 60) return `${fa(m)} دقیقه پیش`;
  const h = Math.round(m / 60);
  if (h < 24) return `${fa(h)} ساعت پیش`;
  const day = Math.round(h / 24);
  if (day < 30) return `${fa(day)} روز پیش`;
  return dateShort(d);
}

export const maskCard = (c: string) => toFaDigits(`${c.slice(0, 4)} •••• •••• ${c.slice(-4)}`);
export const phone = (p: string) => toFaDigits(p.replace(/(\d{4})(\d{3})(\d{4})/, "$1 $2 $3"));
