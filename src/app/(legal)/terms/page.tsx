import type { Metadata } from "next";
import { DOCS } from "@/components/landing/legal-content";
import { LegalPage } from "@/components/landing/legal-page";

export const metadata: Metadata = { title: DOCS.terms.title, description: DOCS.terms.description };

export default function Page() {
  return <LegalPage doc={DOCS.terms} />;
}
