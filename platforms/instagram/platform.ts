import type { PlatformManifest } from "@street-wolf/platform-sdk";

/**
 * Instagram through the OFFICIAL API only (STREET_WOLF_FINAL_PLAN.md, Module 2). The account is connected with Instagram's own
 * login (OAuth); Street Wolf never sees a password. `building` here means demo mode: the screens work with fake data and
 * nothing is sent or posted. Feature ids are forever; `instagram:scrape` was declared before the official-API decision and is
 * kept only so ids never disappear.
 */
export const instagram: PlatformManifest = {
  id: "instagram",
  name: "Instagram",
  brand: "instagram",
  desc: "Run your brand's own account: replies, DMs, posts and insights.",
  status: "building",
  features: [
    { id: "instagram:scrape", category: "scrape", title: "Scraping", desc: "Not available: Instagram's official API does not allow it. Kept so feature ids never disappear.", status: "planned" },
    { id: "instagram:comments", category: "outreach", title: "Comment replies", desc: "AI drafts replies to comments on your own posts and keeps sub-replies going. You approve.", status: "building" },
    { id: "instagram:dm", category: "outreach", title: "DM inbox", desc: "DMs with intent labels, human handoff and comment-to-DM.", status: "building" },
    { id: "instagram:engage", category: "outreach", title: "Daily Engagement Queue", desc: "AI drafts 15 to 20 comments for other people's posts. You post them yourself.", status: "building" },
    { id: "instagram:post", category: "post", title: "Posts and designs", desc: "Static, carousel and story posts in your brand kit, scheduled and posted after approval.", status: "building" },
    { id: "instagram:insights", category: "analyze", title: "Insights", desc: "Reach, likes, saves, followers and best posting times from your own account.", status: "building" },
  ],
};
