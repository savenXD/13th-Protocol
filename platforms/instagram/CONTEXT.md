# Instagram: context log

Running notes for this platform, newest first. Whoever works here (person or AI agent) adds an entry when they finish
something, decide something, or leave something half done. Write for someone who has never seen the work.
Format and where other notes go: [../../docs/WORKING-TOGETHER.md](../../docs/WORKING-TOGETHER.md).

**Owner:** _name_

## Current state

Demo mode. Instagram is a pickable platform in "Build your stack" with official-API features; ticking any adds a tile to the
campaign page that opens a demo Connect screen (`ui/instagram-home.tsx`). No server module, no Instagram calls, no scraper
registration (Instagram is not in the scraper download).

## Log

### 2026-11-29 · Instagram inside the campaign, official API, demo mode
Did:        manifest rewritten (comments, dm, engage, post, insights; scrape kept but "not available"); `web.ts`, tile and
            `ui/instagram-home.tsx` added; route `apps/web/app/dashboard/instagram/[id]`; tile registered in `platform-tiles.tsx`;
            `Category` gained `"analyze"` (SDK + picker)
Decided:    no Instagram password anywhere (OAuth only, see README); status `building` = demo mode; the demo connection is
            per campaign, in this browser only
Touched:    shared: `packages/platform-sdk/src/index.ts`, `platform-tiles.tsx`, `platforms-step.tsx`, `pnpm-lock.yaml`. A dashboard sidebar was tried and removed: everything for a
            platform lives inside its own tile and screens, so Instagram and Google Maps stay isolated
Open:       Meta developer app (free) for OAuth; where encrypted tokens live (new collection, `InstagramConnection` draft type)

### 2026-11-28 · skeleton and alignment docs
Did:        folder, manifest and stubs exist; docs added so the platform fits the others and MCP later
Decided:    Instagram lists are a hashtag or niche; the structural change from "city" to a general list is still open (docs/ROADMAP.md)
Touched:    none
Open:       how the logged-in Instagram account is connected to the local scraper and kept safe from bans
