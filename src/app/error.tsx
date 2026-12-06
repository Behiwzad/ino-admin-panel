"use client";

import { useEffect } from "react";
import { StatusScreen } from "@/components/system/status-screen";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <StatusScreen
      code="۵۰۰"
      variant="error"
      title="مشکلی پیش آمد"
      desc="در نمایش این بخش خطایی رخ داد. دوباره تلاش کنید؛ اگر مشکل ادامه داشت، با تیم فنی تماس بگیرید."
      onRetry={reset}
      digest={error.digest}
    />
  );
}
