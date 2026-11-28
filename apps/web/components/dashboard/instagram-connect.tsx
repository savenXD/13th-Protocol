"use client";

import { Lock } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Module 2 home (plan 2.1). DEMO MODE: "Connect" creates a fake demo account kept only in this browser. The real flow is the
// official Instagram login (OAuth, Business/Creator account): the user signs in on Instagram's own page, we receive a
// permission token and never see a password. Planned, not built: nothing here talks to Instagram yet.
const KEY = "sw-ig-demo-connection";
const demoAccount = { handle: "beatband_demo", brand: "BeatBand" };

type Status = "demo" | "planned";
const automations: { plan: string; title: string; desc: string; status: Status; auto?: string }[] = [
  { plan: "2.3", title: "Listen to comments and DMs", desc: "Webhooks tell Street Wolf when someone comments on your posts or messages you.", status: "planned" },
  { plan: "2.4", title: "Replies and sub-replies on your own posts", desc: "AI drafts each reply and continues the thread. You approve; auto-send is off by default.", status: "planned", auto: "Approval first" },
  { plan: "2.5", title: "Comment-to-DM", desc: "Someone comments PRICE, the link goes to their DMs (inside Instagram's allowed window).", status: "planned" },
  { plan: "2.7", title: "Publish posts, carousels and reels", desc: "Scheduled posts go out after you approve them.", status: "planned", auto: "Demo mode default" },
  { plan: "2.8", title: "Insights", desc: "Reach, likes, saves and followers feed the Insights page.", status: "planned" },
  { plan: "2.9", title: "Daily Engagement Queue", desc: "AI drafts 15-20 comments for other people's posts. You post them yourself in about 10 minutes. Never auto-posted.", status: "planned", auto: "Human posts" },
];

// The demo connection lives in this browser only. useSyncExternalStore keeps server and first client render equal (false).
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => (listeners.add(cb), () => void listeners.delete(cb));
const read = () => {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};
const write = (v: boolean) => {
  try {
    if (v) localStorage.setItem(KEY, "1");
    else localStorage.removeItem(KEY);
  } catch {}
  listeners.forEach((cb) => cb());
};

export function InstagramConnect() {
  const connected = useSyncExternalStore(subscribe, read, () => false);
  const set = write;

  return (
    <div className="w-full max-w-3xl px-6 py-8">
      <div className="flex items-center gap-3">
        <h1 className="font-brand text-3xl font-bold tracking-[-0.03em]">Instagram</h1>
        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">Demo mode</span>
      </div>
      <p className="mt-2 text-sm text-neutral-500">Connect your brand&apos;s Instagram account, then Street Wolf runs the busywork through Instagram&apos;s official API.</p>

      <section className="mt-6 rounded-2xl border border-neutral-200 p-5">
        {connected ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-medium">
                @{demoAccount.handle} <span className="text-neutral-400">· {demoAccount.brand}</span>
              </p>
              <p className="mt-1 text-sm text-neutral-500">Connected in demo mode. Nothing is sent or posted for real.</p>
            </div>
            <Button variant="outline" onClick={() => set(false)}>Disconnect</Button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-medium">No account connected</p>
              <p className="mt-1 text-sm text-neutral-500">Works with Instagram Business or Creator accounts.</p>
            </div>
            <Button onClick={() => set(true)}>Connect Instagram (demo)</Button>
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

      <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-neutral-500">What runs after you connect</h2>
      <ul className={cn("mt-3 divide-y divide-neutral-100 rounded-2xl border border-neutral-200", !connected && "opacity-60")}>
        {automations.map((a) => (
          <li key={a.plan} className="flex items-start gap-3 p-4">
            <span className="mt-0.5 w-8 shrink-0 text-xs font-semibold text-neutral-400">{a.plan}</span>
            <div className="flex-1">
              <p className="text-sm font-medium">{a.title}</p>
              <p className="mt-0.5 text-sm text-neutral-500">{a.desc}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-neutral-500">{a.status}</span>
              {a.auto && <span className="text-[11px] text-neutral-400">{a.auto}</span>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
