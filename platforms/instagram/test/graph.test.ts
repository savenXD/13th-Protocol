// Run: pnpm test (inside platforms/instagram). Uses a fake fetch: no network, no real account.
import { authorizeUrl, exchangeCode, GraphError, getProfile, refreshToken, SCOPES, toLongLived } from "../server/graph";

let passed = 0;
let failed = 0;
const ok = (name: string, cond: boolean) => {
  console.log(`  ${cond ? "ok  " : "FAIL"} ${name}`);
  if (cond) passed++;
  else failed++;
};
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const cfg = { appId: "123", appSecret: "shh", redirectUri: "https://example.test/api/instagram/callback" };

// authorize URL
{
  const u = new URL(authorizeUrl(cfg, "st4te"));
  ok("authorize host", u.origin === "https://www.instagram.com" && u.pathname === "/oauth/authorize");
  ok("authorize params", u.searchParams.get("client_id") === "123" && u.searchParams.get("response_type") === "code" && u.searchParams.get("state") === "st4te");
  ok("authorize redirect_uri kept", u.searchParams.get("redirect_uri") === cfg.redirectUri);
  ok("authorize asks for every scope", SCOPES.every((s) => u.searchParams.get("scope")!.split(",").includes(s)));
}

// code exchange: both documented response shapes
{
  let sent: URLSearchParams | undefined;
  const a = await exchangeCode(cfg, "CODE", (async (_u: unknown, init?: RequestInit) => ((sent = init?.body as URLSearchParams), reply({ data: [{ access_token: "short1", user_id: 42, permissions: "a,b" }] }))) as typeof fetch);
  ok("exchange: nested shape", a.accessToken === "short1" && a.userId === "42" && a.permissions.join() === "a,b");
  ok("exchange: sends code and secret in the POST body", sent?.get("code") === "CODE" && sent?.get("client_secret") === "shh" && sent?.get("grant_type") === "authorization_code");
  const b = await exchangeCode(cfg, "CODE", (async () => reply({ access_token: "short2", user_id: "7" })) as unknown as typeof fetch);
  ok("exchange: flat shape", b.accessToken === "short2" && b.userId === "7" && b.permissions.length === 0);
}

// long-lived and refresh
{
  let url = "";
  const l = await toLongLived(cfg, "short1", (async (u: URL) => ((url = String(u)), reply({ access_token: "long1", token_type: "bearer", expires_in: 5184000 }))) as unknown as typeof fetch);
  ok("long-lived token", l.accessToken === "long1" && l.expiresInSec === 5184000);
  ok("long-lived uses ig_exchange_token on graph.instagram.com", url.startsWith("https://graph.instagram.com/access_token?") && url.includes("grant_type=ig_exchange_token"));
  const r = await refreshToken("long1", (async (u: URL) => ((url = String(u)), reply({ access_token: "long2", expires_in: 5184000 }))) as unknown as typeof fetch);
  ok("refresh token", r.accessToken === "long2" && url.includes("grant_type=ig_refresh_token") && url.includes("/refresh_access_token"));
  const d = await toLongLived(cfg, "x", (async () => reply({ access_token: "t" })) as unknown as typeof fetch);
  ok("missing expires_in falls back to 60 days", d.expiresInSec === 60 * 24 * 3600);
}

// profile
{
  const p = await getProfile("tok", (async () => reply({ user_id: "99", username: "beatband", account_type: "BUSINESS" })) as unknown as typeof fetch);
  ok("profile", p.igUserId === "99" && p.username === "beatband" && p.accountType === "BUSINESS");
  const q = await getProfile("tok", (async () => reply({ id: "5", username: "x" })) as unknown as typeof fetch);
  ok("profile falls back to id", q.igUserId === "5" && q.accountType === null);
}

// errors become short, readable GraphErrors and never echo a token
{
  const bad = (async () => reply({ error: { message: "Invalid OAuth access token", code: 190 } }, 400)) as unknown as typeof fetch;
  for (const [name, run] of [
    ["exchange", () => exchangeCode(cfg, "c", bad)],
    ["long-lived", () => toLongLived(cfg, "t", bad)],
    ["refresh", () => refreshToken("t", bad)],
    ["profile", () => getProfile("t", bad)],
  ] as const) {
    let err: unknown;
    try {
      await run();
    } catch (e) {
      err = e;
    }
    ok(`${name}: Graph error becomes GraphError`, err instanceof GraphError && err.message === "Invalid OAuth access token" && err.status === 400);
  }
  let e2: unknown;
  try {
    await getProfile("secret-token", (async () => new Response("<html>oops</html>", { status: 502 })) as unknown as typeof fetch);
  } catch (e) {
    e2 = e;
  }
  ok("non-JSON failure is readable and has no token", e2 instanceof GraphError && e2.message.includes("502") && !e2.message.includes("secret-token"));
}

console.log(`\n${passed} passed, ${failed} failed`);
if (failed) process.exit(1);
