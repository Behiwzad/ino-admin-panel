import {
  BadgePercent,
  BarChart3,
  Bell,
  CalendarCheck2,
  Coins,
  FileCheck2,
  Headset,
  LayoutDashboard,
  LayoutGrid,
  MessageSquareText,
  Receipt,
  Scissors,
  Settings,
  Store,
  Users,
  Wallet,
  type IconType,
} from "@/components/icons";
import { REQUESTS, REVIEWS, TICKETS, WITHDRAWALS } from "./data";

export type NavItem = { href: string; label: string; icon: IconType; badge?: number; desc?: string };
export type NavGroup = { title: string; items: NavItem[] };

export const NAV: NavGroup[] = [
  {
    title: "نمای کلی",
    items: [
      { href: "/hq-1405/dashboard", label: "داشبورد", icon: LayoutDashboard, desc: "خلاصه وضعیت پلتفرم" },
      { href: "/hq-1405/reports", label: "گزارش‌ها و تحلیل", icon: BarChart3, desc: "قیف، نگهداشت و شهرها" },
    ],
  },
  {
    title: "عملیات",
    items: [
      { href: "/hq-1405/requests", label: "درخواست‌ها", icon: FileCheck2, badge: REQUESTS.filter((r) => r.status === "in_review").length, desc: "تأیید سالن، شعبه و ویرایش" },
      { href: "/hq-1405/salons", label: "سالن‌ها", icon: Store, desc: "مدیریت سالن‌ها و شعب" },
      { href: "/hq-1405/experts", label: "متخصصان", icon: Scissors, desc: "مالکان و متخصصان" },
      { href: "/hq-1405/customers", label: "مشتریان", icon: Users, desc: "کاربران اپلیکیشن" },
      { href: "/hq-1405/bookings", label: "رزروها", icon: CalendarCheck2, desc: "همه نوبت‌ها و وضعیت‌ها" },
    ],
  },
  {
    title: "مالی",
    items: [
      { href: "/hq-1405/finance", label: "تراکنش‌ها", icon: Receipt, desc: "دفتر کل و کیف پول‌ها" },
      { href: "/hq-1405/payouts", label: "برداشت‌ها", icon: Wallet, badge: WITHDRAWALS.filter((w) => w.status === "requested").length, desc: "درخواست‌های برداشت سالن‌ها" },
      { href: "/hq-1405/commission", label: "کارمزد و قوانین", icon: Coins, desc: "سقف کارمزد، بیعانه و شبیه‌ساز" },
    ],
  },
  {
    title: "محتوا و ارتباط",
    items: [
      { href: "/hq-1405/reviews", label: "نظرات", icon: MessageSquareText, badge: REVIEWS.filter((r) => r.status === "reported").length, desc: "بررسی نظرات گزارش‌شده" },
      { href: "/hq-1405/support", label: "پشتیبانی", icon: Headset, badge: TICKETS.filter((t) => t.status === "open").length, desc: "تیکت‌های مشتریان و سالن‌ها" },
      { href: "/hq-1405/discounts", label: "کدهای تخفیف", icon: BadgePercent, desc: "کمپین‌ها و کدها" },
      { href: "/hq-1405/notifications", label: "اعلان‌ها", icon: Bell, desc: "پوش، پیامک و درون‌برنامه" },
      { href: "/hq-1405/catalog", label: "انواع سالن و خدمات", icon: LayoutGrid, desc: "دسته‌بندی‌ها و خدمات پایه" },
    ],
  },
  {
    title: "سیستم",
    items: [{ href: "/hq-1405/settings", label: "تنظیمات", icon: Settings, desc: "ادمین‌ها، نقش‌ها و لاگ" }],
  },
];

export const ALL_NAV = NAV.flatMap((g) => g.items);
