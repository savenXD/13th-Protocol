import { z } from "zod";
import { env } from "@/lib/server/env";
import { api, body, HttpError, ok, safeNext } from "@/lib/server/http";
import { COOKIE, cookieOptions, createSession } from "@/lib/server/session";
import { upsertUser } from "@/lib/server/users";

/** Local development only: one click signs in as a fixed developer account. Does not exist in production builds. */
const DEV_EMAIL = "dev@streetwolf.local";

export const POST = api(async (req) => {
  if (env.prod) throw new HttpError(404, "Not found", "not_found");
  const { next } = await body(req, z.object({ next: z.string().optional() }));
  const user = await upsertUser({ email: DEV_EMAIL, name: "Developer" });
  const { token, maxAge } = await createSession(user._id, req);
  const res = ok({ next: safeNext(next) });
  res.cookies.set(COOKIE, token, cookieOptions(maxAge));
  return res;
});
