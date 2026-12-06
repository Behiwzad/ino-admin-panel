/* Mock data for the Ino admin panel. Deterministic (seeded) so SSR and the
   browser render the same values. Replace with API calls when the backend lands. */

export const NOW = new Date("2026-12-06T10:30:00+03:30").getTime();
const DAY = 86_400_000;

let seed = 1405;
const rnd = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const ri = (a: number, b: number) => Math.floor(a + rnd() * (b - a + 1));
const pick = <T,>(arr: readonly T[]) => arr[Math.floor(rnd() * arr.length)];
const weighted = <T extends string>(w: Record<T, number>): T => {
  const total = Object.values<number>(w).reduce((a, b) => a + b, 0);
  let r = rnd() * total;
  for (const [k, v] of Object.entries<number>(w)) {
    r -= v;
    if (r <= 0) return k as T;
  }
  return Object.keys(w)[0] as T;
};
const round = (n: number, step = 5000) => Math.round(n / step) * step;
const digits = (n: number) => Array.from({ length: n }, () => ri(0, 9)).join("");

/* ─────────── Catalog ─────────── */

export type Tier = 1 | 2 | 3;
export type SalonType = {
  id: string;
  name: string;
  tier: Tier;
  cap: number; // سقف کارمزد
  highCap: number; // سقف از نوبت‌های بالای
  enabled: boolean;
};

export const TIERS: Record<Tier, string> = {
  1: "پله ۱ · پرتکرار و ارزان",
  2: "پله ۲ · زیبایی و آرامش",
  3: "پله ۳ · تخصصی و درمانی",
};

export const SALON_TYPES: SalonType[] = [
  { id: "barber", name: "آرایشگاه مردانه", tier: 1, cap: 15000, highCap: 300000, enabled: true },
  { id: "gym", name: "باشگاه ورزشی", tier: 1, cap: 15000, highCap: 300000, enabled: true },
  { id: "pet", name: "خدمات حیوانات خانگی", tier: 1, cap: 20000, highCap: 400000, enabled: true },
  { id: "nail", name: "سالن ناخن", tier: 2, cap: 25000, highCap: 500000, enabled: true },
  { id: "hair", name: "سالن مو", tier: 2, cap: 30000, highCap: 600000, enabled: true },
  { id: "beauty", name: "سالن زیبایی", tier: 2, cap: 30000, highCap: 600000, enabled: true },
  { id: "massage", name: "مرکز ماساژ", tier: 2, cap: 35000, highCap: 700000, enabled: true },
  { id: "skin", name: "مراقبت پوست", tier: 2, cap: 40000, highCap: 800000, enabled: true },
  { id: "spa", name: "اسپا و سونا", tier: 2, cap: 40000, highCap: 800000, enabled: true },
  { id: "laser", name: "مرکز لیزر", tier: 3, cap: 50000, highCap: 1000000, enabled: true },
  { id: "physio", name: "فیزیوتراپی", tier: 3, cap: 50000, highCap: 1000000, enabled: true },
  { id: "dental", name: "دندانپزشکی", tier: 3, cap: 60000, highCap: 1200000, enabled: false },
];
export const typeById = (id: string) => SALON_TYPES.find((t) => t.id === id)!;

export const POLICY = {
  commissionRate: 0.05,
  depositRate: 0.1,
  freeCancelHours: 24,
  lateCancelKeepsDeposit: true,
  noShowKeepsDeposit: true,
  settlementCycle: "هفتگی",
  minWithdraw: 200000,
};

export const SERVICES: Record<string, { name: string; price: [number, number]; mins: number }[]> = {
  barber: [
    { name: "اصلاح مو", price: [150000, 350000], mins: 30 },
    { name: "اصلاح ریش", price: [80000, 150000], mins: 20 },
    { name: "فید", price: [200000, 400000], mins: 45 },
  ],
  gym: [{ name: "جلسه تمرین خصوصی", price: [250000, 600000], mins: 60 }],
  pet: [
    { name: "شست‌وشوی حیوان", price: [300000, 700000], mins: 60 },
    { name: "اصلاح موی حیوان", price: [400000, 900000], mins: 75 },
  ],
  nail: [
    { name: "کاشت ناخن", price: [600000, 1200000], mins: 120 },
    { name: "مانیکور", price: [250000, 450000], mins: 45 },
    { name: "ژلیش", price: [350000, 600000], mins: 60 },
  ],
  hair: [
    { name: "رنگ ریشه", price: [700000, 1500000], mins: 90 },
    { name: "براشینگ", price: [250000, 450000], mins: 45 },
    { name: "مش و بالیاژ", price: [2500000, 6000000], mins: 240 },
    { name: "کراتین مو", price: [2000000, 4500000], mins: 180 },
  ],
  beauty: [
    { name: "میکاپ", price: [1500000, 3500000], mins: 120 },
    { name: "اصلاح ابرو", price: [150000, 300000], mins: 30 },
    { name: "لیفت مژه", price: [600000, 1100000], mins: 60 },
  ],
  massage: [{ name: "ماساژ ریلکسی", price: [700000, 1400000], mins: 60 }],
  skin: [
    { name: "پاکسازی پوست", price: [600000, 1300000], mins: 75 },
    { name: "هیدروفیشیال", price: [1200000, 2200000], mins: 60 },
  ],
  spa: [{ name: "پکیج اسپا", price: [1500000, 3000000], mins: 120 }],
  laser: [{ name: "لیزر موهای زائد", price: [800000, 2500000], mins: 45 }],
  physio: [{ name: "جلسه فیزیوتراپی", price: [500000, 900000], mins: 50 }],
  dental: [{ name: "جرم‌گیری", price: [800000, 1500000], mins: 40 }],
};

export const CITIES = [
  { name: "تهران", districts: ["سعادت‌آباد", "ونک", "پونک", "تجریش", "نیاوران", "جردن", "پاسداران"], w: 40 },
  { name: "تبریز", districts: ["ولیعصر", "آبرسان", "باغمیشه", "رشدیه"], w: 14 },
  { name: "اصفهان", districts: ["جلفا", "چهارباغ", "شیخ صدوق", "نظر"], w: 13 },
  { name: "شیراز", districts: ["معالی‌آباد", "قصردشت", "زرهی"], w: 10 },
  { name: "مشهد", districts: ["سجاد", "احمدآباد", "وکیل‌آباد"], w: 11 },
  { name: "کرج", districts: ["گوهردشت", "عظیمیه", "جهانشهر", "مهرشهر", "فردیس"], w: 12 },
] as const;
const pickCity = () => {
  const c = CITIES[+weighted(Object.fromEntries(CITIES.map((c, i) => [i, c.w])) as Record<string, number>)];
  return { city: c.name, district: pick(c.districts) };
};

const FEMALE = ["سارا", "مهسا", "نازنین", "الناز", "ترانه", "یاسمن", "کیانا", "نگار", "مریم", "زهرا", "نسترن", "آیدا", "پریسا", "فاطمه", "شیوا", "هستی", "رها", "ملیکا", "بهاره", "سمیرا", "ستاره", "دینا"];
const MALE = ["علی", "رضا", "امیر", "محمد", "حسین", "آرش", "بهزاد", "کیان", "سینا", "پویا", "مهدی", "نیما", "فرهاد", "میلاد"];
const LAST = ["محمدی", "احمدی", "رضایی", "کریمی", "موسوی", "مرادی", "عباسی", "علوی", "حسینی", "صادقی", "نوری", "کاظمی", "جعفری", "رحیمی", "قاسمی", "زمانی", "شریفی", "اکبری", "یزدانی", "فرهادی", "نجفی"];
const person = (g?: "f" | "m") => {
  const gender = g ?? (rnd() < 0.78 ? "f" : "m");
  return { name: `${pick(gender === "f" ? FEMALE : MALE)} ${pick(LAST)}`, gender };
};
const mobile = () => `09${pick(["12", "19", "35", "36", "01", "10", "21"])}${digits(7)}`;

const SALON_PREFIX: Record<string, string[]> = {
  barber: ["آرایشگاه مردانه جنتلمن", "باربرشاپ کلاسیک", "آرایشگاه مردانه استایل", "باربر هاوس"],
  gym: ["باشگاه پرفکت بادی", "باشگاه آتنا", "فیت‌لند"],
  pet: ["پت‌کر مهربان", "دنیای پت"],
  nail: ["سالن ناخن نیلی", "نیل‌بار رز", "استودیو ناخن ماهی"],
  hair: ["سالن مو رویال", "هیر استودیو آنا", "سالن مو گیسو"],
  beauty: ["سالن زیبایی آریا", "سالن زیبایی رویال", "سالن زیبایی مهرو", "سالن زیبایی ترمه", "بیوتی لانژ نیکا"],
  massage: ["مرکز ماساژ آرامش", "ماساژ هوم"],
  skin: ["کلینیک پوست رز", "اسکین‌کر لوتوس"],
  spa: ["اسپا آبی", "اسپا نارسیس"],
  laser: ["مرکز لیزر پرنیان", "لیزر کلینیک سپید"],
  physio: ["فیزیوتراپی حرکت", "کلینیک توان"],
  dental: ["دندانپزشکی لبخند"],
};

/* ─────────── Salons ─────────── */

export type SalonStatus = "active" | "in_review" | "needs_changes" | "rejected" | "suspended";
export type Salon = {
  id: string;
  name: string;
  branch: string;
  typeId: string;
  city: string;
  district: string;
  owner: string;
  ownerPhone: string;
  status: SalonStatus;
  rating: number;
  reviews: number;
  experts: number;
  services: number;
  branches: number;
  bookings30: number;
  gmv30: number;
  wallet: number;
  completion: number;
  createdAt: number;
  hue: number;
  featured: boolean;
  hours: string;
};

const salonStatusW = { active: 78, in_review: 7, needs_changes: 4, rejected: 4, suspended: 3 } as const;
export const SALONS: Salon[] = Array.from({ length: 64 }, (_, i) => {
  const typeId = weighted({ beauty: 22, hair: 16, barber: 16, nail: 12, skin: 8, massage: 5, spa: 4, laser: 6, pet: 3, gym: 3, physio: 3, dental: 2 });
  const loc = pickCity();
  const status: SalonStatus = i < 6 ? "active" : weighted(salonStatusW);
  const active = status === "active";
  const bookings30 = active ? ri(40, 420) : status === "suspended" ? ri(0, 20) : 0;
  const avg = (SERVICES[typeId][0].price[0] + SERVICES[typeId][0].price[1]) / 2;
  const owner = person(typeId === "barber" ? "m" : undefined);
  return {
    id: `S-${1040 + i}`,
    name: pick(SALON_PREFIX[typeId]),
    branch: `شعبه ${loc.district}`,
    typeId,
    ...loc,
    owner: owner.name,
    ownerPhone: mobile(),
    status,
    rating: active ? +(3.8 + rnd() * 1.2).toFixed(1) : 0,
    reviews: active ? ri(12, 640) : 0,
    experts: ri(1, 9),
    services: ri(4, 28),
    branches: rnd() < 0.18 ? ri(2, 4) : 1,
    bookings30,
    gmv30: round(bookings30 * avg * (0.85 + rnd() * 0.5), 10000),
    wallet: active ? round(ri(200000, 24000000), 10000) : 0,
    completion: active ? +(82 + rnd() * 16).toFixed(1) : 0,
    createdAt: NOW - ri(3, 520) * DAY,
    hue: ri(0, 360),
    featured: active && rnd() < 0.15,
    hours: pick(["۹:۰۰ تا ۲۰:۰۰", "۱۰:۰۰ تا ۲۱:۰۰", "۸:۳۰ تا ۱۹:۰۰", "۱۱:۰۰ تا ۲۲:۰۰"]),
  };
});
export const salonById = (id: string) => SALONS.find((s) => s.id === id);
export const salonLabel = (s: Salon) => `${s.name} ${s.branch}`;
const activeSalons = SALONS.filter((s) => s.status === "active");

/* ─────────── Experts / staff ─────────── */

export type StaffRole = "owner" | "expert" | "owner_expert";
export type ExpertStatus = "active" | "leave" | "inactive";
export type Expert = {
  id: string;
  name: string;
  phone: string;
  role: StaffRole;
  jobTitle: string;
  salonId: string;
  rating: number;
  completed: number;
  noShows: number;
  revenue30: number;
  status: ExpertStatus;
  joinedAt: number;
  hue: number;
  languages: string[];
};
const JOB: Record<string, string[]> = {
  barber: ["آرایشگر مردانه", "باربر"],
  hair: ["متخصص رنگ و مش", "کوتاهی و براشینگ", "متخصص کراتین"],
  beauty: ["میکاپ آرتیست", "متخصص ابرو و مژه", "متخصص رنگ و مش"],
  nail: ["متخصص کاشت ناخن", "مانیکوریست"],
  skin: ["کارشناس پوست"],
  massage: ["ماساژور"],
  spa: ["تراپیست اسپا"],
  laser: ["اپراتور لیزر"],
  physio: ["فیزیوتراپیست"],
  pet: ["آرایشگر حیوانات"],
  gym: ["مربی بدنسازی"],
  dental: ["دندانپزشک"],
};
export const EXPERTS: Expert[] = [];
SALONS.forEach((s) => {
  const n = Math.min(s.experts, 5);
  for (let k = 0; k < n; k++) {
    const p = person(s.typeId === "barber" ? "m" : undefined);
    EXPERTS.push({
      id: `E-${2100 + EXPERTS.length}`,
      name: k === 0 ? s.owner : p.name,
      phone: k === 0 ? s.ownerPhone : mobile(),
      role: k === 0 ? (rnd() < 0.55 ? "owner_expert" : "owner") : "expert",
      jobTitle: pick(JOB[s.typeId]),
      salonId: s.id,
      rating: s.status === "active" ? +(3.9 + rnd() * 1.1).toFixed(1) : 0,
      completed: s.status === "active" ? ri(8, 1850) : 0,
      noShows: ri(0, 14),
      revenue30: s.status === "active" ? round((s.gmv30 / n) * (0.6 + rnd() * 0.8), 10000) : 0,
      status: s.status !== "active" ? "inactive" : weighted({ active: 86, leave: 9, inactive: 5 }),
      joinedAt: s.createdAt + ri(0, 90) * DAY,
      hue: ri(0, 360),
      languages: rnd() < 0.3 ? ["فارسی", "انگلیسی"] : rnd() < 0.2 ? ["فارسی", "ترکی"] : ["فارسی"],
    });
  }
});
export const expertById = (id: string) => EXPERTS.find((e) => e.id === id);

/* ─────────── Customers ─────────── */

export type Customer = {
  id: string;
  name: string;
  phone: string;
  gender: "f" | "m";
  city: string;
  bookings: number;
  spent: number;
  wallet: number;
  cancels: number;
  noShows: number;
  status: "active" | "blocked";
  joinedAt: number;
  lastActive: number;
  hue: number;
  device: "android" | "ios" | "web";
  language: "fa" | "en" | "tr";
};
export const CUSTOMERS: Customer[] = Array.from({ length: 140 }, (_, i) => {
  const p = person();
  const bookings = ri(0, 38);
  return {
    id: `C-${50200 + i}`,
    name: p.name,
    phone: mobile(),
    gender: p.gender as "f" | "m",
    city: pickCity().city,
    bookings,
    spent: round(bookings * ri(300000, 1600000), 10000),
    wallet: rnd() < 0.4 ? round(ri(20000, 2500000), 5000) : 0,
    cancels: ri(0, Math.max(1, Math.floor(bookings / 5))),
    noShows: rnd() < 0.15 ? ri(1, 4) : 0,
    status: rnd() < 0.04 ? "blocked" : "active",
    joinedAt: NOW - ri(1, 480) * DAY,
    lastActive: NOW - ri(0, 60 * 24 * 40) * 60000,
    hue: ri(0, 360),
    device: weighted({ android: 62, ios: 31, web: 7 }),
    language: weighted({ fa: 90, en: 6, tr: 4 }),
  };
});
export const customerById = (id: string) => CUSTOMERS.find((c) => c.id === id);

/* ─────────── Bookings ─────────── */

export type BookingStatus =
  | "reserved"
  | "completed"
  | "cancelled_customer"
  | "cancelled_customer_late"
  | "cancelled_salon"
  | "rejected"
  | "no_show";
export type PaymentMethod = "online" | "salon" | "wallet";
export type Booking = {
  id: string;
  customerId: string;
  salonId: string;
  expertId: string;
  services: { name: string; price: number; mins: number }[];
  amount: number;
  discount: number;
  deposit: number;
  fee: number;
  payment: PaymentMethod;
  status: BookingStatus;
  createdAt: number;
  at: number;
  manual: boolean;
};

export function feeFor(amount: number, typeId: string) {
  return Math.min(Math.round(amount * POLICY.commissionRate), typeById(typeId).cap);
}

const salonExperts: Record<string, Expert[]> = {};
EXPERTS.forEach((e) => (salonExperts[e.salonId] ??= []).push(e));

export const BOOKINGS: Booking[] = Array.from({ length: 260 }, (_, i) => {
  const s = pick(activeSalons);
  const exp = pick(salonExperts[s.id]);
  const pool = SERVICES[s.typeId];
  const svcs = Array.from({ length: rnd() < 0.3 ? 2 : 1 }, () => {
    const sv = pick(pool);
    return { name: sv.name, price: round(ri(sv.price[0], sv.price[1]), 10000), mins: sv.mins };
  });
  const amount = svcs.reduce((a, b) => a + b.price, 0);
  // snap to salon hours (Tehran time, UTC+3:30): 09:00–20:45 in 15-minute steps
  const tehranMidnight = Math.floor((NOW + 3.5 * 3600000) / DAY) * DAY - 3.5 * 3600000;
  const at = tehranMidnight + ri(-30, 10) * DAY + (ri(9, 20) * 60 + pick([0, 15, 30, 45])) * 60000;
  const future = at > NOW;
  const status: BookingStatus = future
    ? weighted({ reserved: 88, cancelled_customer: 7, cancelled_salon: 3, rejected: 2 })
    : weighted({ completed: 78, cancelled_customer: 7, cancelled_customer_late: 4, cancelled_salon: 3, rejected: 2, no_show: 6 });
  const discount = rnd() < 0.12 ? round(amount * 0.1, 5000) : 0;
  const deposit = round((amount - discount) * POLICY.depositRate, 5000);
  const fee =
    status === "completed"
      ? feeFor(amount - discount, s.typeId)
      : status === "cancelled_customer_late" || status === "no_show"
        ? feeFor(deposit, s.typeId)
        : 0;
  return {
    id: `INO-${toCode(48210 + i)}`,
    customerId: pick(CUSTOMERS).id,
    salonId: s.id,
    expertId: exp.id,
    services: svcs,
    amount,
    discount,
    deposit,
    fee,
    payment: weighted({ online: 46, salon: 42, wallet: 12 }),
    status,
    createdAt: at - ri(1, 14) * DAY,
    at,
    manual: rnd() < 0.1,
  };
}).sort((a, b) => b.at - a.at);
function toCode(n: number) {
  return n.toString(36).toUpperCase();
}
export const bookingById = (id: string) => BOOKINGS.find((b) => b.id === id);

/* ─────────── Salon requests (approval queue) ─────────── */

export type RequestKind = "new_salon" | "new_branch" | "edit_info" | "join_salon";
export type RequestStatus = "in_review" | "needs_changes" | "approved" | "rejected" | "cancelled";
export type SalonRequest = {
  id: string;
  kind: RequestKind;
  salonName: string;
  typeId: string;
  city: string;
  district: string;
  applicant: string;
  phone: string;
  role: StaffRole;
  status: RequestStatus;
  submittedAt: number;
  hours: string;
  docs: { name: string; ok: boolean }[];
  note?: string;
  hue: number;
};
export const REQUESTS: SalonRequest[] = Array.from({ length: 34 }, (_, i) => {
  const typeId = pick(Object.keys(SERVICES));
  const loc = pickCity();
  const p = person();
  const status: RequestStatus = i < 9 ? "in_review" : weighted({ in_review: 3, needs_changes: 4, approved: 14, rejected: 4, cancelled: 2 });
  return {
    id: `R-${7300 + i}`,
    kind: i < 9 ? pick(["new_salon", "new_salon", "new_branch", "edit_info"] as const) : weighted({ new_salon: 6, new_branch: 3, edit_info: 3, join_salon: 2 }),
    salonName: `${pick(SALON_PREFIX[typeId])}`,
    typeId,
    ...loc,
    applicant: p.name,
    phone: mobile(),
    role: pick(["owner", "owner_expert"] as const),
    status,
    submittedAt: NOW - (i < 9 ? ri(1, 70) * 3600000 : ri(2, 60) * DAY),
    hours: "شنبه تا پنجشنبه · ۹:۰۰ تا ۲۰:۰۰",
    docs: [
      { name: "جواز کسب", ok: rnd() > 0.15 },
      { name: "کارت ملی مالک", ok: true },
      { name: "تصاویر محیط سالن", ok: rnd() > 0.2 },
    ],
    note: status === "needs_changes" ? "تصاویر محیط سالن واضح نیست؛ لطفاً تصاویر جدید بارگذاری کنید." : status === "rejected" ? "جواز کسب معتبر نیست." : undefined,
    hue: ri(0, 360),
  };
});

/* ─────────── Wallets, withdrawals & transactions ─────────── */

const BANKS = ["بانک ملت", "بانک ملی", "بانک سامان", "بانک پاسارگاد", "بانک تجارت", "بانک صادرات"];
export type WithdrawStatus = "requested" | "processing" | "paid" | "rejected";
export type Withdrawal = {
  id: string;
  salonId: string;
  amount: number;
  bank: string;
  card: string;
  sheba: string;
  status: WithdrawStatus;
  requestedAt: number;
  paidAt?: number;
  requestedBy: string;
};
export const WITHDRAWALS: Withdrawal[] = Array.from({ length: 42 }, (_, i) => {
  const s = pick(activeSalons);
  const status: WithdrawStatus = i < 8 ? "requested" : i < 11 ? "processing" : weighted({ paid: 88, rejected: 12 });
  const requestedAt = NOW - (i < 11 ? ri(1, 48) * 3600000 : ri(2, 70) * DAY);
  return {
    id: `W-${9100 + i}`,
    salonId: s.id,
    amount: round(ri(500000, 22000000), 50000),
    bank: pick(BANKS),
    card: `6037${digits(12)}`,
    sheba: `IR${digits(24)}`,
    status,
    requestedAt,
    paidAt: status === "paid" ? requestedAt + ri(1, 3) * DAY : undefined,
    requestedBy: s.owner,
  };
}).sort((a, b) => b.requestedAt - a.requestedAt);

export type TxType = "deposit" | "topup" | "refund" | "commission" | "withdrawal" | "settlement";
export type Tx = { id: string; type: TxType; amount: number; party: string; ref: string; at: number; status: "success" | "pending" | "failed"; gateway?: string };
export const TRANSACTIONS: Tx[] = Array.from({ length: 120 }, (_, i) => {
  const type = weighted<TxType>({ deposit: 34, commission: 26, topup: 14, refund: 10, withdrawal: 9, settlement: 7 });
  const s = pick(activeSalons);
  const c = pick(CUSTOMERS);
  const amount =
    type === "commission" ? round(ri(15000, 60000), 1000)
      : type === "withdrawal" ? round(ri(800000, 18000000), 50000)
        : type === "settlement" ? round(ri(400000, 6000000), 10000)
          : type === "topup" ? round(ri(100000, 3000000), 50000)
            : round(ri(30000, 600000), 5000);
  return {
    id: `T-${digits(8)}`,
    type,
    amount,
    party: type === "topup" || type === "refund" || type === "deposit" ? c.name : salonLabel(s),
    ref: digits(12),
    at: NOW - i * ri(20, 160) * 60000,
    status: weighted({ success: 92, pending: 5, failed: 3 }),
    gateway: type === "deposit" || type === "topup" ? pick(["زرین‌پال", "سامان کیش", "به‌پرداخت ملت"]) : undefined,
  };
});

/* ─────────── Reviews ─────────── */

export type ReviewStatus = "published" | "reported" | "hidden";
export type Review = { id: string; customer: string; salonId: string; expertId: string; rating: number; text: string; at: number; status: ReviewStatus; reportReason?: string; reportedBy?: string; service: string };
const GOOD = ["خیلی راضی بودم، کارشون عالیه و محیط تمیز و آرومی داره.", "رنگ دقیقاً همونی شد که می‌خواستم. ممنون از سارا جان.", "برخورد پرسنل فوق‌العاده بود، حتماً دوباره میام.", "سر وقت نوبتم انجام شد و نتیجه خیلی خوب بود.", "قیمت‌ها منصفانه و کیفیت کار بالاست."];
const MID = ["کار خوب بود ولی حدود نیم ساعت منتظر موندم.", "نتیجه قابل قبول بود، ولی انتظار بیشتری داشتم."];
const BAD = ["اصلاً راضی نبودم، رنگ موهام خراب شد.", "نوبتم رو بدون هماهنگی جابه‌جا کردن.", "رفتار پذیرش مناسب نبود."];
const REPORT = ["محتوای توهین‌آمیز", "اطلاعات نادرست", "تبلیغات یا اسپم", "نظر از طرف رقیب"];
export const REVIEWS: Review[] = Array.from({ length: 70 }, (_, i) => {
  const s = pick(activeSalons);
  const e = pick(salonExperts[s.id]);
  const rating = weighted({ 5: 52, 4: 26, 3: 10, 2: 6, 1: 6 } as Record<string, number>);
  const r = +rating;
  const status: ReviewStatus = i < 7 ? "reported" : weighted({ published: 92, hidden: 8 });
  return {
    id: `RV-${3300 + i}`,
    customer: person().name,
    salonId: s.id,
    expertId: e.id,
    rating: r,
    text: r >= 4 ? pick(GOOD) : r === 3 ? pick(MID) : pick(BAD),
    at: NOW - ri(1, 900) * 3600000,
    status,
    reportReason: status === "reported" ? pick(REPORT) : undefined,
    reportedBy: status === "reported" ? s.owner : undefined,
    service: pick(SERVICES[s.typeId]).name,
  };
}).sort((a, b) => b.at - a.at);

/* ─────────── Support tickets ─────────── */

export type TicketStatus = "open" | "pending" | "answered" | "closed";
export type Ticket = { id: string; subject: string; from: string; fromType: "customer" | "salon"; category: string; priority: "low" | "normal" | "high" | "urgent"; status: TicketStatus; at: number; messages: { from: "user" | "admin"; text: string; at: number }[]; hue: number };
const SUBJECTS: [string, string, string][] = [
  ["بیعانه برگشت داده نشد", "مالی", "نوبتم رو ۲ روز قبل لغو کردم ولی بیعانه به کیف پولم برنگشته."],
  ["مشکل در ورود با کد تایید", "حساب کاربری", "کد تایید پیامکی برام ارسال نمیشه."],
  ["درخواست تغییر شماره موبایل", "حساب کاربری", "شماره قبلیم از دسترس خارج شده، چطور تغییرش بدم؟"],
  ["برداشت وجه انجام نشد", "مالی", "سه روزه درخواست برداشت دادم ولی هنوز واریز نشده."],
  ["مشتری سر نوبت حاضر نشد", "رزرو", "مشتری نیومد، بیعانه چطور به ما می‌رسه؟"],
  ["سالن بسته بود", "رزرو", "رفتم سالن ولی بسته بود و کسی جواب نداد."],
  ["افزودن شعبه جدید", "سالن", "درخواست شعبه جدید ثبت کردم، کی بررسی میشه؟"],
  ["کد تخفیف اعمال نمی‌شود", "تخفیف", "کد تخفیف WELCOME رو میزنم ولی خطا میده."],
  ["گزارش نظر نامناسب", "نظرات", "یک نظر با محتوای توهین‌آمیز برای سالن ما ثبت شده."],
  ["حذف حساب کاربری", "حساب کاربری", "می‌خوام حسابم کامل حذف بشه."],
];
export const TICKETS: Ticket[] = Array.from({ length: 28 }, (_, i) => {
  const [subject, category, text] = pick(SUBJECTS);
  const salon = category === "سالن" || subject.includes("برداشت") || subject.includes("حاضر نشد") || subject.includes("نظر نامناسب");
  const at = NOW - ri(1, 400) * 3600000;
  const status: TicketStatus = i < 6 ? "open" : weighted({ open: 2, pending: 3, answered: 6, closed: 10 });
  const msgs: Ticket["messages"] = [{ from: "user", text, at }];
  if (status !== "open") msgs.push({ from: "admin", text: "سلام، وقت بخیر. درخواست شما بررسی شد و پیگیری لازم انجام شد. نتیجه را از همین‌جا اطلاع می‌دهیم.", at: at + ri(1, 5) * 3600000 });
  return {
    id: `TK-${1200 + i}`,
    subject,
    from: salon ? salonLabel(pick(activeSalons)) : person().name,
    fromType: (salon ? "salon" : "customer") as Ticket["fromType"],
    category,
    priority: i < 3 ? "urgent" : weighted({ low: 3, normal: 8, high: 3, urgent: 1 }),
    status,
    at,
    messages: msgs,
    hue: ri(0, 360),
  };
}).sort((a, b) => b.at - a.at);

/* ─────────── Discount codes ─────────── */

export type Discount = { code: string; title: string; kind: "percent" | "fixed"; value: number; maxDiscount: number; minOrder: number; used: number; limit: number; perUser: number; startsAt: number; endsAt: number; status: "active" | "scheduled" | "expired" | "paused"; scope: string; funded: "ino" | "salon" };
export const DISCOUNTS: Discount[] = [
  { code: "WELCOME", title: "خوش‌آمد اولین رزرو", kind: "percent", value: 20, maxDiscount: 150000, minOrder: 300000, used: 1840, limit: 5000, perUser: 1, startsAt: NOW - 90 * DAY, endsAt: NOW + 60 * DAY, status: "active", scope: "همه سالن‌ها", funded: "ino" },
  { code: "YALDA1405", title: "جشنواره شب یلدا", kind: "percent", value: 15, maxDiscount: 250000, minOrder: 500000, used: 0, limit: 3000, perUser: 2, startsAt: NOW + 12 * DAY, endsAt: NOW + 18 * DAY, status: "scheduled", scope: "سالن زیبایی، سالن مو", funded: "ino" },
  { code: "NAIL50", title: "تخفیف ثابت ناخن", kind: "fixed", value: 50000, maxDiscount: 50000, minOrder: 400000, used: 612, limit: 1000, perUser: 1, startsAt: NOW - 30 * DAY, endsAt: NOW + 5 * DAY, status: "active", scope: "سالن ناخن", funded: "salon" },
  { code: "BARBER10", title: "آقایان خوش‌تیپ", kind: "percent", value: 10, maxDiscount: 40000, minOrder: 150000, used: 980, limit: 1000, perUser: 3, startsAt: NOW - 50 * DAY, endsAt: NOW - 2 * DAY, status: "expired", scope: "آرایشگاه مردانه", funded: "ino" },
  { code: "SPA25", title: "روز آرامش", kind: "percent", value: 25, maxDiscount: 400000, minOrder: 1000000, used: 140, limit: 500, perUser: 1, startsAt: NOW - 10 * DAY, endsAt: NOW + 20 * DAY, status: "paused", scope: "اسپا و سونا، مرکز ماساژ", funded: "salon" },
  { code: "TABRIZ", title: "افتتاحیه تبریز", kind: "percent", value: 30, maxDiscount: 200000, minOrder: 200000, used: 455, limit: 2000, perUser: 1, startsAt: NOW - 20 * DAY, endsAt: NOW + 40 * DAY, status: "active", scope: "شهر تبریز", funded: "ino" },
];

/* ─────────── Notification campaigns ─────────── */

export type Campaign = { id: string; title: string; body: string; audience: string; channel: "push" | "sms" | "inapp"; sentAt: number; reach: number; opened: number; status: "sent" | "scheduled" | "draft" };
export const CAMPAIGNS: Campaign[] = [
  { id: "N-81", title: "یلدا نزدیکه ✨", body: "با کد YALDA1405 تا ۱۵٪ تخفیف بگیر.", audience: "همه مشتریان", channel: "push", sentAt: NOW + 11 * DAY, reach: 0, opened: 0, status: "scheduled" },
  { id: "N-80", title: "نوبت بعدیت رو رزرو کن", body: "یک ماه از آخرین رزروت گذشته؛ سالن محبوبت منتظرته.", audience: "مشتریان غیرفعال ۳۰ روز", channel: "push", sentAt: NOW - 2 * DAY, reach: 18420, opened: 3120, status: "sent" },
  { id: "N-79", title: "تسویه هفتگی انجام شد", body: "مبلغ کیف پول سالن شما واریز شد.", audience: "مالکان سالن", channel: "sms", sentAt: NOW - 4 * DAY, reach: 612, opened: 588, status: "sent" },
  { id: "N-78", title: "اینو به تبریز رسید", body: "بهترین سالن‌های تبریز حالا در اینو.", audience: "کاربران تبریز", channel: "inapp", sentAt: NOW - 9 * DAY, reach: 6400, opened: 2210, status: "sent" },
  { id: "N-77", title: "پروفایل حرفه‌ای‌ات رو کامل کن", body: "با نمونه‌کار بیشتر، رزرو بیشتری بگیر.", audience: "متخصصان بدون نمونه‌کار", channel: "push", sentAt: NOW - 15 * DAY, reach: 940, opened: 402, status: "sent" },
  { id: "N-76", title: "پیش‌نویس: کمپین ولنتاین", body: "—", audience: "همه مشتریان", channel: "push", sentAt: NOW, reach: 0, opened: 0, status: "draft" },
];

/* ─────────── Admins & audit log ─────────── */

export const ADMINS = [
  { id: "A-1", name: "مدیر ارشد", email: "admin@ino.app", role: "سوپر ادمین", status: "active", lastSeen: NOW - 5 * 60000, hue: 255 },
  { id: "A-2", name: "نگار احمدی", email: "negar@ino.app", role: "پشتیبانی", status: "active", lastSeen: NOW - 50 * 60000, hue: 320 },
  { id: "A-3", name: "آرش کریمی", email: "arash@ino.app", role: "مالی", status: "active", lastSeen: NOW - 3 * 3600000, hue: 140 },
  { id: "A-4", name: "مریم موسوی", email: "maryam@ino.app", role: "بررسی سالن‌ها", status: "active", lastSeen: NOW - 26 * 3600000, hue: 30 },
  { id: "A-5", name: "پویا نوری", email: "pouya@ino.app", role: "مارکتینگ", status: "invited", lastSeen: 0, hue: 200 },
];
export const ROLES = [
  { name: "سوپر ادمین", perms: ["همه دسترسی‌ها"] },
  { name: "بررسی سالن‌ها", perms: ["سالن‌ها", "درخواست‌ها", "متخصصان"] },
  { name: "مالی", perms: ["تراکنش‌ها", "برداشت‌ها", "کارمزد"] },
  { name: "پشتیبانی", perms: ["تیکت‌ها", "مشتریان", "رزروها", "نظرات"] },
  { name: "مارکتینگ", perms: ["کدهای تخفیف", "اعلان‌ها", "گزارش‌ها"] },
];
export const AUDIT = [
  { who: "مریم موسوی", what: "درخواست «سالن زیبایی مهرو» را تأیید کرد", at: NOW - 22 * 60000, kind: "approve" },
  { who: "آرش کریمی", what: "برداشت W-9112 به مبلغ ۴٬۲۵۰٬۰۰۰ تومان را پرداخت کرد", at: NOW - 70 * 60000, kind: "pay" },
  { who: "نگار احمدی", what: "حساب مشتری C-50231 را مسدود کرد", at: NOW - 3 * 3600000, kind: "block" },
  { who: "مدیر ارشد", what: "سقف کارمزد «مرکز ماساژ» را به ۳۵٬۰۰۰ تومان تغییر داد", at: NOW - 6 * 3600000, kind: "edit" },
  { who: "پویا نوری", what: "کد تخفیف YALDA1405 را زمان‌بندی کرد", at: NOW - 26 * 3600000, kind: "edit" },
  { who: "نگار احمدی", what: "نظر RV-3302 را پنهان کرد", at: NOW - 30 * 3600000, kind: "hide" },
];

/* ─────────── Time series for charts ─────────── */

export type DayPoint = { t: number; gmv: number; fee: number; bookings: number; completed: number; cancelled: number; newCustomers: number; newSalons: number };
export const SERIES: DayPoint[] = Array.from({ length: 180 }, (_, i) => {
  const t = NOW - (179 - i) * DAY;
  const dow = new Date(t).getDay();
  const growth = 0.55 + (i / 179) * 0.75;
  const weekly = dow === 4 || dow === 5 ? 1.25 : dow === 6 ? 1.1 : 0.92; // Thu/Fri peak
  const noise = 0.85 + rnd() * 0.3;
  const bookings = Math.round(420 * growth * weekly * noise);
  const completed = Math.round(bookings * (0.8 + rnd() * 0.06));
  const cancelled = Math.round(bookings * (0.06 + rnd() * 0.05));
  const gmv = round(bookings * (820000 + rnd() * 180000), 100000);
  return {
    t,
    gmv,
    fee: round(completed * (21000 + rnd() * 4000), 10000),
    bookings,
    completed,
    cancelled,
    newCustomers: Math.round(90 * growth * noise * (dow === 5 ? 1.3 : 1)),
    newSalons: ri(0, 5),
  };
});

/** booking volume by weekday (Sat..Fri) × hour (9..22) */
export const HEATMAP: number[][] = Array.from({ length: 7 }, (_, d) =>
  Array.from({ length: 14 }, (_, h) => {
    const hour = 9 + h;
    const peak = Math.exp(-((hour - 17.5) ** 2) / 14) + 0.45 * Math.exp(-((hour - 11) ** 2) / 5);
    const dayBoost = d === 5 || d === 6 ? 1.35 : d === 0 ? 1.1 : 0.9;
    return Math.round(peak * dayBoost * (70 + rnd() * 30));
  }),
);

export const FUNNEL = [
  { stage: "بازدید صفحه سالن", value: 128400 },
  { stage: "انتخاب خدمت", value: 61200 },
  { stage: "انتخاب زمان", value: 38900 },
  { stage: "بازبینی و تأیید", value: 27600 },
  { stage: "پرداخت موفق", value: 22850 },
];

export const COHORT = Array.from({ length: 6 }, (_, i) => ({
  month: ["خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان"][i],
  size: ri(1800, 3400),
  ret: Array.from({ length: 6 - i }, (_, k) => (k === 0 ? 100 : Math.max(8, Math.round(62 * Math.exp(-k / 2.6) + rnd() * 8)))),
}));

/* ─────────── Live activity ─────────── */

export type Activity = { kind: "booking" | "salon" | "payout" | "review" | "cancel" | "customer"; text: string; at: number };
export const ACTIVITY: Activity[] = [
  { kind: "booking", text: "رزرو جدید در سالن زیبایی آریا · رنگ ریشه", at: NOW - 40000 },
  { kind: "customer", text: "۱۲ کاربر جدید در یک ساعت گذشته ثبت‌نام کردند", at: NOW - 3 * 60000 },
  { kind: "salon", text: "درخواست ایجاد «نیل‌بار رز شعبه ونک» ثبت شد", at: NOW - 9 * 60000 },
  { kind: "payout", text: "درخواست برداشت ۸٬۴۰۰٬۰۰۰ تومانی از سالن مو رویال", at: NOW - 17 * 60000 },
  { kind: "review", text: "نظر ۱ ستاره برای باربرشاپ کلاسیک گزارش شد", at: NOW - 31 * 60000 },
  { kind: "cancel", text: "لغو دیرهنگام توسط مشتری · بیعانه به سالن رسید", at: NOW - 48 * 60000 },
  { kind: "booking", text: "رزرو دستی توسط متخصص در کلینیک پوست رز", at: NOW - 66 * 60000 },
];

/* ─────────── Aggregates ─────────── */

export function sumRange(days: number, offset = 0) {
  const slice = SERIES.slice(SERIES.length - days - offset, SERIES.length - offset);
  return slice.reduce(
    (a, p) => ({
      gmv: a.gmv + p.gmv,
      fee: a.fee + p.fee,
      bookings: a.bookings + p.bookings,
      completed: a.completed + p.completed,
      cancelled: a.cancelled + p.cancelled,
      newCustomers: a.newCustomers + p.newCustomers,
      newSalons: a.newSalons + p.newSalons,
    }),
    { gmv: 0, fee: 0, bookings: 0, completed: 0, cancelled: 0, newCustomers: 0, newSalons: 0 },
  );
}
export const delta = (cur: number, prev: number) => (prev ? ((cur - prev) / prev) * 100 : 0);
