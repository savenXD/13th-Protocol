import { connectionView } from "@street-wolf/instagram/server";
import { env } from "@/lib/server/env";
import { api, bad, ok } from "@/lib/server/http";
import { instagramConfig } from "@/lib/server/instagram";
import { requireRole } from "@/lib/server/access";
import { requireBrowserUser } from "@/lib/server/session";

/** Is Instagram set up on this server, and is this campaign connected? Never returns a token. */
export const GET = api(async (req) => {
  const user = await requireBrowserUser(req);
  const campaign = req.nextUrl.searchParams.get("campaign");
  if (!campaign) throw bad("Which campaign?");
  await requireRole(campaign, user._id);
  const redirectUri = instagramConfig()?.redirectUri ?? `${env.appUrl}/api/instagram/callback`;
  return ok({ configured: !!instagramConfig(), dryRun: env.dryRun, redirectUri, connection: await connectionView(campaign) });
});
