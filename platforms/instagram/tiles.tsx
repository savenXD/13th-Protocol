"use client";

import { type Campaign } from "@/kit/store";
import { LiveTile } from "@/kit/ui";

/** One Instagram tile on the campaign page when any Instagram feature is switched on. It opens this campaign's Instagram screen. */
export function Tiles({ campaign }: { campaign: Campaign }) {
  const n = campaign.features.filter((id) => id.startsWith("instagram:")).length;
  if (!n) return null;
  return (
    <LiveTile
      href={`/dashboard/instagram/${campaign.id}`}
      title="Instagram"
      brand="instagram"
      sub={`Demo mode · ${n} ${n === 1 ? "feature" : "features"}`}
      art={
        <svg aria-hidden viewBox="0 0 160 160" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-0 h-full w-full">
          <defs>
            <linearGradient id="ig-art" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#fdf0d5" />
              <stop offset="0.5" stopColor="#fbd5e5" />
              <stop offset="1" stopColor="#e3d5fb" />
            </linearGradient>
          </defs>
          <rect width="160" height="160" fill="url(#ig-art)" />
        </svg>
      }
    />
  );
}
