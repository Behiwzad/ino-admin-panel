import type { Metadata } from "next";
import { DOCS } from "@/components/landing/legal-content";
import { LegalPage } from "@/components/landing/legal-page";

export const metadata: Metadata = { title: DOCS.refund.title, description: DOCS.refund.description };

export default function Page() {
  return <LegalPage doc={DOCS.refund} />;
}
