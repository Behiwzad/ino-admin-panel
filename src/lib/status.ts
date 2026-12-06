import type { BadgeTone } from "@/components/ui/badge";

type Meta = Record<string, { label: string; tone: BadgeTone }>;

export const SALON_STATUS: Meta = {
  active: { label: "فعال", tone: "success" },
  in_review: { label: "در حال بررسی", tone: "info" },
  needs_changes: { label: "نیاز به اصلاح", tone: "caution" },
  rejected: { label: "رد شده", tone: "error" },
  suspended: { label: "تعلیق", tone: "neutral" },
};

export const BOOKING_STATUS: Meta = {
  reserved: { label: "رزرو شده", tone: "primary" },
  completed: { label: "انجام‌شده", tone: "success" },
  cancelled_customer: { label: "لغو به‌موقع مشتری", tone: "neutral" },
  cancelled_customer_late: { label: "لغو دیرهنگام مشتری", tone: "warning" },
  cancelled_salon: { label: "لغو توسط سالن", tone: "error" },
  rejected: { label: "رد توسط سالن", tone: "error" },
  no_show: { label: "عدم حضور", tone: "caution" },
};

export const PAYMENT: Record<string, string> = {
  online: "آنلاین (بیعانه)",
  salon: "پرداخت در سالن",
  wallet: "کیف پول",
};

export const REQUEST_STATUS: Meta = {
  in_review: { label: "در حال بررسی", tone: "info" },
  needs_changes: { label: "نیاز به اصلاح", tone: "caution" },
  approved: { label: "تأیید شده", tone: "success" },
  rejected: { label: "رد شده", tone: "error" },
  cancelled: { label: "لغو توسط متقاضی", tone: "neutral" },
};

export const REQUEST_KIND: Record<string, string> = {
  new_salon: "ایجاد سالن",
  new_branch: "افزودن شعبه",
  edit_info: "ویرایش اطلاعات",
  join_salon: "عضویت در سالن",
};

export const ROLE: Record<string, string> = {
  owner: "مالک",
  expert: "متخصص",
  owner_expert: "مالک و متخصص",
};

export const EXPERT_STATUS: Meta = {
  active: { label: "فعال", tone: "success" },
  leave: { label: "مرخصی", tone: "caution" },
  inactive: { label: "غیرفعال", tone: "neutral" },
};

export const WITHDRAW_STATUS: Meta = {
  requested: { label: "در انتظار تأیید", tone: "info" },
  processing: { label: "در حال پرداخت", tone: "primary" },
  paid: { label: "واریز شد", tone: "success" },
  rejected: { label: "رد شده", tone: "error" },
};

export const TX_TYPE: Record<string, { label: string; tone: BadgeTone; sign: 1 | -1 }> = {
  deposit: { label: "بیعانه رزرو", tone: "primary", sign: 1 },
  topup: { label: "شارژ کیف پول", tone: "info", sign: 1 },
  refund: { label: "بازگشت وجه", tone: "warning", sign: -1 },
  commission: { label: "کارمزد اینو", tone: "success", sign: 1 },
  withdrawal: { label: "برداشت سالن", tone: "error", sign: -1 },
  settlement: { label: "تسویه متخصص", tone: "neutral", sign: -1 },
};

export const TX_STATUS: Meta = {
  success: { label: "موفق", tone: "success" },
  pending: { label: "در انتظار", tone: "caution" },
  failed: { label: "ناموفق", tone: "error" },
};

export const REVIEW_STATUS: Meta = {
  published: { label: "منتشر شده", tone: "success" },
  reported: { label: "گزارش شده", tone: "error" },
  hidden: { label: "پنهان", tone: "neutral" },
};

export const TICKET_STATUS: Meta = {
  open: { label: "باز", tone: "info" },
  pending: { label: "در انتظار کاربر", tone: "caution" },
  answered: { label: "پاسخ داده شده", tone: "primary" },
  closed: { label: "بسته", tone: "neutral" },
};

export const PRIORITY: Meta = {
  low: { label: "کم", tone: "neutral" },
  normal: { label: "عادی", tone: "info" },
  high: { label: "زیاد", tone: "warning" },
  urgent: { label: "فوری", tone: "error" },
};

export const DISCOUNT_STATUS: Meta = {
  active: { label: "فعال", tone: "success" },
  scheduled: { label: "زمان‌بندی شده", tone: "info" },
  expired: { label: "منقضی", tone: "neutral" },
  paused: { label: "متوقف", tone: "caution" },
};

export const CAMPAIGN_STATUS: Meta = {
  sent: { label: "ارسال شده", tone: "success" },
  scheduled: { label: "زمان‌بندی شده", tone: "info" },
  draft: { label: "پیش‌نویس", tone: "neutral" },
};
