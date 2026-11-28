# Instagram

Runs a brand's **own** Instagram account through the **official API** (Module 2 in `STREET_WOLF_FINAL_PLAN.md`). A campaign
switches features on in "Build your stack"; an Instagram tile then appears on the campaign page and opens
`/dashboard/instagram/<campaign id>`.

**Status: demo mode.** The screen works with a fake account kept in the browser; nothing talks to Instagram, sends or posts.
The real connection is Instagram's own login (OAuth, Business or Creator account): the person signs in on Instagram's page and we
receive a permission token (stored encrypted). **We never ask for or store an Instagram password.** Password logins and browser
bots get accounts banned and break Instagram's rules, so they are not part of this platform.

| Feature | Id | Status | Plan |
| --- | --- | --- | --- |
| Comment replies and sub-replies on own posts | `instagram:comments` | demo | 2.4, 2.11 |
| DM inbox, intent labels, comment-to-DM | `instagram:dm` | demo | 2.3, 2.5, 2.6 |
| Daily Engagement Queue (drafts for others' posts; a person posts them) | `instagram:engage` | demo | 2.9, 2.10 |
| Posts and designs (static, carousel, story) | `instagram:post` | demo | 2.7, 3.11 |
| Insights | `instagram:insights` | demo | 2.8 |
| Scraping | `instagram:scrape` | not available | kept only because feature ids are forever |

```
platform.ts             manifest: the features above (status "building" = demo mode)
fields.ts               columns (leftover from the scraping skeleton)
web.ts                  browser entry: InstagramHome (the campaign's screen) and Tiles (the campaign-page tile)
ui/instagram-home.tsx   Connect (demo) and the list of switched-on features
tiles.tsx               the tile
outreach/dm/channel.ts  DM channel declaration (runs on the server)
post/publisher.ts       posting declaration (runs on the server)
scrape/worker/index.ts  stub that throws "isn't built yet"; never registered in the scraper
```

## Rules for this platform

* Official API only. Replies and posts on **our own** account may be automated, always with approval first (auto-send is an opt-in
  setting, off by default). **Other people's posts are never commented on automatically:** the Engagement Queue only drafts.
* Competitor analysis uses public data only (followers, post counts, likes, comments).
* Demo mode (`DRY_RUN=true`) is the default: docs/DECISIONS.md #14. Tokens: SECURITY.md.
* Use only `@/kit/*`, `@street-wolf/core/*` and `@street-wolf/platform-sdk`; never another platform.

## Next (needs a free Meta developer app: `INSTAGRAM_APP_ID`, `INSTAGRAM_APP_SECRET`, see docs/ENV.md)

OAuth connect route and encrypted token storage (2.1, 2.2) in `server.ts`, then webhooks (2.3), then replies (2.4). Notes go in
[CONTEXT.md](./CONTEXT.md). Env vars: [../../docs/ENV.md](../../docs/ENV.md).
