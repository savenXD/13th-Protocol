import { NextResponse } from "next/server";
import { col } from "@street-wolf/db";
import { authorizeUrl } from "@street-wolf/instagram/server";
import { requireRole } from "@/lib/server/access";
import { newToken } from "@/lib/server/crypto";
import { api, bad, HttpError } from "@/lib/server/http";
import { instagramConfig } from "@/lib/server/instagram";
import { rateLimit } from "@/lib/server/ratelimit";
import { requireBrowserUser } from "@/lib/server/session";

/** Starts "Connect Instagram": sends the browser to Instagram's own login page. We never see a password. Admins only. */
export const GET = api(async (req) => {
  const user = await requireBrowserUser(req);
  const campaign = req.nextUrl.searchParams.get("campaign");
  if (!campaign) throw bad("Which campaign?");
  await requireRole(campaign, user._id, "admin");
  await rateLimit("ig-connect", user._id, 20, 900);
  const cfg = instagramConfig();
  if (!cfg) throw new HttpError(501, "Instagram isn't set up on this server yet: set INSTAGRAM_APP_ID and INSTAGRAM_APP_SECRET (docs/ENV.md).", "not_configured");
  const state = newToken();
  await (await col("oauthStates")).insertOne({ _id: state, verifier: "", next: `/dashboard/instagram/${campaign}`, campaignId: campaign, userId: user._id, expiresAt: new Date(Date.now() + 10 * 60_000) });
  return NextResponse.redirect(authorizeUrl(cfg, state));
});
