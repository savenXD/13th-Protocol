# Google Maps: context log

Running notes for this platform, newest first. Whoever works here (person or AI agent) adds an entry when they finish
something, decide something, or leave something half done. Write for someone who has never seen the work.
Format and where other notes go: [../../docs/WORKING-TOGETHER.md](../../docs/WORKING-TOGETHER.md).

**Owner:** _name_

## Current state

| Service | State |
| --- | --- |
| Google Maps scraping | Live: scraper app fills the sheet, live progress, history, filters |
| WhatsApp | Pamphlets and click-to-chat from the phone page work. Automated sending does not exist; how it should work is undecided (docs/DECISIONS.md #9) |
| ElevenLabs calling | Not started: `outreach/elevenlabs/` has the channel declaration and a "coming soon" tile |
| MCP | Not started; scraping is already job-shaped. See docs/MCP.md |

## Log

### 2026-11-28 · folders and alignment docs
Did:        renamed `outreach/calling/` to `outreach/elevenlabs/` so the folder is named for the service, like `whatsapp/`;
            added README and CONTEXT notes so other platforms and MCP fit this one
Decided:    WhatsApp and ElevenLabs stay inside Google Maps (they run on its phone numbers); feature id `googlemaps:call` is unchanged
Touched:    `tiles.tsx` (import path), `platforms/README.md`
Open:       WhatsApp sending method (click-to-chat, local automation or an official API); where the ElevenLabs key and agent
            settings are stored; how approvals and opt-out are recorded (new collection or fields in `packages/db`)
