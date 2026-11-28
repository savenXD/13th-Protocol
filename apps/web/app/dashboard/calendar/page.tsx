import type { Metadata } from "next";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export const metadata: Metadata = { title: "Content Calendar · Street Wolf", robots: { index: false, follow: false } };

export default function CalendarPage() {
  return <ComingSoon title="Content Calendar" planIds="3.5 to 3.7" />;
}
