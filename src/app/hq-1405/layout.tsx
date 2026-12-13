import type { Metadata } from "next";

/* Keep the private panel out of search engines. */
export const metadata: Metadata = {
  title: { absolute: "پنل مدیریت اینو", template: "%s · پنل مدیریت اینو" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function HqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
