import { ChartColumn, Check, Megaphone, Search, Send } from "lucide-react";
import type { Category, Status } from "@street-wolf/platform-sdk";
import { BrandIcon, type BrandName } from "@/components/brand-icon";
import { platforms } from "@/lib/platforms";
import { cn } from "@/lib/utils";
import { Heading } from "./heading";

const statusBadge: Record<Status, { label: string; className: string } | null> = {
  live: { label: "Live", className: "bg-emerald-50 text-emerald-700" },
  building: { label: "In progress", className: "bg-amber-50 text-amber-700" },
  planned: { label: "Coming soon", className: "bg-neutral-100 text-neutral-500" },
};

const categories: { id: Category; label: string; Icon: typeof Search }[] = [
  { id: "scrape", label: "Find", Icon: Search },
  { id: "outreach", label: "Reach", Icon: Send },
  { id: "post", label: "Post", Icon: Megaphone },
  { id: "analyze", label: "Analyze", Icon: ChartColumn },
];

/**
 * Pick platforms and their services like plans on a pricing page: one card per platform, each with its own features.
 * Every platform keeps its own scraper, screens and manual controls; this only decides which ones the campaign switches on.
 */
export function PlatformsStep({ picked, setPicked }: { picked: string[]; setPicked: (ids: string[]) => void }) {
  const toggle = (id: string) => setPicked(picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id]);
  const total = picked.length;
  const chosenPlatforms = platforms.filter((p) => p.features.some((f) => picked.includes(f.id)));

  return (
    <>
      <Heading title="Build your stack" hint="Choose the platforms this campaign works on, and what each one should do. Change it any time." />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {platforms.map((m) => {
          const ids = m.features.map((f) => f.id);
          const count = ids.filter((id) => picked.includes(id)).length;
          const all = count === ids.length;
          const badge = statusBadge[m.status];
          const via = [...new Map(m.features.flatMap((f) => (f.via ? [[f.via.brand, f.via] as const] : []))).values()];
          return (
            <section
              key={m.id}
              className={cn(
                "flex flex-col rounded-3xl border bg-white p-5 transition-all",
                count ? "border-neutral-950 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]" : "border-neutral-200 hover:border-neutral-400",
              )}
            >
              <div className="flex items-start justify-between">
                <span className="flex size-14 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50">
                  <BrandIcon name={m.brand as BrandName} colored className="size-7" />
                </span>
                {badge && <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", badge.className)}>{badge.label}</span>}
              </div>

              <h2 className="mt-4 font-brand text-2xl font-bold tracking-[-0.03em]">{m.name}</h2>
              <p className="mt-1 min-h-10 text-sm text-neutral-500">{m.desc}</p>

              {via.length > 0 && (
                <div className="mt-3 flex items-center gap-1.5 text-xs text-neutral-500">
                  with
                  {via.map((v) => (
                    <span key={v.brand} title={v.name} className="flex items-center gap-1 rounded-full border border-neutral-200 px-2 py-0.5">
                      <BrandIcon name={v.brand as BrandName} colored className="size-3" />
                      {v.name}
                    </span>
                  ))}
                </div>
              )}

              <button
                onClick={() => setPicked(all ? picked.filter((id) => !ids.includes(id)) : [...new Set([...picked, ...ids])])}
                className={cn(
                  "mt-5 h-10 rounded-xl text-sm font-medium transition-colors",
                  all ? "bg-neutral-950 text-white hover:bg-neutral-800" : "border border-neutral-300 hover:border-neutral-950",
                )}
              >
                {all ? "Everything selected" : count ? `Add all ${ids.length}` : `Use ${m.name}`}
              </button>

              <div className="mt-5 space-y-4 border-t border-dashed border-neutral-200 pt-5">
                {categories.map(({ id: cat, label, Icon }) => {
                  const feats = m.features.filter((f) => f.category === cat);
                  if (!feats.length) return null;
                  return (
                    <div key={cat}>
                      <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-neutral-400">
                        <Icon className="size-3" /> {label}
                      </p>
                      <ul className="space-y-1">
                        {feats.map((f) => {
                          const on = picked.includes(f.id);
                          const fb = f.status === "live" ? null : statusBadge[f.status];
                          return (
                            <li key={f.id}>
                              <button
                                onClick={() => toggle(f.id)}
                                aria-pressed={on}
                                className={cn("group flex w-full items-start gap-2.5 rounded-xl px-2 py-2 text-left transition-colors", on ? "bg-neutral-100" : "hover:bg-neutral-50")}
                              >
                                <span
                                  className={cn(
                                    "mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-md border transition-colors",
                                    on ? "border-neutral-950 bg-neutral-950 text-white" : "border-neutral-300 group-hover:border-neutral-500",
                                  )}
                                >
                                  {on && <Check className="size-3" strokeWidth={3} />}
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                                    {f.via && <BrandIcon name={f.via.brand as BrandName} colored className="size-3.5" />}
                                    {f.title}
                                    {fb && <span className={cn("rounded-full px-1.5 py-px text-[10px] font-medium", fb.className)}>{fb.label}</span>}
                                  </span>
                                  <span className="mt-0.5 block text-xs leading-snug text-neutral-500">{f.desc}</span>
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>

              <p className="mt-auto pt-5 text-[11px] text-neutral-400">Own scraper · own views · manual controls</p>
            </section>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-neutral-300 px-5 py-4 text-sm">
        {total ? (
          <>
            <span className="flex -space-x-2">
              {chosenPlatforms.map((m) => (
                <span key={m.id} title={m.name} className="flex size-8 items-center justify-center rounded-full border-2 border-white bg-neutral-100">
                  <BrandIcon name={m.brand as BrandName} colored className="size-4" />
                </span>
              ))}
            </span>
            <span className="font-medium">
              {chosenPlatforms.length} {chosenPlatforms.length === 1 ? "platform" : "platforms"} · {total} {total === 1 ? "feature" : "features"}
            </span>
            <span className="text-neutral-500">Free and open source. Nothing to pay.</span>
          </>
        ) : (
          <span className="text-neutral-500">Pick at least one feature to continue.</span>
        )}
      </div>
    </>
  );
}
