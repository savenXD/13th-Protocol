import type { Metadata } from "next";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export const metadata: Metadata = { title: "Brand Brain · Street Wolf", robots: { index: false, follow: false } };

export default function BrandPage() {
  return <ComingSoon title="Brand Brain" planIds="3.1 to 3.3" />;
}
