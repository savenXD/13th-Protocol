# Setup notes (hackathon extension)

2026-11-28 · read-only pass over the repo at `79be3f7` (branch `chore/framework-setup`) against `STREET_WOLF_FINAL_PLAN.md`
(the plan; source of truth for *what* we build). The repo docs below stay the source of truth for *how* code is shaped.

**Baseline:** `pnpm install --frozen-lockfile` OK (pnpm 12.16.1 via corepack). `pnpm check` OK: 4 platforms wired, 15/15 turbo
tasks, core tests 17 + 38 passed. Note: turbo needs a real `pnpm` on `PATH` (`npm i -g pnpm@12.16.1` or `corepack enable`).

## Rules we must obey (enforced by `pnpm check` unless marked)

1. A platform never imports another platform (lint, `platforms/eslint.base.mjs`).
2. A platform reaches `apps/web` only via `@/kit/ui|store|sheet|server` (lint). Need more: export it from `apps/web/kit` on purpose.
3. Dependency direction: `apps/web` → `platforms/*` → (`kit`, `packages/*`); packages import only packages.
4. Worker code (`scrape/worker/`) imports only `./`, `../../fields`, `node:`; the rest `import type` (`check-platforms`).
5. Feature ids are forever and start with the platform id (`instagram:dm`); renames only via `legacyFeatureIds` (load-time check).
6. Platforms are wired in the registries in `platforms/README.md`; adding `web.ts` forces a Tiles entry in `platform-tiles.tsx`.
7. Campaign data changes go through the store (`useWorkspace()`); every campaign API handler: `requireBrowserUser`/`requireUser`
   then `requireRole`; non-members get 404 (review).
8. MCP-ready code (`docs/MCP.md`, review): logic in functions behind API routes, zod in / plain JSON out, long work is a job,
   **prepare → approve → send** with rate limit + opt-out, tool names `<platformId>_<verb>`, permanent once shipped.
9. DB fields are optional and move together: `packages/db/src/types.ts` + `indexes.ts` + `docs/DATABASE.md`. Env reads go in
   `apps/web/lib/server/env.ts`. Next.js 16: read `node_modules/next/dist/docs/` before using a Next API.
10. Notes: platform `CONTEXT.md` (newest first), `docs/DECISIONS.md` (newest last), shared-file list in `docs/WORKING-TOGETHER.md`.

**Must pass:** `pnpm check` (wiring + typecheck + lint + test). CI (`ci.yml`, every push and PR) also runs
`pnpm --filter @street-wolf/web build`, `pnpm scraper:package` and both e2e suites, so it already gates PRs; no CI change needed.

## Plan vs repo: conflicts and proposed resolution

| # | Conflict | Proposed resolution |
| --- | --- | --- |
| C1 | Instagram skeleton is built for scraping + logged-in DMs (`instagram:scrape`, `dm` `runsIn: "local-worker"`); plan says official API only. | Keep every existing id (forever). Leave `instagram:scrape` `planned` and unbuilt. Add `instagram:connect`, `instagram:comments`, `instagram:insights`; set `dm`/`post` `runsIn: "server"`. |
| C2 | Plan statuses Live/Demo/Planned/TODO/Partial; SDK `Status` is `live`/`building`/`planned`. | Scaffold maps Demo/Partial → `building`, labels "demo mode" in UI and docs. Adding `"demo"` to the SDK is a shared-contract change: ask first. |
| C3 | Plan tool names (`create_lead_job`, `list_leads`, …) break the `<platformId>_<verb>` rule. | Platform tools prefixed (`googlemaps_find_leads`, `instagram_post`, `instagram_draft_replies`); cross-module tools unprefixed, as MCP.md allows for "shared" (`get_leads`, `set_brand_profile`, `get_insights`). Final list in `API_FOR_MCP.md`. |
| C4 | "Token from Settings → Integrations": those are scraper tokens (`swk_`, no scope), and MCP.md requires separate scoped agent tokens and `/api/agent/*` routes. | Mark agent tokens and `/api/agent/*` as **planned** in `API_FOR_MCP.md`; the MCP stub calls nothing. |
| C5 | Modules 3 and 4 are not platforms; the repo has no home for cross-platform features. | AI in `packages/ai` (server-only, never imported by workers or browser code); cross-module pages and routes in `apps/web` itself; Instagram API calls in `platforms/instagram/server.ts`. |
| C6 | 1.8 sends Google Maps leads by IG DM (cross-platform), and DECISIONS #9 says WhatsApp's send method is undecided, "ask before building". | Needs your decision (Q1). Cross-platform sends would be orchestrated by an `apps/web` route, never platform-to-platform. |
| C7 | ROADMAP "Before the second platform" (cities → lists, store clean-up) assumes Instagram scrapes into sheets. | Official-API Instagram makes no lead sheets, so these don't block Module 2. Record it in DECISIONS. |
| C8 | Plan says the status tables are the only tracker; `TASKS.md` with a status column duplicates them. | `TASKS.md` holds owner + branch; status is copied from the plan in the same commit, and the plan wins. |

## Other findings

* No `.env.example` exists, though `docs/ARCHITECTURE.md` says `cp apps/web/.env.example`. Next reads env from `apps/web`, so it goes there.
* `.gitignore` covered `.env`, `.env.local`, `.data/`, `dist`, but not `.env.*` or `.next-check` (used by CI); `apps/web/.gitignore`'s
  `.env*` would also have hidden `.env.example`. Fixed in this branch; every env var is listed in [ENV.md](./ENV.md).
* `docs/WORKING-TOGETHER.md` already has an owner table and a longer shared-file list (also `platform-tiles.tsx`, `workspace.tsx`, `kit/*`,
  `platform-sdk`, `apps/web/package.json`, `next.config.ts`). `TEAM_SPLIT.md` should extend it, not replace it.
* Scraper installers download from `savenXD/Street-Wolf`, but this repo is `13th-Protocol` (ROADMAP item; out of scope).
* Tests are plain `tsx test/*.test.ts` scripts printing `N passed, 0 failed`, with no test framework; new packages copy that.
* The checkout lives under OneDrive; syncing `node_modules` can cause file locks. Exclude the folder from sync or move it.

## Open questions

* **Q1** Outreach: is WhatsApp **Cloud API** the chosen send method (closes DECISIONS #9)? Is IG DM to Google Maps leads (1.8) in scope?
* **Q2** Add `"demo"` to the SDK `Status` type (C2), or keep `building` + a "demo mode" label?
* **Q3** Confirm the MCP naming in C3: tool names become permanent once shipped.
* **Q4** Should `instagram:scrape` and the stub worker stay as they are (my default), or be marked "not planned" in their descriptions?
* **Q5** Is the 1.4 "find a lead's Instagram handle" done from the business's website (Google Maps' `enrich.ts`)? That stays in Google Maps.
