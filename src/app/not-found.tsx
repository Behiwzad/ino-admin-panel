import type { Metadata } from "next";
import { StatusScreen } from "@/components/system/status-screen";

export const metadata: Metadata = { title: "صفحه پیدا نشد" };

export default function NotFound() {
  return (
    <StatusScreen
      code="۴۰۴"
      variant="404"
      title="این صفحه پیدا نشد"
      desc="آدرسی که دنبالش هستید وجود ندارد، جابه‌جا شده یا دسترسی به آن ممکن نیست. از صفحه اصلی ادامه دهید."
    />
  );
}
