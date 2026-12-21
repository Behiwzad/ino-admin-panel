import type { Metadata } from "next";
import { DOCS } from "@/components/landing/legal-content";
import { LegalPage } from "@/components/landing/legal-page";

export const metadata: Metadata = { title: DOCS.about.title, description: DOCS.about.description };

export default function Page() {
  return <LegalPage doc={DOCS.about} />;
}
