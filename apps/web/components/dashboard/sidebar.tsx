"use client";

import { Brain, CalendarDays, Camera, ChartColumn, Inbox, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

// The dashboard's side navigation. One line per screen; add yours here (shared file, see docs/TEAM_SPLIT.md).
// `tag` is the honest status from STREET_WOLF_FINAL_PLAN.md: demo = mocked, soon = placeholder page.
const links = [
  { href: "/dashboard", label: "Campaigns", icon: LayoutDashboard },
  { href: "/dashboard/instagram", label: "Instagram", icon: Camera, tag: "demo" },
  { href: "/dashboard/brand", label: "Brand Brain", icon: Brain, tag: "soon" },
  { href: "/dashboard/calendar", label: "Content Calendar", icon: CalendarDays, tag: "soon" },
  { href: "/dashboard/inbox", label: "Inbox", icon: Inbox, tag: "soon" },
  { href: "/dashboard/insights", label: "Insights", icon: ChartColumn, tag: "soon" },
] as const;

export function Sidebar() {
  const path = usePathname();
  const active = (href: string) => (href === "/dashboard" ? path === href || path.startsWith("/dashboard/maps") || path.startsWith("/dashboard/team") : path.startsWith(href));
  return (
    <nav aria-label="Main" className="hidden w-56 shrink-0 flex-col gap-1 border-r border-neutral-200 p-3 md:flex">
      {links.map(({ href, label, icon: Icon, ...rest }) => (
        <Link
          key={href}
          href={href}
          aria-current={active(href) ? "page" : undefined}
          className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors", active(href) ? "bg-neutral-950 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950")}
        >
          <Icon className="size-4 shrink-0" aria-hidden />
          <span className="flex-1">{label}</span>
          {"tag" in rest && <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", active(href) ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-500")}>{rest.tag}</span>}
        </Link>
      ))}
    </nav>
  );
}
