// Thin client for the Instagram API with Instagram Login (official; no password, no scraping). Pure functions with an
// injectable fetch so they can be tested without the network. Endpoints and scopes follow Meta's "Business Login for Instagram":
// https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/business-login
// Never log a token or a full response: callers get a GraphError with a short message instead.

export const AUTHORIZE_URL = "https://www.instagram.com/oauth/authorize";
export const TOKEN_URL = "https://api.instagram.com/oauth/access_token";
export const GRAPH = "https://graph.instagram.com";

/** Least privilege: only what the switched-on features need. Basic is always required. */
export const SCOPES = [
  "instagram_business_basic",
  "instagram_business_manage_comments",
  "instagram_business_manage_messages",
  "instagram_business_content_publish",
  "instagram_business_manage_insights",
] as const;

type Fetch = typeof fetch;

export class GraphError extends Error {
  constructor(message: string, readonly status?: number) {
    super(message);
    this.name = "GraphError";
  }
}

export type OAuthConfig = { appId: string; appSecret: string; redirectUri: string };

export function authorizeUrl(cfg: Pick<OAuthConfig, "appId" | "redirectUri">, state: string, scopes: readonly string[] = SCOPES) {
  const u = new URL(AUTHORIZE_URL);
  u.search = new URLSearchParams({
    client_id: cfg.appId,
    redirect_uri: cfg.redirectUri,
    response_type: "code",
    scope: scopes.join(","),
    state,
  }).toString();
  return u.toString();
}

async function json(res: Response): Promise<Record<string, unknown>> {
  let data: Record<string, unknown> = {};
  try {
    data = (await res.json()) as Record<string, unknown>;
  } catch {
    // Not JSON: fall through to the status check below.
  }
  if (!res.ok || data.error || data.error_message) {
    const e = (data.error ?? data) as { message?: string; error_message?: string; error_user_msg?: string };
    const msg = e.error_user_msg ?? e.message ?? e.error_message ?? (typeof data.error === "string" ? data.error : "") ?? "";
    throw new GraphError(String(msg || `Instagram answered ${res.status}`).slice(0, 200), res.status);
  }
  return data;
}

/** Step 1: the one-time `code` from the redirect becomes a short-lived token (1 hour). */
export async function exchangeCode(cfg: OAuthConfig, code: string, f: Fetch = fetch) {
  const res = await f(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: cfg.appId, client_secret: cfg.appSecret, grant_type: "authorization_code", redirect_uri: cfg.redirectUri, code }),
  });
  const d = await json(res);
  // Meta documents both shapes over time: { data: [ { access_token, user_id, permissions } ] } and a flat object.
  const row = (Array.isArray(d.data) ? d.data[0] : d) as { access_token?: string; user_id?: string | number; permissions?: string | string[] };
  if (!row?.access_token) throw new GraphError("Instagram did not return an access token");
  const permissions = Array.isArray(row.permissions) ? row.permissions : typeof row.permissions === "string" ? row.permissions.split(",") : [];
  return { accessToken: row.access_token, userId: row.user_id != null ? String(row.user_id) : null, permissions };
}

/** Step 2: short-lived token becomes a long-lived one (60 days). Needs the app secret, so it only runs on the server. */
export async function toLongLived(cfg: Pick<OAuthConfig, "appSecret">, shortToken: string, f: Fetch = fetch) {
  const u = new URL(`${GRAPH}/access_token`);
  u.search = new URLSearchParams({ grant_type: "ig_exchange_token", client_secret: cfg.appSecret, access_token: shortToken }).toString();
  const d = await json(await f(u));
  return tokenOf(d);
}

/** Long-lived tokens must be at least 24 hours old and not expired; the result is valid for another 60 days. */
export async function refreshToken(token: string, f: Fetch = fetch) {
  const u = new URL(`${GRAPH}/refresh_access_token`);
  u.search = new URLSearchParams({ grant_type: "ig_refresh_token", access_token: token }).toString();
  return tokenOf(await json(await f(u)));
}

function tokenOf(d: Record<string, unknown>) {
  const accessToken = d.access_token;
  const expiresIn = Number(d.expires_in);
  if (typeof accessToken !== "string" || !accessToken) throw new GraphError("Instagram did not return an access token");
  return { accessToken, expiresInSec: Number.isFinite(expiresIn) && expiresIn > 0 ? expiresIn : 60 * 24 * 3600 };
}

export type Profile = { igUserId: string | null; username: string; accountType: string | null };

export async function getProfile(token: string, f: Fetch = fetch): Promise<Profile> {
  const u = new URL(`${GRAPH}/me`);
  u.search = new URLSearchParams({ fields: "user_id,username,account_type", access_token: token }).toString();
  const d = (await json(await f(u))) as { user_id?: string | number; id?: string | number; username?: string; account_type?: string };
  if (!d.username) throw new GraphError("Could not read the Instagram profile");
  const id = d.user_id ?? d.id;
  return { igUserId: id != null ? String(id) : null, username: d.username, accountType: d.account_type ?? null };
}
