# Google Maps: WhatsApp

Reaches a scraped lead on WhatsApp using the lead's `phone`. Service: WhatsApp. Feature id `googlemaps:whatsapp` (in progress).

```
channel.ts           declares it: needs ["phone"], runsIn "undecided" until DECISIONS #9 is settled
pamphlets.ts         ready-made messages and a pamphlet (business, offer, prices) kept in this browser for now
pamphlets-sheet.tsx  the pamphlet editor and sender
tile.tsx             the campaign-page tile
```

* **Today:** click-to-chat and pamphlets from the phone page (`../mobile`). Nothing is sent automatically.
* **Undecided:** how automated sending works (click-to-chat, automation in the local app, or an official API). Decide in
  docs/DECISIONS.md before building the sender, and update `channel.ts` (`runsIn`).
* **Aligned with the others:** a message is a stored draft first and sent only after approval, with a rate limit and an opt-out
  / do-not-contact check. That is also what the MCP tool `googlemaps_send_whatsapp` will do
  ([../../../../docs/MCP.md](../../../../docs/MCP.md)). Use `packages/core/src/phone.ts` for numbers.
* **Counting:** labelling a row counts as outreach (docs/DATABASE.md, section 4); do not add a second counter.
* If this grows, give it its own `CONTEXT.md` here; otherwise note things in [../../CONTEXT.md](../../CONTEXT.md).
