# X: scraping

Finds leads on X from a topic or search and streams them into the campaign's sheet.

```
worker/   runs inside the downloadable scraper (apps/scraper). Exports a ScrapeWorker for tool "x"
server/   what the web API calls: checks a scrape setup before a job is queued (like google-maps/scrape/server/job-input.ts)
ui/       the setup screen and the list screen, in X's own look
```

Aligned with the others:

* **Worker is self-contained.** It ships alone in the scraper download: runtime imports only from its own folder,
  `../../fields` and `node:`; everything else is `import type`. `pnpm check:platforms` enforces it.
* **Columns come from `../fields.ts`** (text, postUrl, username, displayName, ...). Sheet columns are found by key, never by position.
* **Setup is validated in `server/`** with a `zod` schema. The same schema is what the MCP tool `x_find_posts` will reuse, so keep
  it free of UI concerns. Starting a scrape queues a job; it never blocks.
* **Rows go through the job:** the scraper claims it, posts rows to `/api/ingest`, they appear live. Campaign data changes use
  the store (`@/kit/store`), not direct API calls from screens.
* Notes about this folder go in [../CONTEXT.md](../CONTEXT.md).
