import type { Metadata } from "next";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export const metadata: Metadata = { title: "Insights · Street Wolf", robots: { index: false, follow: false } };

export default function InsightsPage() {
  return <ComingSoon title="Insights" planIds="4.3 to 4.9" />;
}
