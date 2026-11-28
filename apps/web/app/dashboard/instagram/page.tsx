import type { Metadata } from "next";
import { InstagramConnect } from "@/components/dashboard/instagram-connect";

export const metadata: Metadata = { title: "Instagram · Street Wolf", robots: { index: false, follow: false } };

export default function InstagramPage() {
  return <InstagramConnect />;
}
