# Google Maps: phone page

`/m/<campaign>/<domain>/<city>`: a phone layout of the same sheet and the same store. Icon buttons call or open WhatsApp from the
phone column, labels sync back, call summary and ATC work as on the desktop sheet, and pamphlets can be sent from here.

* It reuses the store and sync (`@/kit/store`); it has no data layer of its own.
* It is where WhatsApp (`../whatsapp`) and a person's own calls happen by hand today, so it is the manual-control side of the
  automated channels. Keep the two consistent: an automated message or call should leave the same trail in the sheet.
* Notes go in [../../CONTEXT.md](../../CONTEXT.md).
