import type { Metadata } from "next";
import { DOCS } from "@/components/landing/legal-content";
import { LegalPage } from "@/components/landing/legal-page";

export const metadata: Metadata = { title: DOCS.salonTerms.title, description: DOCS.salonTerms.description };

export default function Page() {
  return <LegalPage doc={DOCS.salonTerms} />;
}
