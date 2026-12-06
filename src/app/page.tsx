"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/* Client-side redirect so it also works in the static GitHub Pages build (no server redirects there) */
export default function Home() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/dashboard");
  }, [router]);
  return null;
}
