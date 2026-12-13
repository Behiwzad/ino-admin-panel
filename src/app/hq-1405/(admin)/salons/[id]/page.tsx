import { SALONS } from "@/lib/data";
import { SalonDetail } from "./salon-detail";

export function generateStaticParams() {
  return SALONS.map((s) => ({ id: s.id }));
}

export default async function SalonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SalonDetail id={id} />;
}
