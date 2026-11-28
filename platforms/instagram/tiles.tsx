"use client";

import { type Campaign } from "@/kit/store";
import { Fade, LiveTile } from "@/kit/ui";

// A strip of Instagram posts. The tile is wide, so only the middle band of this 160x160 art shows (y 50 to 110); keep everything there.
const posts = [
  [6, 54, "#fbd5e5"],
  [57, 54, "#e3d5fb"],
  [108, 54, "#fdf0d5"],
] as const;

/** One Instagram tile on the campaign page when any Instagram feature is switched on. It opens this campaign's Instagram screen. */
export function Tiles({ campaign }: { campaign: Campaign }) {
  const n = campaign.features.filter((id) => id.startsWith("instagram:") && id !== "instagram:scrape").length;
  if (!n) return null;
  return (
    <LiveTile
      href={`/dashboard/instagram/${campaign.id}`}
      title="Instagram"
      brand="instagram"
      sub={`Demo mode · ${n} ${n === 1 ? "feature" : "features"}`}
      art={
        <svg aria-hidden viewBox="0 0 160 160" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-0 h-full w-full">
          <rect width="160" height="160" fill="#fdf7f9" />
          {posts.map(([x, y, fill]) => (
            <g key={x}>
              <rect x={x} y={y} width="46" height="46" rx="8" fill={fill} />
              <circle cx={x + 12} cy={y + 12} r="4" fill="#fff" opacity=".85" />
              <rect x={x + 8} y={y + 32} width="22" height="4" rx="2" fill="#fff" opacity=".7" />
            </g>
          ))}
          <Fade id="ig-fade" />
        </svg>
      }
    />
  );
}
