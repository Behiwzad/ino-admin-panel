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
      { href: "/dashboard", label: "داشبورد", icon: LayoutDashboard, desc: "خلاصه وضعیت پلتفرم" },
      { href: "/reports", label: "گزارش‌ها و تحلیل", icon: BarChart3, desc: "قیف، نگهداشت و شهرها" },
    ],
  },
  {
    title: "عملیات",
    items: [
      { href: "/requests", label: "درخواست‌ها", icon: FileCheck2, badge: REQUESTS.filter((r) => r.status === "in_review").length, desc: "تأیید سالن، شعبه و ویرایش" },
      { href: "/salons", label: "سالن‌ها", icon: Store, desc: "مدیریت سالن‌ها و شعب" },
      { href: "/experts", label: "متخصصان", icon: Scissors, desc: "مالکان و متخصصان" },
      { href: "/customers", label: "مشتریان", icon: Users, desc: "کاربران اپلیکیشن" },
      { href: "/bookings", label: "رزروها", icon: CalendarCheck2, desc: "همه نوبت‌ها و وضعیت‌ها" },
    ],
  },
  {
    title: "مالی",
    items: [
      { href: "/finance", label: "تراکنش‌ها", icon: Receipt, desc: "دفتر کل و کیف پول‌ها" },
      { href: "/payouts", label: "برداشت‌ها", icon: Wallet, badge: WITHDRAWALS.filter((w) => w.status === "requested").length, desc: "درخواست‌های برداشت سالن‌ها" },
      { href: "/commission", label: "کارمزد و قوانین", icon: Coins, desc: "سقف کارمزد، بیعانه و شبیه‌ساز" },
    ],
  },
  {
    title: "محتوا و ارتباط",
    items: [
      { href: "/reviews", label: "نظرات", icon: MessageSquareText, badge: REVIEWS.filter((r) => r.status === "reported").length, desc: "بررسی نظرات گزارش‌شده" },
      { href: "/support", label: "پشتیبانی", icon: Headset, badge: TICKETS.filter((t) => t.status === "open").length, desc: "تیکت‌های مشتریان و سالن‌ها" },
      { href: "/discounts", label: "کدهای تخفیف", icon: BadgePercent, desc: "کمپین‌ها و کدها" },
      { href: "/notifications", label: "اعلان‌ها", icon: Bell, desc: "پوش، پیامک و درون‌برنامه" },
      { href: "/catalog", label: "انواع سالن و خدمات", icon: LayoutGrid, desc: "دسته‌بندی‌ها و خدمات پایه" },
    ],
  },
  {
    title: "سیستم",
    items: [{ href: "/settings", label: "تنظیمات", icon: Settings, desc: "ادمین‌ها، نقش‌ها و لاگ" }],
  },
];

export const ALL_NAV = NAV.flatMap((g) => g.items);
