# Google Maps: scraping (the Google Maps service)

Finds local businesses by niche and city and streams them into the campaign's sheet. This is the only live scraper today, so
it is the pattern the other platforms copy.

```
worker/   runs inside the downloadable scraper (apps/scraper): maps.ts (the scrape), enrich.ts (email and socials from the
          business's site), read-detail.js, index.ts (the ScrapeWorker for tool "googlemaps")
server/   job-input.ts (which setups the API accepts), history.ts (past searches of a sheet)
ui/       maps-home.tsx (niches and cities), scrape-drawer.tsx (setup), scrape-bar.tsx (progress), tile.tsx
```

* **Flow:** Start queues a job (`POST /api/jobs`), the local scraper claims it, rows are posted to `/api/ingest` and appear live.
  The scraper app has to be running on the user's computer.
* **Worker is self-contained** (own folder, `../../fields`, `node:`, type-only imports); `pnpm check:platforms` enforces it.
* **The phone column** it fills is what WhatsApp (`../outreach/whatsapp`) and ElevenLabs (`../outreach/elevenlabs`) use.
* **MCP:** `job-input.ts` is the validation an agent tool (`googlemaps_find_leads`) will reuse. Keep it free of UI concerns.
  See [../../../docs/MCP.md](../../../docs/MCP.md).
* Notes go in [../CONTEXT.md](../CONTEXT.md).
