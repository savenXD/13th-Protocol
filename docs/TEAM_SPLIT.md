# Team split

Two developers, split by module so we rarely touch the same files. Fill in the names and keep this current.

| | Name | GitHub | Owns |
| --- | --- | --- | --- |
| **Dev A** | _fill in_ | `@DEV_A_USERNAME` | Module 1 (lead gen AI and outreach), Module 3 (content), `packages/ai` |
| **Dev B** | _fill in_ | `@DEV_B_USERNAME` | Module 2 (Instagram), Module 4 (analysis), `apps/mcp`, the API contract |

Why this split: each person's modules feed each other inside their own half. Module 3's voice and AI-ness check are used by
Module 1's messages (Dev A), and Instagram insights from Module 2 feed Module 4's dashboards (Dev B). The two halves meet at a few
typed contracts (below), not in the same files.

## Who owns which folders

Paths marked *(planned)* don't exist yet; they are created in the scaffold step. Exact API paths are fixed in
`docs/API_FOR_MCP.md`.

| Folder / file | Owner |
| --- | --- |
| `platforms/google-maps/` (incl. `outreach/whatsapp`) | Dev A |
| `packages/ai/` *(planned)*, except `src/insights.ts` | Dev A |
| Brand Brain and Content Calendar pages, their components and API routes in `apps/web` *(planned)* | Dev A |
| Lead analysis, scoring, messages, follow-ups, opt-out routes in `apps/web` *(planned)* | Dev A |
| `platforms/instagram/` | Dev B |
| `packages/ai/src/insights.ts` *(planned)* | Dev B |
| Inbox and Insights pages, their components, reports and analysis API routes in `apps/web` *(planned)* | Dev B |
| `apps/mcp/` *(planned)*, `docs/API_FOR_MCP.md` *(planned)*, `docs/MCP.md` | Dev B |
| `platforms/reddit/`, `platforms/x/` | nobody (out of scope for the hackathon) |

## Shared files: announce, keep small, merge first

Both of us need these. **Before editing one, say so in chat. Make the change in its own small PR (`chore(shared): …`), get the
other dev's approval, merge it first, and both pull `main` before building on it.**

| File | Why it is shared |
| --- | --- |
| `packages/db/src/types.ts`, `indexes.ts`, `docs/DATABASE.md` | Every collection and field; these three move together |
| `packages/platform-sdk/src/index.ts` | The contract every platform follows |
| `apps/web/lib/platforms.ts`, `apps/web/lib/presets.ts` | Platform and feature registry (validated at load) |
| `apps/web/components/dashboard/platform-tiles.tsx`, `shell.tsx` | Campaign tiles and the dashboard shell |
| `apps/web/lib/workspace.tsx` | The store; large, never edit in parallel |
| `apps/web/kit/*` | The only door from a platform into the web app |
| `apps/web/lib/server/env.ts`, `apps/web/.env.example`, `docs/ENV.md` | Every env var |
| `apps/web/package.json`, `apps/web/next.config.ts`, root `package.json`, `pnpm-lock.yaml` | Dependencies (one person at a time) |
| `docs/API_FOR_MCP.md` | The API contract both of us and the MCP agree on (no single route registry file exists) |
| `STREET_WOLF_FINAL_PLAN.md`, `docs/TASKS.md` | Edit only your own module's rows |
| `docs/DECISIONS.md`, `.github/*`, `AGENTS.md`, `README.md` | Project-wide rules |

The full list from before the hackathon is in [WORKING-TOGETHER.md](./WORKING-TOGETHER.md); this table adds the new files.

## Contracts between the two halves

When one person's work feeds the other's, agree on the **type first** (merged as a small shared PR), then each builds their side
against it. Use demo data until the real producer exists.

| Contract | Producer | Consumer | Shape lives in |
| --- | --- | --- | --- |
| `BrandProfile` (3.1) | Dev A | Dev B (reply drafts 2.4, brand score 4.8) | `packages/db` draft type |
| AI-ness score `{score, issues}` (3.4) | Dev A | Dev B (content quality 4.6) | `packages/ai/src/ai-score.ts` |
| Reply intent labels (1.9) | Dev A | Dev B (DM inbox 2.6, intent mix 4.5) | `packages/ai/src/intent.ts` |
| Publish a post (2.7) | Dev B | Dev A (scheduler 3.7) | `platforms/instagram/server.ts` |
| `PostMetrics` (2.8) and weekly insights (4.7) | Dev B | Dev A (learning loop 3.9) | `packages/db` draft type, `packages/ai/src/insights.ts` |
| Street Wolf endpoints | both | Dev B (MCP) | `docs/API_FOR_MCP.md` |

## Order of work (follows the plan's build order)

| Step | Dev A | Dev B |
| --- | --- | --- |
| 1 | `packages/ai` foundation, 3.1 brand profile (BeatBand seed) | 2.1 to 2.2 Instagram connect and token storage (demo mode) |
| 2 | 3.4 AI-ness checker, 3.2 to 3.3, then 1.5 to 1.7 | 2.3 to 2.4 webhooks and reply drafts, 2.8 insights |
| 3 | 3.5 to 3.7 calendar and scheduler (uses 2.7) | 4.1 to 4.6 dashboards, 2.7 publish |
| 4 | 1.8 to 1.11 outreach in demo mode | 4.7 to 4.9 weekly insights and reports |
| 5 | 3.8 to 3.9, BeatBand demo data | `apps/mcp`, 4.10 pipeline view |

If time runs out, cut from the bottom (plan section 6) and keep the loop from lead to content to analysis working.
