# Working together

How two or more people (and AI agents) build different platforms in one repo and stay on the same page. Read
[AGENTS.md](../AGENTS.md) first for the map and the rules; this page is about people.

## The picture everyone should hold

* **Product:** Street Wolf finds leads on a platform, reaches them, and posts content. It is free, open source and local-first.
* **Platforms are separate worlds.** Google Maps, Instagram, Reddit and X each own a folder, their own scraper, their own
  screens and their own manual controls. They look and behave differently on purpose.
* **They share one backbone:** the campaign, the lead storage, the job system, the labels and stats, and the platform contract
  in `packages/platform-sdk`. They do not share each other's code.
* **Google Maps owns WhatsApp and ElevenLabs.** The phone numbers it scrapes feed WhatsApp messages and ElevenLabs calls, and
  both live inside `platforms/google-maps/outreach/`. Other platforms do not import them. If a platform ever needs the same
  channel, raise it first (see DECISIONS #3).
* **Everything is built to be driven by an agent later**, through MCP, from Claude Code. See [MCP.md](./MCP.md).

## Who owns what

One owner per platform folder. Fill this in, keep it current. For the hackathon, the full split (modules, pages, shared files,
contracts) is in [TEAM_SPLIT.md](./TEAM_SPLIT.md).

| Area | Folder | Owner |
| --- | --- | --- |
| Google Maps (scrape, WhatsApp, ElevenLabs) | `platforms/google-maps/` | Dev A |
| Instagram | `platforms/instagram/` | Dev B |
| Reddit | `platforms/reddit/` | nobody (out of hackathon scope) |
| X | `platforms/x/` | nobody (out of hackathon scope) |
| MCP server and agent API (later) | `apps/mcp/`, `apps/web/app/api/agent/` | Dev B |

Work inside your own folder as much as you can. The lint rules already stop a platform importing another one.

## Shared files: touch with care

These are used by everyone. Change them in small commits, say so in your platform's `CONTEXT.md`, and tell the other person.

| File | Why it is shared |
| --- | --- |
| `packages/db/src/types.ts`, `indexes.ts` | Every collection and field |
| `apps/web/lib/platforms.ts`, `presets.ts` | Registry of platforms and features |
| `apps/web/components/dashboard/platform-tiles.tsx` | Campaign-page tiles |
| `apps/web/lib/workspace.tsx` (the store) | All campaign data goes through it; it is large, avoid parallel edits |
| `apps/web/kit/*` | The only door from a platform into the web app |
| `apps/scraper/src/platforms.ts` | Which scrapers ship in the download |
| `apps/web/package.json`, `next.config.ts` | New platform packages are listed here |
| `packages/platform-sdk/src/index.ts` | The contract every platform follows |

## Day to day

1. **Branch per feature,** pull `main` often, merge small and often rather than once at the end.
2. **`pnpm check` before every merge.** It checks wiring, types, lint and tests, and it is what protects the shared contract.
3. **Shared change?** Update the code, the doc that describes it, and your `CONTEXT.md` in the same commit.
4. **Not sure whether something is yours to change?** Ask in the chat; do not guess.

## Recording context (this is part of the work)

Context kept only in someone's head is lost the next time a person or an agent opens the repo. Write it down, in the place it
belongs, in a file named for what it describes.

| What you want to record | Where |
| --- | --- |
| What a folder is and how its files fit (stable) | `README.md` in that folder |
| What you did, decided, and what is left (running log, newest first) | `CONTEXT.md` in your platform folder, e.g. `platforms/instagram/CONTEXT.md` |
| A big feature inside a platform needs its own notes | a `CONTEXT.md` in that feature's folder, e.g. `platforms/google-maps/outreach/whatsapp/CONTEXT.md` |
| A choice others could undo by accident (and why) | [DECISIONS.md](./DECISIONS.md), newest last |
| A new or changed collection, field or endpoint | [DATABASE.md](./DATABASE.md), with `types.ts` and `indexes.ts` |
| A tool, agent route or rule for MCP | [MCP.md](./MCP.md) |
| A structural job that must happen before something else | [ROADMAP.md](./ROADMAP.md) |

**A `CONTEXT.md` entry** is short and dated, newest at the top:

```
## 2026-11-29 · short title
Did:        what now exists and works (and what does not)
Decided:    the choice and the reason
Touched:    shared files you changed
Open:       questions for the other person
```

Write for someone who has never seen your work: another teammate, or an AI agent starting a fresh session.

## Checklist: is my platform aligned?

* [ ] It lives only in `platforms/<name>/` and follows the folder shape in [platforms/README.md](../platforms/README.md).
* [ ] It is wired in the registries; `pnpm check:platforms` is green.
* [ ] It has its own scraper, its own screens and its own manual controls.
* [ ] Campaign data changes go through the store; its own API logic is in `server.ts`.
* [ ] Every action is a function behind an API route, not only a click handler (see [MCP.md](./MCP.md)).
* [ ] Anything that reaches a person is prepare, then approve, then send, with a rate limit and an opt-out check.
* [ ] New data shapes are in `packages/db`, optional, and written up in `DATABASE.md`.
* [ ] `README.md` and `CONTEXT.md` in my folder describe what exists today.
