"use client";

import { ArrowLeft, ChartColumn, Check, ImageIcon, Lock, MessageCircle, Send, Sparkles } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useWorkspace } from "@/kit/store";
import { BrandIcon, Button, cn } from "@/kit/ui";
import { instagram } from "../platform";

// One campaign's Instagram screen (plan 2.1, 2.13). DEMO MODE: "Connect" creates a fake account kept only in this browser.
// The real flow is Instagram's own login (OAuth, Business or Creator account): the person signs in on Instagram's page and we
// receive a permission token. We never see or store a password. Nothing here talks to Instagram yet.
const demoAccount = { handle: "beatband_demo", brand: "BeatBand" };
const keyOf = (campaignId: string) => `sw-ig-demo:${campaignId}`;

const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => (listeners.add(cb), () => void listeners.delete(cb));
const read = (campaignId: string) => {
  try {
    return localStorage.getItem(keyOf(campaignId)) === "1";
  } catch {
    return false;
  }
};
const write = (campaignId: string, v: boolean) => {
  try {
    if (v) localStorage.setItem(keyOf(campaignId), "1");
    else localStorage.removeItem(keyOf(campaignId));
  } catch {}
  listeners.forEach((cb) => cb());
};

const icons: Record<string, typeof Send> = {
  "instagram:comments": MessageCircle,
  "instagram:dm": Send,
  "instagram:engage": Sparkles,
  "instagram:post": ImageIcon,
  "instagram:insights": ChartColumn,
};
const statusLabel = { live: "Live", building: "Demo", planned: "Planned" } as const;

export function InstagramHome({ id }: { id: string }) {
  const { campaigns } = useWorkspace();
  const campaign = campaigns.find((c) => c.id === id);
  // Server and first client render agree (false); the browser value follows.
  const connected = useSyncExternalStore(subscribe, () => read(id), () => false);

  if (!campaign) {
    return (
      <div className="w-full px-6 py-10">
        <p className="text-sm text-neutral-500">This campaign was not found.</p>
        <Link href="/dashboard" className="mt-3 inline-block text-sm underline">Back to campaigns</Link>
      </div>
    );
  }

  const features = instagram.features.filter((f) => f.id !== "instagram:scrape");
  const onCount = features.filter((f) => campaign.features.includes(f.id)).length;

  return (
    <div className="w-full px-6 pb-12">
      <div className="py-6">
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-neutral-950">
          <ArrowLeft className="size-4" aria-hidden /> {campaign.name}
        </Link>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <BrandIcon name="instagram" colored className="size-9" />
          <h1 className="font-brand text-4xl font-bold leading-none tracking-[-0.04em]">Instagram</h1>
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">Demo mode</span>
        </div>
        <p className="mt-3 max-w-2xl text-sm text-neutral-500">
          Connect this campaign&apos;s account. The features you switched on then run through Instagram&apos;s official API, and every reply and post waits for your approval.
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
        <section className="flex flex-col rounded-3xl border border-neutral-200 p-6">
          <div className="flex items-center gap-4">
            <span className={cn("flex size-14 shrink-0 items-center justify-center rounded-full ring-2 ring-offset-2", connected ? "bg-gradient-to-tr from-amber-200 via-pink-300 to-violet-300 ring-pink-300" : "bg-neutral-100 ring-neutral-200")}>
              <BrandIcon name="instagram" colored={connected} className="size-7" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-medium">{connected ? `@${demoAccount.handle}` : "No account connected"}</p>
              <p className="flex items-center gap-1.5 text-sm text-neutral-500">
                <span className={cn("size-2 rounded-full", connected ? "bg-emerald-500" : "bg-neutral-300")} aria-hidden />
                {connected ? `${demoAccount.brand} · connected (demo)` : "Business or Creator account"}
              </p>
            </div>
          </div>
          {connected ? (
            <Button variant="outline" className="mt-6 w-full" onClick={() => write(id, false)}>Disconnect</Button>
          ) : (
            <Button className="mt-6 w-full" onClick={() => write(id, true)}>Connect Instagram (demo)</Button>
          )}
          <p className="mt-5 flex items-start gap-2 border-t border-neutral-100 pt-4 text-xs leading-relaxed text-neutral-500">
            <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            <span>
              You log in on Instagram&apos;s own page and press Allow. Street Wolf never asks for or stores your password; it only gets a permission token, kept encrypted.
            </span>
          </p>
        </section>

        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-brand text-xl font-bold tracking-[-0.03em]">Features</h2>
            <span className="text-sm text-neutral-500">{onCount} of {features.length} switched on</span>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {features.map((f) => {
              const on = campaign.features.includes(f.id);
              const Icon = icons[f.id] ?? Send;
              return (
                <li key={f.id} className={cn("flex flex-col rounded-3xl border p-5 transition-colors", on ? "border-neutral-300 bg-white" : "border-dashed border-neutral-200 bg-neutral-50/60")}>
                  <div className="flex items-center justify-between gap-3">
                    <span className={cn("flex size-11 items-center justify-center rounded-2xl border", on ? "border-neutral-200 bg-neutral-50 text-neutral-950" : "border-neutral-200 text-neutral-400")}>
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium", on ? "bg-amber-50 text-amber-700" : "bg-neutral-100 text-neutral-500")}>
                      {on && <Check className="size-3" strokeWidth={3} aria-hidden />}
                      {on ? statusLabel[f.status] : "Off"}
                    </span>
                  </div>
                  <h3 className={cn("mt-4 font-brand text-lg font-bold tracking-[-0.02em]", !on && "text-neutral-500")}>{f.title}</h3>
                  <p className="mt-1 text-sm leading-snug text-neutral-500">{f.desc}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs text-neutral-400">Change which features are on from the campaign page.</p>
        </section>
      </div>
    </div>
  );
}
