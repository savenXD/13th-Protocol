import type { OutreachChannel } from "@street-wolf/platform-sdk";

/** Instagram DMs through the official API (server side, webhooks). Demo mode until the Meta app is connected. */
export const dmChannel: OutreachChannel = {
  feature: "instagram:dm",
  name: "Instagram DM",
  needs: ["username"],
  runsIn: "server",
  status: "building",
};
