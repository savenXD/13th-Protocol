# Instagram (skeleton)

Nothing here runs yet. The folder has the same shape as `platforms/google-maps`, so building a feature means filling in
the matching folder. Part of the **D2C** preset (coming soon). Rules: [../README.md](../README.md).

| Feature | Id | Status | Where |
| --- | --- | --- | --- |
| Scraping | `instagram:scrape` | planned | `scrape/` |
| DMs | `instagram:dm` | planned | `outreach/dm/` |
| Auto posting | `instagram:post` | planned | `post/` |

```
platform.ts             manifest: the three features above
fields.ts               columns Instagram can give (username, fullName, followers, following, email, phone, ...) and the scrape setup
scrape/
  worker/index.ts       the ScrapeWorker (stub). Real scraping goes in this folder
  server/               (empty) job input checks, like google-maps/scrape/server/job-input.ts
  ui/                   (empty) setup screen, list screen
outreach/dm/channel.ts    the Instagram DM channel: needs username, runs in the local scraper app (planned)
post/publisher.ts       posting: image, video, text
```

When the first feature is built, also add `web.ts` (screens + `Tiles`) and `server.ts`, like Google Maps, and wire them in
(see the table in ../README.md; `pnpm check:platforms` lists what's missing).

## Develop

`pnpm typecheck` and `pnpm lint` in this folder. Use only `@/kit/*`, `@street-wolf/core/*` and `@street-wolf/platform-sdk`;
never another platform.

## Open questions before building

* Before building: the structural items in `docs/ROADMAP.md` ("Before the second platform").
* Leads are grouped niche → city today. Instagram's lists are a hashtag or niche, so the `places` level becomes a general
  list first (see docs/ARCHITECTURE.md, "Adding Instagram, Reddit, LinkedIn…").
* Scraping and DMs need a logged-in Instagram account in the local scraper's browser. How that account is connected and kept
  safe from bans is not decided.

## Aligned with the rest

What every platform shares, so Instagram fits next to Google Maps and works with the others later:

* **Its own world.** Its own scraper, screens and manual controls live here and look the way Instagram needs. Only the backbone is
  shared: campaigns, lead storage, jobs, labels and stats. Never import another platform.
* **Same shape of data.** Scraped items become `ScrapedRow`s (`sourceId` + `cells` keyed by `fields.ts`). Leads and jobs carry
  `instagram` as their source, so Instagram data sits in the same collections as everyone else's without touching it.
* **Ready for MCP.** The product will be driven from Claude Code through MCP. Keep every action a typed function behind an API
  route, long work as jobs, and anything that reaches a person as prepare, approve, send. The rules and the expected tool
  names (`instagram_find_profiles`, `instagram_send_dm`, `instagram_post`) are in [../../docs/MCP.md](../../docs/MCP.md).
* **Local storage, shared schema.** Run `pnpm dev`; the database is embedded and local. New fields go in `packages/db`, optional,
  and are written up in `docs/DATABASE.md`. See [../../docs/LOCAL-DEV.md](../../docs/LOCAL-DEV.md).
* **Phone numbers belong to Google Maps.** WhatsApp and ElevenLabs live in `platforms/google-maps/outreach/`. This platform
  reaches people on Instagram itself.
* **Record your context.** Keep [CONTEXT.md](./CONTEXT.md) current (running log, newest first) and the README in each
  sub-folder accurate. Where each kind of note goes: [../../docs/WORKING-TOGETHER.md](../../docs/WORKING-TOGETHER.md).
