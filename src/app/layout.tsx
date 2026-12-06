import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Vazirmatn } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

/* Yekan Bakh FaNum (variable) is bundled with the app so every visitor sees it, installed or not.
   Vazirmatn stays as a fallback while the font file loads. */
const yekan = localFont({
  src: "./fonts/YekanBakhFaNum-VF.ttf",
  variable: "--font-yekan",
  weight: "100 1000",
  display: "swap",
  preload: true,
});
const vazir = Vazirmatn({ variable: "--font-vazir", subsets: ["arabic", "latin"], display: "swap", preload: false });

export const metadata: Metadata = {
  title: { default: "پنل مدیریت اینو", template: "%s · پنل مدیریت اینو" },
  description: "پنل مدیریت پلتفرم رزرو آنلاین سالن‌های زیبایی اینو",
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/ino-icon.svg` },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e13" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning className={`${yekan.variable} ${vazir.variable}`}>
      <body className="min-h-dvh">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
