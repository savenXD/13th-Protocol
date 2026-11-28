# Security

## Reporting a problem

Found a vulnerability or a leaked secret? Don't open a public issue. Tell the maintainers privately (GitHub → Security →
"Report a vulnerability" if enabled, or message the repo owner directly).

## Secrets and tokens

* **Where they live:** app keys (Anthropic, Meta/Instagram, WhatsApp, Resend, Google) in environment variables only
  (`apps/web/.env.local` locally, the host's settings in production). Per-user tokens (an Instagram account's access token)
  go in the database **encrypted** (AES-GCM, like invite links today in `apps/web/lib/server/crypto.ts`), never in plain text.
  Tokens we issue (scraper and agent tokens) are stored only as a sha256 hash; the secret is shown once.
* **Never logged.** Don't `console.log` a token, a request with an `Authorization` header, or a provider's full response.
  The API logger records only request id, method, path, status and duration; keep it that way.
* **Never in browser code.** Anything with `NEXT_PUBLIC_` reaches every visitor. Provider calls happen on the server.
* **Never in git.** `.gitignore` blocks `.env*` (except `.env.example`), keys and certificates. Check `git diff --staged` before
  every commit.
* **Least privilege.** Ask Instagram/Meta and WhatsApp only for the permissions a feature needs, and list them in that
  platform's README. Agent tokens for MCP will carry a scope, so a scraper token can never read leads (docs/MCP.md).
* **Webhooks:** check the verify token on subscription, and check each incoming event's signature with the app secret before
  trusting it.

## Sending and posting

* **Demo mode by default** (`DRY_RUN=true`): nothing reaches a real person or account unless `DRY_RUN=false` is set on purpose.
* **Prepare, approve, send:** every message, reply, DM and post is a stored draft until a person approves it. An agent (MCP)
  can prepare drafts but cannot approve them.
* **Opt-in and opt-out:** message only people who agreed to it; every send checks the do-not-contact list and a rate limit.

## If a secret leaks

1. **Rotate it first** (create a new key at the provider, revoke the old one). Deleting the commit is not enough: git history
   and forks keep it.
2. Update `.env.local` and the host's settings with the new value.
3. Tell your teammate, and note what happened in the PR or chat.
