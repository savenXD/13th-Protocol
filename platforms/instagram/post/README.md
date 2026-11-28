# Instagram: posting

Publishing content on Instagram. `publisher.ts` declares it (formats: image, video, text; where it runs).

Aligned with the others:

* **Not tied to leads.** Posting is its own feature (`instagram:post`); it does not need a sheet.
* **Prepare, approve, publish.** A post is a stored draft first, published only after approval, with a rate limit. The MCP tool
  `instagram_post` will follow the same two steps ([../../../docs/MCP.md](../../../docs/MCP.md)).
* **Media** is referenced, not embedded in the database; say where files live in your CONTEXT.md once you decide.
* Notes go in [../CONTEXT.md](../CONTEXT.md).
