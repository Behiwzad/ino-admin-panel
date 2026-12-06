"use client";

import { ThemeProvider, useTheme } from "next-themes";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { ToastProvider } from "@/components/ui/overlay";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <MotionConfig reducedMotion="user">
        <ToastProvider>{children}</ToastProvider>
        <ThemeColor />
      </MotionConfig>
    </ThemeProvider>
  );
}

/* Keeps the mobile browser bar (meta theme-color) in step with the theme picked in the panel, not just the OS one */
function ThemeColor() {
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    if (!resolvedTheme) return;
    const color = resolvedTheme === "dark" ? "#0e0e13" : "#ffffff";
    const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
    if (!metas.length) {
      const m = document.createElement("meta");
      m.name = "theme-color";
      document.head.appendChild(m);
      m.content = color;
    }
    metas.forEach((m) => {
      m.content = color;
      m.removeAttribute("media");
    });
  }, [resolvedTheme]);
  return null;
}
