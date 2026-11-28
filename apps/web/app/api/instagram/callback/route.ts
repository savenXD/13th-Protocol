import { NextResponse } from "next/server";
import { col } from "@street-wolf/db";
import { exchangeCode, GraphError, saveConnection } from "@street-wolf/instagram/server";
import { requireRole } from "@/lib/server/access";
import { env } from "@/lib/server/env";
import { api } from "@/lib/server/http";
import { instagramConfig } from "@/lib/server/instagram";
import { currentUser } from "@/lib/server/session";

/** Where Instagram sends the person back after they press Allow (or Cancel). Exchanges the one-time code and stores the sealed token. */
export const GET = api(async (req) => {
  const q = req.nextUrl.searchParams;
  const back = (campaignId: string | null, key: "ig" | "ig_error", value: string) =>
    NextResponse.redirect(`${env.appUrl}${campaignId ? `/dashboard/instagram/${campaignId}` : "/dashboard"}?${key}=${encodeURIComponent(value)}`);

  const state = q.get("state");
  // The state is single use (deleted as it is read), so a replayed or forged callback finds nothing.
  const saved = state ? await (await col("oauthStates")).findOneAndDelete({ _id: state }) : null;
  if (!saved?.campaignId || !saved.userId || saved.expiresAt.getTime() < Date.now()) return back(null, "ig_error", "That connect link expired. Start again.");

  try {
    if (q.get("error")) return back(saved.campaignId, "ig_error", "Connecting was cancelled, nothing was changed.");
    const code = q.get("code");
    const cfg = instagramConfig();
    const user = await currentUser(req);
    if (!code || !cfg) return back(saved.campaignId, "ig_error", "Instagram didn't send what we need. Start again.");
    // Whoever finishes must be the person who started, and still an admin of the campaign.
    if (!user || user._id !== saved.userId) return back(saved.campaignId, "ig_error", "Sign in as the same person who started connecting.");
    await requireRole(saved.campaignId, user._id, "admin");
    // Instagram appends "#_" to the code in some responses; it is not part of the code.
    const short = await exchangeCode(cfg, code.replace(/#_$/, ""));
    await saveConnection(cfg, { campaignId: saved.campaignId, userId: user._id, shortToken: short.accessToken, igUserIdHint: short.userId, permissions: short.permissions });
    return back(saved.campaignId, "ig", "connected");
  } catch (e) {
    return back(saved.campaignId, "ig_error", e instanceof GraphError ? e.message : "Could not connect Instagram. Try again.");
  }
});
