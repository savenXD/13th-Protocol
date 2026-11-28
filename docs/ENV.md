# Environment variables

Every variable the code reads today, plus the ones the hackathon modules will need. Taken from a search of the code for
`process.env` (2026-11-28); if you add one, add it here, in `apps/web/.env.example`, and read it through
`apps/web/lib/server/env.ts`.

## Where they go

| App | File (git-ignored) | Template |
| --- | --- | --- |
| Web app (`apps/web`) | `apps/web/.env.local` | `apps/web/.env.example` |
| Local scraper (`apps/scraper`) | `apps/scraper/data/config.json` (written by `setup`), or env vars | none needed |
| MCP server (`apps/mcp`, planned) | its own env (set by Claude's MCP config) | added with the app |

Next.js reads `.env.local` from `apps/web`, not from the repo root. A root `.env` is read by nothing.

## What you need to start

**Nothing.** `pnpm dev` writes `apps/web/.env.local` with the three local defaults and starts an embedded database. To begin
from the template instead, copy it: `cp apps/web/.env.example apps/web/.env.local`. Its `MONGODB_URI` is the exact value that
tells `pnpm dev` to start the embedded database.

## Web app: existing (read by code today)

| Variable | Needed? | Default | What it does |
| --- | --- | --- | --- |
| `MONGODB_URI` | yes | written by `pnpm dev` | Database. Local: `mongodb://127.0.0.1:27017`. Production: Atlas. |
| `MONGODB_DB` | no | `streetwolf` | Database name |
| `MONGODB_POOL` | no | `50` | Connections per server instance (serverless: about `10`) |
| `NEXT_PUBLIC_SITE_URL` | prod | `http://localhost:3000` | Used in emailed links and the Google redirect. Baked in at build time. |
| `RESEND_API_KEY`, `EMAIL_FROM` | no | log only | Real emails. Without them, links print in the server log (and on the page in dev). |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | no | off | "Continue with Google" |
| `CRON_SECRET` | prod | off | Lets a cron retry failed emails (`POST /api/internal/outbox`) |
| `APP_SECRET` | prod | dev key | Encrypts secrets stored in the DB (AES-GCM, invite links today). Falls back to `CRON_SECRET`. |
| `SESSION_DAYS` | no | `30` | Login length |
| `TRUSTED_PROXY_HOPS` | no | `1` | For rate limits behind a proxy |
| `ENSURE_INDEXES` | no | on | `false` skips index creation and migrations at boot (serverless) |
| `NEXT_PUBLIC_GITHUB_REPO` | no | `savenXD/Street-Wolf` | Repo linked from the site |
| `NEXT_PUBLIC_SELF_HOSTED` | no | `false` | Self-hosted wording on the site |
| `NEXT_PUBLIC_GSC_VERIFICATION` | no | none | Google Search Console tag |
| `NEXT_DIST_DIR` | no | `.next` | Build folder (tests use `.next-e2e`, CI `.next-check`) |

## Web app: hackathon (planned; nothing reads these yet)

| Variable | Module | Needed for | Notes |
| --- | --- | --- | --- |
| `DRY_RUN` | all | everything that sends or posts | Default `true` (demo mode). Only the exact value `false` turns real sending on. Read today (`env.dryRun`, shown on the Instagram screen); nothing sends yet. See DECISIONS #14. |
| `ANTHROPIC_API_KEY` | 1, 3, 4 | `packages/ai` | Server only. Without it, AI features answer "AI is not configured". |
| `ANTHROPIC_MODEL` | 1, 3, 4 | `packages/ai` | Optional override; the default is set in `packages/ai/src/client.ts`. |
| `INSTAGRAM_APP_ID`, `INSTAGRAM_APP_SECRET` | 2 | **read today:** connect (2.1), token storage and refresh (2.2) | The "Instagram app ID/secret" from the Meta app. Redirect URL is `{NEXT_PUBLIC_SITE_URL}/api/instagram/callback`. Steps: [INSTAGRAM_SETUP.md](./INSTAGRAM_SETUP.md). Needs `APP_SECRET` to store the token. |
| `INSTAGRAM_WEBHOOK_VERIFY_TOKEN` | 2 | webhooks (2.3) | A random string you pick and also enter in the Meta dashboard. |
| `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_BUSINESS_ACCOUNT_ID`, `WHATSAPP_WEBHOOK_VERIFY_TOKEN` | 1.8 | WhatsApp Cloud API | Placeholders until DECISIONS #9 (send method) is closed. |

Per-user Instagram access tokens are **not** env vars: they are stored encrypted in the database (proposed key: `APP_SECRET`).
See [SECURITY.md](../SECURITY.md).

## MCP server (planned)

| Variable | Notes |
| --- | --- |
| `SW_API_URL` | Street Wolf address, e.g. `http://localhost:3000` (same name the scraper uses) |
| `SW_AGENT_TOKEN` | A scoped **agent** token from Settings → Integrations. Agent tokens don't exist yet (docs/MCP.md): today's tokens are scraper-only. |

## Local scraper (existing)

`SW_API_URL`, `SW_TOKEN` (override `data/config.json`), `SW_MODE` (`click`/`tabs`), `SW_WORKERS`, `SW_CONCURRENCY`,
`SW_HEADLESS`, `SW_FREE_PROXIES`, `SW_DATA_DIR`, `SW_DEBUG`. The installers read `SW_RELEASES`. Details: `apps/scraper/README.md`.

## Scripts and tests (existing)

| Variable | Used by | What |
| --- | --- | --- |
| `PORT`, `PERSIST` | `scripts/dev-db.mjs` | DB port (27017); `PERSIST=1` keeps data in `.data/mongo` |
| `MONGOMS_DISTRO`, `MONGOMS_VERSION` | `scripts/dev-db.mjs` | Embedded MongoDB build (`ubuntu-22.04`, `7.0.14`) |
| `BASE`, `MONGODB_URI`, `MONGODB_DB` | `scripts/e2e*.mjs`, `load.mjs` | Test server address and a **throwaway** DB. Never your `.env.local` DB. |
| `CHROME` | `scripts/e2e-browser.mjs` | Browser path |
| `N`, `CONCURRENCY` | `scripts/load.mjs` | Load-test size |

## Rules

* Never commit `.env.local` or any real value. `.gitignore` blocks `.env*` except `.env.example`.
* Server secrets never get the `NEXT_PUBLIC_` prefix: that prefix ships the value to every browser.
* Each developer has their own keys (or uses demo mode). Share keys privately, never in git, issues or PRs.
