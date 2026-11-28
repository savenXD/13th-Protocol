# Tasks

Generated from the TODO and Partial rows of [STREET_WOLF_FINAL_PLAN.md](../STREET_WOLF_FINAL_PLAN.md). This replaces a project
board for the hackathon.

* **The plan is the source of truth for status.** When you change a status here, change the plan's table in the same PR. If
  the two disagree, the plan wins.
* Tick the box when the item meets the plan's definition of done (section 7). Put your branch name in the last column when you start.
* Owners follow [TEAM_SPLIT.md](./TEAM_SPLIT.md). New work: add a row to the plan first, then here.

Already Live (not listed): 1.1 Google Maps scraping, 1.3 CSV import/export, 1.12 outcome labels and call summary.

## Setup

| Done | ID | Task | Owner | Status | Branch |
| --- | --- | --- | --- | --- | --- |
| [ ] | setup | Collaboration framework, scaffold, env and docs | _fill in_ | In progress | `chore/framework-setup` |

## Module 1: Lead Generation

| Done | ID | Task | Owner | Status | Branch |
| --- | --- | --- | --- | --- | --- |
| [ ] | 1.2 | Google Places API option (official fallback) | Dev A | TODO | |
| [ ] | 1.4 | Find a lead's Instagram handle / website from its listing (public data) | Dev A | TODO | |
| [ ] | 1.5 | Brand analysis per lead (what they do, 2 pain points, hook) | Dev A | TODO | |
| [ ] | 1.6 | Lead score (hot / warm / cold) | Dev A | TODO | |
| [ ] | 1.7 | Personalized first message per lead (3.x voice + AI-ness check) | Dev A | TODO | |
| [ ] | 1.8 | Outreach send with approval (WhatsApp / email / IG DM), demo mode first | Dev A | TODO | |
| [ ] | 1.9 | Reply intent detection | Dev A | TODO | |
| [ ] | 1.10 | Follow-up sequences (day 3, day 7), stop on reply | Dev A | TODO | |
| [ ] | 1.11 | Opt-out / do-not-contact list | Dev A | TODO | |

## Module 2: Instagram

| Done | ID | Task | Owner | Status | Branch |
| --- | --- | --- | --- | --- | --- |
| [ ] | 2.1 | Connect account (OAuth, Business/Creator): built, tick after a real login works | Dev B | Demo | `feat/module2-ig-sidebar` |
| [ ] | 2.2 | Secure token storage and refresh: built, tick with 2.1 | Dev B | Demo | `feat/module2-ig-sidebar` |
| [ ] | 2.3 | Webhooks for new comments and DMs | Dev B | TODO | |
| [ ] | 2.4 | Comment reply drafts and replies on our own posts (approval) | Dev B | TODO | |
| [ ] | 2.5 | Comment-to-DM (keyword trigger, allowed window) | Dev B | TODO | |
| [ ] | 2.6 | DM inbox with intent labels and human handoff | Dev B | TODO | |
| [ ] | 2.7 | Publish posts (image, carousel, reel), demo mode default | Dev B | TODO | |
| [ ] | 2.8 | Pull insights (reach, likes, saves, comments, followers) | Dev B | TODO | |
| [ ] | 2.9 | Drafts of value-adding comments for others' posts (human posts them) | Dev B | TODO | |
| [ ] | 2.10 | Daily Engagement Queue (15 to 20 comment drafts, daily download) | Dev B | TODO | |
| [ ] | 2.11 | Sub-replies on our own posts; optional auto-send, off by default | Dev B | TODO | |
| [ ] | 2.12 | Crisis alert on negative comment spike | Dev B | TODO | |
| [x] | 2.13 | Instagram as a campaign platform: picker, tile, demo Connect screen | Dev B | Demo | `feat/module2-ig-sidebar` |

## Module 3: Custom Content Generation

| Done | ID | Task | Owner | Status | Branch |
| --- | --- | --- | --- | --- | --- |
| [ ] | 3.1 | Brand profile (seed with BeatBand) | Dev A | TODO | |
| [ ] | 3.2 | Voice learning from 5 to 10 sample posts | Dev A | TODO | |
| [ ] | 3.3 | Real-detail inputs required in prompts | Dev A | TODO | |
| [ ] | 3.4 | AI-ness checker (0 to 100, issues, auto-rewrite below 70) | Dev A | TODO | |
| [ ] | 3.5 | 7-day content calendar | Dev A | TODO | |
| [ ] | 3.6 | Caption, reel script, image or video idea generation | Dev A | TODO | |
| [ ] | 3.7 | Scheduler (best time, queue, approve / reject) | Dev A | TODO | |
| [ ] | 3.8 | Hinglish / local language style option | Dev A | TODO | |
| [ ] | 3.9 | Learning loop from Module 4 insights | Dev A | TODO | |
| [ ] | 3.10 | Brand Kit (logo, colors, fonts) | Dev A | TODO | |
| [ ] | 3.11 | Post designs from brand-kit templates: static, carousel, story ideas | Dev A | TODO | |
| [ ] | 3.12 | Designer mode: creative brief per post | Dev A | TODO | |
| [ ] | 3.13 | Captions with 5 to 10 hashtags and alt text | Dev A | TODO | |

## Module 4: Analysis

| Done | ID | Task | Owner | Status | Branch |
| --- | --- | --- | --- | --- | --- |
| [ ] | 4.1 | Lead funnel (found → booked) | Dev B | Partial | |
| [ ] | 4.2 | Outreach analysis (per message, teammate, reply rate) | Dev B | Partial | |
| [ ] | 4.3 | Instagram account analysis (growth, reach, best times) | Dev B | TODO | |
| [ ] | 4.4 | Post analysis by hook type, format, hour | Dev B | TODO | |
| [ ] | 4.5 | Comment and DM analysis | Dev B | TODO | |
| [ ] | 4.6 | Content quality analysis (AI-ness trend) | Dev B | TODO | |
| [ ] | 4.7 | Weekly insights fed into Module 3 | Dev B | TODO | |
| [ ] | 4.8 | Brand score and niche comparison (public data) | Dev B | TODO | |
| [ ] | 4.9 | Reports and graphs as PDF and CSV | Dev B | TODO | |
| [ ] | 4.10 | Live "neural network" pipeline view | Dev B | TODO | |
| [ ] | 4.11 | Competitor comparison on public data, content gaps | Dev B | TODO | |
| [ ] | 4.12 | Plain summary under each graph, "Ask Claude" button | Dev B | TODO | |

## MCP server (plan section 5, built last)

The plan gives these no IDs, so they are keyed by tool. Final tool names are settled in `docs/API_FOR_MCP.md` (names follow
`docs/MCP.md`: `<platformId>_<verb>`, permanent once published).

| Done | Tool (plan name) | Owner | Status | Branch |
| --- | --- | --- | --- | --- |
| [ ] | Street Wolf API cleanup and `docs/API_FOR_MCP.md` (build order step 6) | Dev A + Dev B | TODO | |
| [ ] | `apps/mcp` server and Claude connection (build order step 7) | Dev B | TODO | |
| [ ] | `create_lead_job`, `list_leads`, `analyze_lead` | Dev B | TODO | |
| [ ] | `draft_message`, `send_followups` (approval) | Dev B | TODO | |
| [ ] | `set_brand_profile`, `generate_content` | Dev B | TODO | |
| [ ] | `schedule_post`, `approve_post`, `draft_replies` | Dev B | TODO | |
| [ ] | `get_insights`, `weekly_insights`, `get_report` | Dev B | TODO | |
