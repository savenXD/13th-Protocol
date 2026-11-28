import { z } from "zod";
import { disconnect } from "@street-wolf/instagram/server";
import { requireRole } from "@/lib/server/access";
import { api, body, ok } from "@/lib/server/http";
import { requireBrowserUser } from "@/lib/server/session";

/** Forgets the stored token for a campaign. (The person can also remove the app inside Instagram's settings.) Admins only. */
export const POST = api(async (req) => {
  const user = await requireBrowserUser(req);
  const { campaign } = await body(req, z.object({ campaign: z.string().min(1).max(64) }));
  await requireRole(campaign, user._id, "admin");
  await disconnect(campaign);
  return ok({ connected: false });
});
