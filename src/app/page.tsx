import type { Metadata } from "next";
import { Landing } from "@/components/landing/landing";
import { IMAGES } from "@/components/landing/images";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteOrigin = process.env.SITE_ORIGIN;
const ogCover = IMAGES["og-cover"];

export const metadata: Metadata = {
  ...(siteOrigin ? { metadataBase: new URL(siteOrigin) } : {}),
  title: { absolute: "اینو — رزرو آنلاین نوبت سالن‌های زیبایی" },
  other: { enamad: "45755534" }, // eNamad domain check
  description: "با اینو نوبت سالن مو، ناخن، آرایشگاه مردانه، پوست و اسپا را در چند ثانیه و بدون تماس تلفنی رزرو کنید.",
  openGraph: {
    title: "اینو — رزرو آنلاین نوبت سالن‌های زیبایی",
    description: "زمان‌های خالی سالن‌ها را زنده ببینید و همان لحظه رزرو کنید.",
    locale: "fa_IR",
    type: "website",
    ...(ogCover.ready
      ? {
          images: [{
            url: `${base}/landing/og-cover.webp`,
            width: ogCover.size[0],
            height: ogCover.size[1],
            alt: ogCover.alt,
            type: "image/webp",
          }],
        }
      : {}),
  },
};

export default function Home() {
  return <Landing />;
}
