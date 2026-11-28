# Connecting a real Instagram account

Free. No app review is needed to connect **your own** account: while the Meta app is in development mode, accounts that have a role on
the app (you, your teammate, testers) can log in. Nobody types an Instagram password into Street Wolf; Instagram's own page does the login.

Meta renames dashboard buttons now and then. If a label below doesn't match, look for the same idea. Reference:
[Business Login for Instagram](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/business-login).

## 1. The Instagram account

It must be a **Professional** account (Business or Creator): Instagram app → Settings → Account type and tools → Switch to professional.
A personal account cannot be connected through the official API.

## 2. A public HTTPS address (do this first, it decides the redirect URL)

Meta may refuse a plain `http://localhost` redirect for Instagram login, and webhooks (live comments and DMs) always need public HTTPS.
The simplest free way is a tunnel to your local server:

```bash
npx cloudflared tunnel --url http://localhost:3000      # prints https://something.trycloudflare.com
```

Then in `apps/web/.env.local` set `NEXT_PUBLIC_SITE_URL=https://something.trycloudflare.com`, restart `pnpm dev`, and **open Street
Wolf at that address** (the login cookie belongs to one address, so sign in again there). A quick tunnel gets a new address each time;
a free ngrok or Cloudflare account gives a stable one. Whatever you use, the redirect URL below must match it exactly.

## 3. The Meta app

1. [developers.facebook.com](https://developers.facebook.com) → **My Apps → Create app**. Pick the use case about managing messaging and
   content on Instagram (type **Business**).
2. In the app, open **Instagram → API setup with Instagram login**.
3. Copy the **Instagram app ID** and **Instagram app secret** shown there. (They are not the same as the Facebook app ID and secret on
   the app's Basic settings page.)
4. Under **Business login settings**, add this as a **Valid OAuth redirect URI** (the Instagram screen in Street Wolf also shows it):

   ```
   https://YOUR-ADDRESS/api/instagram/callback
   ```

5. **App roles → Roles → Add people → Instagram Testers**: add your Instagram username (and your teammate's). Then in Instagram:
   Settings → Apps and websites → **Tester invites** → Accept.

## 4. Put the keys in `apps/web/.env.local` (git-ignored, never commit)

```
INSTAGRAM_APP_ID=...
INSTAGRAM_APP_SECRET=...
APP_SECRET=any-long-random-string      # encrypts the stored Instagram token; required to connect
DRY_RUN=true                           # keep true: nothing is sent or posted for real
```

Restart the server. Open a campaign → the Instagram tile → **Connect Instagram**. Log in on Instagram, press **Allow**, and you land back
on the screen with your `@username`.

## What is real and what is demo

| | Status |
| --- | --- |
| Connect, token storage (encrypted), automatic renewal, disconnect | real (this page) |
| Replies, DMs, publishing, insights, webhooks | built next, one at a time, each behind `DRY_RUN` and approval |

## Troubleshooting

* **"Invalid redirect_uri" on Instagram's page:** the redirect URL in the Meta dashboard differs from the one in the Street Wolf screen
  (scheme, host, path, trailing slash). Make them identical.
* **Instagram says the account can't be used:** it is not a Professional account, or it has no role/tester invite on the app yet.
* **"That connect link expired":** the login took more than 10 minutes, or the page was reloaded. Press Connect again.
* **"Sign in as the same person who started connecting":** you opened the tunnel address in a browser where you are not signed in.
* **After a while it says Not connected:** the token was not renewed for 60 days. Connect again.
