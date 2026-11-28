# Google Maps: ElevenLabs calling

An ElevenLabs voice agent phones each scraped lead using its `phone`. Service: ElevenLabs. Feature id `googlemaps:call` (planned).

```
channel.ts   declares it: needs ["phone"], runsIn "server" (calls go through ElevenLabs' API)
tile.tsx     the campaign-page tile, "coming soon" for now
```

Nothing calls ElevenLabs yet. When it is built:

* **Server side only.** The API key is an environment variable read in `apps/web/lib/server/env.ts`; never in browser code and
  never committed. Calls are started from an API route in `../../server.ts`.
* **Prepare, approve, call.** A call batch is stored first, started only after approval, with a rate limit and an opt-out /
  do-not-contact check. This is also what the MCP tool `googlemaps_call_leads` will do
  ([../../../../docs/MCP.md](../../../../docs/MCP.md)).
* **Outcomes come back as data:** the call summary column and labels the sheet already has, so a call counts as outreach like
  any other (docs/DATABASE.md, section 4). Transcripts or recordings, if kept, need a collection in `packages/db`.
* Use `packages/core/src/phone.ts` for numbers.
* Notes go in [../../CONTEXT.md](../../CONTEXT.md), or a `CONTEXT.md` here once this has real work in it.
