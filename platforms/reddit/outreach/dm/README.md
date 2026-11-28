# Reddit: Reddit DMs and comments

How Reddit reaches the leads it found. `channel.ts` declares it (what it needs, where it runs); the sending code goes here too.

Aligned with the others:

* **Needs:** a lead without `username` is skipped. Declared in `channel.ts`.
* **Prepare, approve, send.** Writing the message creates a stored draft first; sending happens only after approval, and checks
  the rate limit and the opt-out / do-not-contact list. A person approves in the dashboard now; an agent will prepare drafts through
  MCP later (`reddit_send_dm`, see [../../../../docs/MCP.md](../../../../docs/MCP.md)).
* **Where it runs** (`runsIn`) is declared honestly in `channel.ts`; today it is undecided or the local scraper app. If it sends
  from the local app, it ships like a worker: self-contained.
* **Counting:** labelling a row counts as outreach like every other channel (docs/DATABASE.md, section 4). Do not invent a
  second counter.
* Notes go in [../../CONTEXT.md](../../CONTEXT.md).
