import "server-only";
import { env } from "./env";

/** The Meta app settings, or null when INSTAGRAM_APP_ID / INSTAGRAM_APP_SECRET are not set (the UI then says what to set up). */
export function instagramConfig() {
  if (!env.instagramAppId || !env.instagramAppSecret) return null;
  // Must match, character for character, a "Valid OAuth Redirect URI" in the Meta app dashboard.
  return { appId: env.instagramAppId, appSecret: env.instagramAppSecret, redirectUri: `${env.appUrl}/api/instagram/callback` };
}
