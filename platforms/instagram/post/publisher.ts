import type { Publisher } from "@street-wolf/platform-sdk";

/** Instagram posting through the official API (server side). Demo mode: nothing is posted until DRY_RUN=false and a post is approved. */
export const instagramPublisher: Publisher = {
  feature: "instagram:post",
  name: "Instagram posting",
  formats: ["image", "video"],
  runsIn: "server",
  status: "building",
};
