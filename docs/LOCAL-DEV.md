# Running and storing data locally

Street Wolf works fully on one laptop. There is nothing to install or sign up for.

## Start

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

`pnpm dev` (`scripts/dev.mjs`) does everything:

1. Writes `apps/web/.env.local` with local defaults if it does not exist (git-ignored).
2. Starts the **embedded database** unless one is already running on port 27017.
3. Starts the web app (`turbo dev`). Ctrl+C stops it all.

The first run downloads the database engine once (about 100 MB, then cached), so it needs internet that one time.

## Where the data is

* The database is **MongoDB running as a process on your own machine**. It is not a cloud service and needs no account.
  The app code talks to it through `packages/db`; nothing else in the repo knows which MongoDB it is.
* Files live in **`.data/mongo`** at the repo root (git-ignored). They survive restarts.
* **Reset everything:** stop `pnpm dev`, delete `.data/mongo`, start again.
* **Use a different database:** set `MONGODB_URI` (and `MONGODB_DB`) in `apps/web/.env.local`. The launcher then starts nothing.
* Tests use a throwaway database on another port. Never point tests at the database in `.env.local`.

## Two people, one codebase: share the schema, not the data

Each person runs their own `pnpm dev`, so each has their own database. Your leads, campaigns and test data are yours alone,
and you cannot break each other's work through the data. What must stay compatible is the **shape** of the data:

* The shape of every collection is in **`packages/db/src/types.ts`**, its indexes in `packages/db/src/indexes.ts`, and the
  written reference in [DATABASE.md](./DATABASE.md). These three move together, in the same commit.
* Adding a field or a collection is safe when it is **optional** and the other person pulls your change. Renaming or removing a
  field breaks the other person's stored data; avoid it, or raise it first.
* Every lead carries the id of the platform it came from (`source`), and every scrape job carries it too (`tool`). That is how
  Google Maps, Instagram, Reddit and X data live side by side in the same collections without touching each other.
* Open structural question: leads are grouped niche → city today, and Instagram (hashtags), Reddit (subreddits) and X (topics)
  have no cities. The plan is in [ROADMAP.md](./ROADMAP.md) ("Before the second platform"). Agree it together before building on it.

## Handy things

| Thing | Where |
| --- | --- |
| Developer sign-in | A small "Developer sign-in" button, bottom-right of `/signup`. One click, account `dev@streetwolf.local`. Exists only outside production builds. |
| Sign-in link without email | Email sign-in prints the link on the page when no email provider is set (also dev only). |
| Local scraper | `apps/scraper`; create a token in Settings → Integrations, then `npx tsx src/cli.ts setup` and `start`. Health page: `localhost:4317/health`. |
| Ports | web 3000 · database 27017 · scraper 4317 |
| Check everything | `pnpm check` (wiring, types, lint, unit tests) before every merge |
| Other commands | [AGENTS.md](../AGENTS.md) → Commands |

## Where it is going

The same API that the dashboard and scraper use will also serve agents through MCP, so storage stays one place and one shape.
See [MCP.md](./MCP.md).
