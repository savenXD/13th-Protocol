# Reddit: scraping

Finds leads on Reddit from a subreddit and streams them into the campaign's sheet.

```
worker/   runs inside the downloadable scraper (apps/scraper). Exports a ScrapeWorker for tool "reddit"
server/   what the web API calls: checks a scrape setup before a job is queued (like google-maps/scrape/server/job-input.ts)
ui/       the setup screen and the list screen, in Reddit's own look
```

Aligned with the others:

* **Worker is self-contained.** It ships alone in the scraper download: runtime imports only from its own folder,
  `../../fields` and `node:`; everything else is `import type`. `pnpm check:platforms` enforces it.
* **Columns come from `../fields.ts`** (title, body, username, karma, score, comments, ...). Sheet columns are found by key, never by position.
* **Setup is validated in `server/`** with a `zod` schema. The same schema is what the MCP tool `reddit_find_threads` will reuse, so keep
  it free of UI concerns. Starting a scrape queues a job; it never blocks.
* **Rows go through the job:** the scraper claims it, posts rows to `/api/ingest`, they appear live. Campaign data changes use
  the store (`@/kit/store`), not direct API calls from screens.
* Notes about this folder go in [../CONTEXT.md](../CONTEXT.md).
