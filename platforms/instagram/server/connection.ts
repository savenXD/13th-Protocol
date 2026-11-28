import "server-only";
import { col, type InstagramConnection } from "@street-wolf/db";
import { seal, unseal } from "@/kit/server";
import { getProfile, GraphError, refreshToken, toLongLived, type OAuthConfig } from "./graph";

const DAY = 24 * 3600 * 1000;

/** What the browser may see about a connection. Never the token. */
export type ConnectionView = { connected: true; username: string; accountType: string | null; scopes: string[]; expiresAt: number } | { connected: false };

const view = (c: InstagramConnection | null): ConnectionView =>
  c ? { connected: true, username: c.username, accountType: c.accountType, scopes: c.scopes, expiresAt: c.tokenExpiresAt.getTime() } : { connected: false };

export async function connectionView(campaignId: string): Promise<ConnectionView> {
  return view(await (await col("instagramConnections")).findOne({ _id: campaignId }));
}

/** Finish the OAuth flow: short-lived token to long-lived, read the profile, store the token sealed. Replaces an older connection. */
export async function saveConnection(cfg: OAuthConfig, input: { campaignId: string; userId: string; shortToken: string; igUserIdHint: string | null; permissions: string[] }) {
  const long = await toLongLived(cfg, input.shortToken);
  const profile = await getProfile(long.accessToken);
  const igUserId = profile.igUserId ?? input.igUserIdHint;
  if (!igUserId) throw new GraphError("Instagram did not say which account this is");
  const tokenSealed = seal(long.accessToken);
  if (!tokenSealed) throw new GraphError("The server has no APP_SECRET, so it cannot store the Instagram token safely. Set APP_SECRET and try again.");
  const now = new Date();
  const doc = {
    campaignId: input.campaignId,
    connectedBy: input.userId,
    igUserId,
    username: profile.username,
    accountType: profile.accountType,
    tokenSealed,
    scopes: input.permissions,
    tokenExpiresAt: new Date(now.getTime() + long.expiresInSec * 1000),
    tokenRefreshedAt: now,
    updatedAt: now,
  };
  await (await col("instagramConnections")).updateOne({ _id: input.campaignId }, { $set: doc, $setOnInsert: { createdAt: now } }, { upsert: true });
  return view({ _id: input.campaignId, createdAt: now, ...doc });
}

export async function disconnect(campaignId: string) {
  await (await col("instagramConnections")).deleteOne({ _id: campaignId });
}

/**
 * The plain access token for a campaign's account, for server code that calls Instagram. Refreshes it first when it is within 20
 * days of expiring (allowed once the token is 24 hours old). Returns null when not connected or the token cannot be read.
 */
export async function accessTokenFor(campaignId: string): Promise<{ token: string; igUserId: string } | null> {
  const coll = await col("instagramConnections");
  const c = await coll.findOne({ _id: campaignId });
  if (!c) return null;
  let token = unseal(c.tokenSealed);
  if (!token) return null;
  const now = Date.now();
  if (c.tokenExpiresAt.getTime() < now) return null; // expired: the person must connect again
  if (c.tokenExpiresAt.getTime() - now < 20 * DAY && now - c.tokenRefreshedAt.getTime() > DAY) {
    try {
      const r = await refreshToken(token);
      const sealed = seal(r.accessToken);
      if (sealed) {
        token = r.accessToken;
        const at = new Date();
        await coll.updateOne({ _id: campaignId }, { $set: { tokenSealed: sealed, tokenExpiresAt: new Date(at.getTime() + r.expiresInSec * 1000), tokenRefreshedAt: at, updatedAt: at } });
      }
    } catch {
      // Keep using the current token until it really expires; the next call tries again.
    }
  }
  return { token, igUserId: c.igUserId };
}
