"use client";

import { ArrowLeft, Lock } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useWorkspace } from "@/kit/store";
import { Button, cn } from "@/kit/ui";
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

const badge = { live: "Live", building: "Demo", planned: "Planned" } as const;

export function InstagramHome({ id }: { id: string }) {
  const { campaigns } = useWorkspace();
  const campaign = campaigns.find((c) => c.id === id);
  // Server and first client render agree (false); the browser value follows.
  const connected = useSyncExternalStore(subscribe, () => read(id), () => false);

  if (!campaign) {
    return (
      <div className="w-full max-w-3xl px-6 py-8">
        <p className="text-sm text-neutral-500">This campaign was not found.</p>
        <Link href="/dashboard" className="mt-3 inline-block text-sm underline">Back to campaigns</Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl px-6 py-8">
      <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-950">
        <ArrowLeft className="size-4" aria-hidden /> {campaign.name}
      </Link>
      <div className="mt-4 flex items-center gap-3">
        <h1 className="font-brand text-3xl font-bold tracking-[-0.03em]">Instagram</h1>
        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">Demo mode</span>
      </div>
      <p className="mt-2 text-sm text-neutral-500">Connect this campaign&apos;s Instagram account. The features you ticked then run through Instagram&apos;s official API.</p>

      <section className="mt-6 rounded-2xl border border-neutral-200 p-5">
        {connected ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-medium">
                @{demoAccount.handle} <span className="text-neutral-400">· {demoAccount.brand}</span>
              </p>
              <p className="mt-1 text-sm text-neutral-500">Connected in demo mode. Nothing is sent or posted for real.</p>
            </div>
            <Button variant="outline" onClick={() => write(id, false)}>Disconnect</Button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-medium">No account connected</p>
              <p className="mt-1 text-sm text-neutral-500">Works with Instagram Business or Creator accounts.</p>
            </div>
            <Button onClick={() => write(id, true)}>Connect Instagram (demo)</Button>
          </div>
        )}
        <p className="mt-4 flex items-start gap-2 border-t border-neutral-100 pt-4 text-xs text-neutral-500">
          <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          <span>
            You will log in on Instagram&apos;s own page and press Allow. Street Wolf never asks for or stores your Instagram password; it only receives a
            permission token, kept encrypted. Password logins and browser bots get accounts banned, so we don&apos;t use them.
          </span>
        </p>
      </section>

      <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-neutral-500">Features in this campaign</h2>
      <ul className="mt-3 divide-y divide-neutral-100 rounded-2xl border border-neutral-200">
        {instagram.features
          .filter((f) => f.id !== "instagram:scrape")
          .map((f) => {
            const on = campaign.features.includes(f.id);
            return (
              <li key={f.id} className={cn("flex items-start gap-3 p-4", !on && "opacity-50")}>
                <div className="flex-1">
                  <p className="text-sm font-medium">{f.title}</p>
                  <p className="mt-0.5 text-sm text-neutral-500">{f.desc}</p>
                </div>
                <span className="shrink-0 rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-neutral-500">
                  {on ? badge[f.status] : "Not switched on"}
                </span>
              </li>
            );
          })}
      </ul>
      <p className="mt-3 text-xs text-neutral-400">Change which features are on from the campaign page. Replies and posts always wait for your approval.</p>
    </div>
  );
}
