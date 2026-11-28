# Street Wolf and MCP

**Status: not built yet.** This page is how it *will* be built, so everything written now (Google Maps, Instagram, Reddit, X)
is already shaped for it. Nothing here asks you to build MCP code today; it asks you to write platform code so MCP can wrap it
later without a rewrite.

## The idea in one paragraph

A coding agent (Claude Code, Cursor...) talks to a small **Street Wolf MCP server**. The agent does the thinking: who to
target, what to say. Street Wolf does the doing: scrape, message, call, post, report. The MCP server contains **no AI and no
business logic of its own**. It calls the same HTTP API the dashboard and the scraper already use, so whatever you can do by
clicking in the dashboard, an agent can do by calling a tool, and both see the same data.

```
Claude Code ──MCP (stdio)──► apps/mcp ──HTTPS + Bearer token──► apps/web  /api/agent/*  ──► database
 (reasons)                    (thin)                              (auth, roles, validation, storage)
                                                                          ▲
                           apps/scraper (local) claims the job ───────────┘  rows stream into the open sheet
```

* `apps/mcp` and `/api/agent/*` do not exist yet. They are added after the first platform features land.
* Scraping stays on the user's own computer. MCP never scrapes itself: it **queues a job**, the local scraper app (which must
  be running) claims it, and the leads appear in the dashboard live. This is the same flow as pressing Start in the sheet.
* Data stays local-first. See [LOCAL-DEV.md](./LOCAL-DEV.md).

## What "MCP-ready" means for your code

Follow these in every platform and you do not have to touch your code again when MCP arrives.

1. **No action lives only in a component.** If a person can do it by clicking, the logic is a plain function in the platform's
   `server.ts` or `<feature>/server/`, and a UI component only calls it. Components never hold the rules.
2. **Typed in, typed out.** Validate input with a `zod` schema and return plain JSON (strings, numbers, booleans, arrays,
   objects). No `Request`, no React, no class instances. The same schema serves the API route now and the MCP tool later.
3. **Long work is a job.** Starting returns an id straight away; a status call returns progress; results are read separately.
   Never block a call until the work is done. Scraping already works this way (`/api/jobs`).
4. **Anything that reaches a real person is two steps: prepare, then send.** Sending a message, placing a call, DMing, posting:
   first create a draft (stored, visible in the dashboard), then send it only after approval. Every send also checks the
   per-channel rate limit and the opt-out / do-not-contact list. An agent can prepare freely; it cannot skip the approval.
5. **Auth is token plus role, every time.** Agent calls use a Bearer token, then `requireRole` on the campaign, like every other
   handler (AGENTS.md rule 9; non-members get 404). Agent tokens will be separate from scraper tokens and carry a scope, so a
   scraper token can never read leads through the agent API.
6. **Stable ids, repeatable calls.** Callers may supply the id of what they create, and repeating the same call gives the same
   result. Agents retry.
7. **Errors are sentences.** Throw `HttpError` with a message an agent can act on ("This sheet has no phone column"), not a
   code or a stack trace.
8. **Small answers.** Return counts, ids and a short page of rows (default 50, with a cursor), not whole sheets.
9. **One feature id, one tool group.** Tools are named `<platformId>_<verb>` and belong to the feature ids in your
   `platform.ts` (`googlemaps_find_leads` belongs to `googlemaps:scrape`). Feature ids are forever (AGENTS.md rule 5); so are
   tool names once published.

## Where MCP code will go

```
apps/mcp/                  the MCP server (TypeScript, stdio). Registers tools; contains no platform logic
platforms/<name>/mcp.ts    (later) that platform's tool definitions: name, description, zod input, handler
apps/web/app/api/agent/    (later) token-authenticated routes the tools call
```

Like every other registry, `apps/mcp` lists the platforms it loads; a platform never registers itself and never imports
another platform or `apps/mcp`. A platform's handler calls only its own `server.ts` / API.

## Tool list (proposals; add yours here as you design them)

These are **names we expect**, not a commitment. Change a row freely before it ships; after it ships, treat it like a feature id.

| Tool | Platform | What it does | Backed by (today) |
| --- | --- | --- | --- |
| `list_campaigns` | shared | Campaigns, niches and cities the token can see | `/api/bootstrap` |
| `get_job_status` | shared | Progress and leads found for a job | `/api/jobs` |
| `get_leads` | shared | A page of rows from a sheet | sheet routes |
| `get_campaign_stats` | shared | Leads, outreached, converted, rate | `packages/core` stats |
| `googlemaps_find_leads` | Google Maps | Queue a scrape (niche, city, queries) | `POST /api/jobs`, `parseJobInput` |
| `googlemaps_send_whatsapp` | Google Maps | Prepare, then send, WhatsApp messages | planned (`outreach/whatsapp`) |
| `googlemaps_call_leads` | Google Maps | Prepare, then place ElevenLabs calls | planned (`outreach/elevenlabs`) |
| `reddit_find_threads` | Reddit | Queue a scrape of subreddits for buying intent | planned |
| `instagram_find_profiles` | Instagram | Queue a scrape of a hashtag or niche | planned |
| `x_find_posts` | X | Queue a scrape of a search or topic | planned |
| `<platform>_post` | each | Prepare, then publish a post | planned |

## How a Claude Code session will look

```
> find cafes in Pune that would partner with my coffee-bean brand
  streetwolf.googlemaps_find_leads(niche "Cafes", city "Pune")   -> job queued
  streetwolf.get_job_status(job)                                  -> 47 leads so far
  (the dashboard sheet fills live; the agent reads leads, writes a message per lead)
  streetwolf.googlemaps_send_whatsapp(prepare, 5 leads)           -> 5 drafts, waiting for approval
```

## Keep this page current

If you add or change a tool, an agent route, or a rule above, edit this file in the same commit and add a dated line to your
platform's `CONTEXT.md` (see [WORKING-TOGETHER.md](./WORKING-TOGETHER.md)).
