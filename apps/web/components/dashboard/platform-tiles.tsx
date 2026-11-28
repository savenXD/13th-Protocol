"use client";

// Each platform's tiles on the campaign page. A platform shows one tile per feature the campaign switched on.
// Platforms without screens yet (skeletons) get a placeholder tile per feature, so picking them is never invisible.
import type { ComponentType } from "react";
import { Tiles as GoogleMapsTiles } from "@street-wolf/google-maps/web";
import { Tiles as InstagramTiles } from "@street-wolf/instagram/web";
import { type BrandName } from "@/components/brand-icon";
import { SoftTile } from "@/components/dashboard/feature-tile";
import { platformById } from "@/lib/platforms";
import type { Campaign } from "@/lib/workspace";

const tiles: Record<string, ComponentType<{ campaign: Campaign }>> = {
  googlemaps: GoogleMapsTiles,
  instagram: InstagramTiles,
};

const soon = { live: "Opening soon", building: "In progress", planned: "Coming soon" } as const;

function PlaceholderTiles({ campaign, platformId }: { campaign: Campaign; platformId: string }) {
  const m = platformById(platformId);
  if (!m) return null;
  return m.features
    .filter((f) => campaign.features.includes(f.id))
    .map((f) => (
      <SoftTile
        key={f.id}
        title={`${m.name} ${f.title.toLowerCase()}`}
        brand={(f.via?.brand ?? m.brand) as BrandName}
        sub={`${soon[f.status]} · ${f.desc}`}
        art={<span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#f5f5f5,transparent_70%)]" />}
      />
    ));
}

export function PlatformTiles({ campaign, platformIds }: { campaign: Campaign; platformIds: string[] }) {
  return platformIds.map((id) => {
    const T = tiles[id];
    return T ? <T key={id} campaign={campaign} /> : <PlaceholderTiles key={id} campaign={campaign} platformId={id} />;
  });
}
