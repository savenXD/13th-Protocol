import type { Metadata } from "next";
import { ComingSoon } from "@/components/dashboard/coming-soon";

export const metadata: Metadata = { title: "Inbox · Street Wolf", robots: { index: false, follow: false } };

export default function InboxPage() {
  return <ComingSoon title="Inbox" planIds="2.3 to 2.6" />;
}
