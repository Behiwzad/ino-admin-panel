"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/* /hq-1405 → dashboard (client redirect so it also works in the static export) */
export default function HqHome() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/hq-1405/dashboard");
  }, [router]);
  return null;
}
