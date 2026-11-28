# Street Wolf: Final Plan

Single source of truth. We follow this plan. New functionality is added **inside the 4 modules** below (add rows to each module's table, do not change the structure).

Use this file as the master prompt for any AI coding tool: "Read STREET_WOLF_FINAL_PLAN.md and implement the next TODO item in Module N."

---

## 1. Vision

Street Wolf is a free, open-source, local-first growth platform for small brands. A founder finds leads, reaches out, runs Instagram, creates content that does not sound like AI, and sees analysis of everything, in one place.

After the four modules are built, a thin **MCP server** lets Claude drive Street Wolf directly:
"Generate leads for cafes in Pune and send follow-ups" runs through Street Wolf's own APIs.

```
            STREET WOLF
 ┌────────────────────────────────────────────┐
 │ 1 Lead Gen  2 Instagram  3 Content  4 Analysis │
 └───────────────────────┬────────────────────┘
                         │ Street Wolf APIs (token auth)
                   ┌─────┴──────┐
                   │ MCP server │  thin layer, no business logic
                   └─────┬──────┘
                         │
                      Claude
```

**Test brand / demo brand:** BeatBand (Bluetooth sleep headband, India, about ₹1,799).

---

## 2. Principles (apply to every module)

1. **Official APIs only.** No scraping Instagram, no logged-in browser automation, no unofficial private APIs.
2. **Human approval** before anything is sent or posted (messages, comments, posts). Auto-send only for clearly safe cases, and only when enabled.
3. **Dry-run (demo mode) is the default** for sending and publishing. Anything mocked is labelled "demo mode" in the UI and README.
4. **Opt-in and consent** for messaging (WhatsApp, DMs). Provide opt-out handling.
5. **No secrets in code.** `.env` plus `.env.example`. Never log tokens.
6. **All logic lives in Street Wolf.** The UI and the MCP call the same APIs.
7. **Follow the repo rules** (see `AGENTS.md`, `platforms/README.md`): platform code stays in its platform folder, no platform imports another, shared pure logic goes in `packages/core`, AI logic in `packages/ai`.
8. **Honest status.** Every feature is marked Live / Demo / Planned in the tables below.

---

## 3. Repo layout (where new code goes)

```
packages/ai/                     NEW  Claude calls: brand analysis, writing, AI-ness check, intent, insights
packages/core/                   shared pure logic
packages/db/                     collections and types
platforms/google-maps/           Module 1 (live)
platforms/instagram/             Modules 1, 2, 3 (Instagram part)
platforms/reddit/                later
apps/web/                        screens and API routes
apps/mcp/                        NEW  MCP server (built last)
```

---

## 4. Modules

Status key: **Live** (works today) · **Demo** (mocked) · **Planned** · **TODO** (next to build)

### Module 1: Lead Generation

**Goal:** find the right leads, understand each one, and reach out.

| ID | Functionality | Status | Notes |
| --- | --- | --- | --- |
| 1.1 | Google Maps scraping into lead sheets (niche + city) | Live | Existing scraper |
| 1.2 | Google Places API option (safer than scraping) | TODO | Official API fallback |
| 1.3 | CSV import and export of leads | Live | Existing |
| 1.4 | Find a lead's Instagram handle / website from its listing | TODO | Public data only |
| 1.5 | Brand analysis per lead (what they do, 2 pain points, hook) | TODO | `packages/ai`, Claude |
| 1.6 | Lead score (hot / warm / cold) | TODO | |
| 1.7 | Personalized first message per lead | TODO | Uses 3.x voice and AI-ness check |
| 1.8 | Outreach send (WhatsApp Cloud API / email / IG DM) with approval | TODO | Demo mode first |
| 1.9 | Reply intent detection (interested, price, not now, not interested) | TODO | |
| 1.10 | Follow-up sequences (e.g. day 3, day 7) with stop on reply | TODO | |
| 1.11 | Opt-out / do-not-contact list | TODO | Required |
| 1.12 | Outcome labels and call summary | Live | Existing |

*Add new lead-gen functionality as new rows here.*

### Module 2: Instagram

**Goal:** connect a brand's Instagram account and run it through the official API.

| ID | Functionality | Status | Notes |
| --- | --- | --- | --- |
| 2.1 | Connect account (OAuth, Business/Creator account) | Demo | Code done and route-tested with fake keys. Becomes Live after one real login (needs a free Meta app: docs/INSTAGRAM_SETUP.md) |
| 2.2 | Secure token storage and refresh | Demo | Sealed in `instagramConnections`, renewed automatically. Becomes Live with 2.1 |
| 2.3 | Webhooks for new comments and DMs | TODO | |
| 2.4 | Comment reply drafts and replies on our own posts | TODO | Approval gate |
| 2.5 | Comment-to-DM (keyword trigger, within allowed window) | TODO | |
| 2.6 | DM inbox with intent labels and human handoff | TODO | |
| 2.7 | Publish posts (image, carousel, reel) | TODO | Demo mode default |
| 2.8 | Pull insights (reach, likes, saves, comments, followers) | TODO | Feeds Module 4 |
| 2.9 | Drafts of value-adding comments for other posts (human posts them) | TODO | Never auto-post on others' accounts |
| 2.10 | Daily Engagement Queue: AI picks 15 to 20 relevant posts (public, user-supplied accounts) and drafts a comment for each; daily download of what was done | TODO | Extends 2.9. Human posts them (about 10 minutes) |
| 2.11 | Sub-replies: keep a thread going on our own posts. Optional auto-send for safe replies, off by default | TODO | Extends 2.4. Principle 2: approval unless enabled |
| 2.12 | Crisis alert when negative comments spike | TODO | Needs 2.3 |
| 2.13 | Instagram as a campaign platform: pick its features in "Build your stack", campaign tile, Connect screen (demo mode: fake account, no Instagram call) | Demo | `/dashboard/instagram/<campaign id>`. Real login is official OAuth, never a password (2.1) |

*Add new Instagram functionality as new rows here.*

### Module 3: Custom Content Generation (must not sound like AI)

**Goal:** posts and messages in the brand's own voice, scheduled at the best time.

| ID | Functionality | Status | Notes |
| --- | --- | --- | --- |
| 3.1 | Brand profile (name, audience, tone, language style, sample posts, products, banned phrases) | TODO | Core. Seed with BeatBand |
| 3.2 | Voice learning from 5 to 10 real sample posts | TODO | |
| 3.3 | Real-detail inputs (numbers, customer stories, photos) required in prompts | TODO | |
| 3.4 | AI-ness checker (score 0 to 100, issues list, auto-rewrite below 70) | TODO | Banned phrases, equal sentence length, emoji spam, em dash, no concrete detail |
| 3.5 | 7-day content calendar | TODO | |
| 3.6 | Caption, reel script, and image or video idea generation | TODO | |
| 3.7 | Scheduler (best time, queue, approve / reject) | TODO | |
| 3.8 | Hinglish / local language style option | TODO | |
| 3.9 | Learning loop: next content uses insights from Module 4 | TODO | |
| 3.10 | Brand Kit: logo, colors, fonts entered once | TODO | Extends 3.1 |
| 3.11 | Post designs from brand-kit templates (HTML to image): static, carousel (hook, problem, solution, proof, CTA), story ideas (poll, quiz, question) | TODO | AI writes text and picks layout; it does not draw the image |
| 3.12 | Designer mode: creative brief per post (slide text, reference style, do and don't) | TODO | |
| 3.13 | Captions in brand voice with 5 to 10 relevant hashtags and alt text | TODO | Extends 3.6 |

*Add new content functionality as new rows here.*

### Module 4: Analysis (every aspect)

**Goal:** show what is working and why, across leads, outreach, Instagram, content and brand.

| ID | Functionality | Status | Notes |
| --- | --- | --- | --- |
| 4.1 | Lead funnel (found, contacted, replied, interested, booked) | Partial | Outreach counts are Live |
| 4.2 | Outreach analysis (per message, per teammate, reply rate) | Partial | Daily counts are Live |
| 4.3 | Instagram account analysis (growth, reach, best times) | TODO | From 2.8 |
| 4.4 | Post analysis by hook type, format, hour | TODO | |
| 4.5 | Comment and DM analysis (volume, intent mix, response time) | TODO | |
| 4.6 | Content quality analysis (AI-ness trend) | TODO | |
| 4.7 | Weekly insights ("what worked and why") fed into Module 3 | TODO | |
| 4.8 | Brand score and competitor or niche comparison (public data) | TODO | |
| 4.9 | Reports and graphs: download as PDF and CSV | TODO | |
| 4.10 | Live "neural network" dashboard view of the pipeline | TODO | Demo visual |
| 4.11 | Competitor comparison on public data only: engagement rate, post frequency, format mix, posting time, caption length; content gaps | TODO | Reach and saves of other accounts are never available |
| 4.12 | One-line plain summary under every graph, plus an "Ask Claude" button | TODO | Same questions work through MCP |

*Add new analysis functionality as new rows here.*

---

## 5. MCP server (built after Modules 1 to 4)

**Rule:** the MCP has no business logic. Each tool calls a Street Wolf API with a token from Settings → Integrations.

| Tool | Calls | Purpose |
| --- | --- | --- |
| `create_lead_job(niche, city)` | Module 1 | Start lead generation |
| `list_leads(filter)` | Module 1 | Read leads and scores |
| `analyze_lead(lead_id)` | Module 1 | Brand analysis and hook |
| `draft_message(lead_id)` | Module 1 and 3 | Personalized message |
| `send_followups(filter)` | Module 1 | Queue follow-ups (approval) |
| `set_brand_profile(...)` | Module 3 | Brand voice |
| `generate_content(topic)` | Module 3 | Posts with AI-ness score |
| `schedule_post(...)` / `approve_post(id)` | Modules 2 and 3 | Scheduling |
| `draft_replies()` | Module 2 | Comment and DM replies |
| `get_insights(range)` / `weekly_insights()` | Module 4 | Analysis |
| `get_report(format)` | Module 4 | Download report |

Notes:
- The local scraper must be running for lead-generation jobs to execute. Check for this and report a clear message if it is not.
- Each tool needs a precise description, because Claude relies on it.

Example prompts the MCP must handle:
- "Generate leads for cafes in Pune, analyze them, and draft messages."
- "Send follow-ups to leads who have not replied in 3 days." (queued for approval)
- "Create this week's content for BeatBand and schedule it."
- "Give me last week's insights and a report."

---

## 6. Build order

1. `packages/ai` foundation (Claude client, brand profile type, AI-ness checker).
2. Module 3 core (3.1 to 3.4), then Module 1 AI parts (1.5 to 1.7).
3. Module 2 connect, comments, insights (2.1 to 2.4, 2.8) in demo mode.
4. Module 4 dashboards and report (4.1 to 4.9).
5. Outreach send and follow-ups (1.8 to 1.11) in demo mode, then real WhatsApp if time permits.
6. Clean up and document the Street Wolf APIs for the MCP.
7. `apps/mcp` server and Claude connection.
8. Demo polish (4.10 and the BeatBand demo data).

Hackathon rule: if time runs out, cut from the bottom, keep a working loop from lead to content to analysis.

---

## 7. Definition of done (per item)

- Works in demo mode end to end, and the real integration is behind a flag.
- Has a short test (AI-ness checker, scheduler, intent classification at minimum).
- Status updated in the table above.
- `pnpm check` passes (platform wiring, typecheck, lint, tests).
- README or docs line added.

---

## 8. Demo script (3 minutes)

1. Problem: a founder has five separate tools and no time.
2. In Claude: "Generate leads for cafes in Pune and analyze them." Leads appear in Street Wolf with scores and hooks.
3. Show a personalized message with the AI-ness score and the approval step.
4. "Create this week's content for BeatBand." Calendar, scheduled posts.
5. Analysis dashboard and "what to change next week."
6. Download the report.
7. Be honest about what is live and what is demo mode.

---

## 9. Changelog

| Date | Change |
| --- | --- |
| 2026-11-28 | Initial final plan |
