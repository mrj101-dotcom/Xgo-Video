# Xgo Video — Video Site Starter (original template)

**Price: US$49 subscription**

**All Rights Reserved** — see `LICENSE` and `OPEN_NETWORK.md`. Ask first before copying, changing or sharing; pull requests only and moelzy merges. (Copies obtained earlier under MIT keep their MIT rights.)

A simple video-site starter template, in the style of YouTube — an original template, not YouTube, and not a copy of YouTube's code or branding.

## What it does

- Home feed with **20 made-up demo videos** across **5 demo channels** — title, channel, description, views, duration, playlist
- **Trending** — top 5 videos by views, clickable
- **Watch history** — last 10 videos watched, stored on the page only, with a Clear history button
- A video player area that plays a **demo canvas animation** (no real video files)
- **Instant search — search for anything** — searches title, channel, description, and playlist as you type, no waiting, no server. If nothing matches it says so, and a **Clear search** button resets the feed
- **Playlist filter** — Morning / How-To / Travel
- **Like and Subscribe buttons** — demo only, stored on the page, not sent anywhere
- **Comments** — canned demo comments, plus you can post your own (page only, 200 characters max)
- **Simulated LIVE stream mode** — “Go LIVE (simulated)” shows a LIVE badge, a simulated viewer count, and a simulated live chat. See `LIVE_STREAMING.md` for how real live streaming works.

## Speed — light demo, quick to load

The demo loads instantly in a browser because it is **one small file, with no external requests, no ads, no tracking, no account sign-in, and no large video files**. Search and play/pause respond instantly, with no artificial delays — there is no `setTimeout` delay anywhere in the code. The only timer is a 3-second `setInterval` that updates the *simulated* live viewer count and chat, which is animation, not a response delay.

**Honest note:** this does **not** mean it is faster than YouTube's actual streaming or catalogue. YouTube streams real video to millions of people — this demo plays a small canvas animation with 20 made-up videos. It is faster *to load as a demo* because it has no ads, no tracking, and no large video files to download.

## What it does NOT do

- It is **not YouTube**, and it does not claim to be YouTube.
- It includes **no YouTube videos, no copyrighted videos, and no video files at all** — all 20 videos are made-up titles.
- It has **no streaming catalogue, no recommendations engine, no creator accounts, and no real uploads**.
- The LIVE mode is **simulated only** — no real streaming, no real viewers, no real chat. See `LIVE_STREAMING.md`.
- It does **not** beat YouTube on catalogue size, streaming quality, or scale. Its honest advantage is: simple, one file, no account needed for the demo, subscription only, no ads, US$49 subscription as listed.

## Setup — 5 steps

1. Download and unzip `garland-video.zip`.
2. Open `video.html` in any modern browser — no install, no server, no account.
3. Click a video card to select it, then press **Play** to start the demo animation.
4. Try search, the playlist filter, Like / Subscribe, and posting a demo comment.
5. Press **Go LIVE (simulated)** to try the simulated live mode, then **Stop LIVE** to end it.

## How to make it yours

- Edit the `VIDEOS` list at the top of the `<script>` in `video.html` to add your own videos — title, channel, views, duration, playlist, colour, letter.
- See `CHANNELS.md` for the 5 demo channels and how to add your own.
- See `OPEN_NETWORK.md` for how a buyer could run it as an open network — self-hosting, adding their own videos/channels, and sharing the site.
- To use **real videos**, connect it to your own video files or a licensed video host — see “How a developer would connect real video” below. Do not upload videos you do not own or have a licence for.

## How a developer would connect real video

1. Replace the canvas player with a `<video>` element pointing at your own hosted video file (MP4/WebM).
2. Host the files on your own server or a video host you have an account with.
3. Replace the made-up `VIDEOS` list with your own catalogue, loaded from your own JSON file or API.
4. Add real accounts, uploads, and comments only with proper moderation, privacy, and copyright handling — that is a much bigger build than this starter.

## How a developer would connect real live streaming

See `LIVE_STREAMING.md` — it covers OBS, RTMP, HLS, and multi-streaming to Twitch, Kick, YouTube Live, Facebook Live and TikTok Live. Real live streaming needs the buyer's own streaming account(s), stream key(s), and bandwidth — none of that is included.

## Limits

- Demo / educational only. Test with the sample data first.
- No API keys included. No accounts, no hosting, no support beyond this README.
- No guarantee of sales, income, or results.
- For the buyer's own business use. Buyers may use it in their own business, but may not resell this pack itself as their own work.
- WorkCover note: Joel is on WorkCover (Queensland claim S26VD425208). These products are ready-made templates, not a service — no custom work is included.

## Google Gemini (1.3.2)

**What Gemini can do:** Google's Gemini models (for example `gemini-3.8-flash`) understand text, images, audio and video, handle long documents (1,048,576-token context on Gemini 3.8 Flash), and answer fast through the Gemini API. You use your own API key from Google AI Studio — see `API.md` for the exact endpoint, model, and setup.

- **Gemini 3 models (Dec 2026):** default `gemini-3.8-flash` — 1,048,576 token context, 64,000 token output, multimodal text/image/audio/video input, $0.75/$3.75 per 1M tokens intro, rising to $1.50/$7.50 after 31 Dec 2026. Pro option `gemini-3-pro` — $1.25/$5.00 per 1M tokens, 2M context for paid customers. Gemini 3 Flash Preview — $0.50/$3.00, 1M context.

No Gemini 5 exists as of Dec 2026 — latest is Gemini 3.8 Flash / Gemini 3 Pro. Updated Dec 2026.


**What this product does with it:** Optional upgrade: ask Gemini to draft a title, description, or tags for one of your own videos. Gemini does not supply videos — the site still shows your own content and demo videos.

**Honest limits:** This product does not beat Gemini on raw capability, model size, or scale — Gemini is Google's model, and this starter simply gives you a simple way to use it. Gemini needs internet, your own key, and Google's usage terms (which may include charges). The product still works fully offline without Gemini. Gemini can get things wrong, so check its answers before acting on them. What Xgo offers instead is honest and simple: a subscription price, subscription only, no account needed, and a starter made to help people.

## What's new in v1.3.2 (Dec 2026)

- Gemini upgraded to Gemini 3: default model `gemini-3.8-flash` (1,048,576 token context, 64,000 token output, multimodal text/image/audio/video), pro option `gemini-3-pro`. No Gemini 5 exists as of Dec 2026. Prices and honest limits unchanged.

## Future-proofing (v1.3.0 — Dec 2026)

- **Version:** 1.3.2.
- **New in 1.3.2:** Google Gemini readiness — see `API.md`; version bump only, no price change. Python tools print it with `--version`; HTML products carry it in this README and in a comment at the top of the file.
- **New in v1.3.0:** realistic UI (no demo badges or banners), navy/teal/gold theme, Home/Help/Privacy/Settings screens, version badge; honest limits stay in this README and API.md.
- **How to run it:** Open video.html in a browser — no install, works offline. Run the demo first after any change — if the demo works, the product works.
- **How to update it:** Edit the files in this folder, re-run the demo / checks above, then re-zip the folder. Keep the price and the honest limits in this README the same unless you deliberately change them.
- **If a platform changes its API:** There is no video-platform API here: the videos are demo cards in a single file. If browsers change, test it in a current Chrome / Firefox / Safari; the code is plain JavaScript with no frameworks or external files.
- **No API keys included:** No key, token, password or account is included in this product. Any live connection needs the buyer's own key/token, kept in an environment variable or in their own config file — never in the code, and never shared.
- **What stays working:** The offline demo needs nothing from the internet and no account, so it keeps working even if a platform, a model provider or a browser changes. That is the part to re-test first.

## New: Watch later

Save videos to a Watch later list from the player controls ("＋ Watch later"), open them from the list, or remove them. Stored on the page only, cleared on close, never sent anywhere. Demo only — no real account, no sync.

**API-ready — works offline as a demo now, connect your own API key to go live.** See `API.md` for the correct API, endpoint, and what you need to supply. No keys are included.


## New specifications v1000.0 (28 Dec 2026)
- Phone-first responsive, dark terminal professional, left-hand scrolling icon rail, every button works.
- Honest demo/starter limits stated in-app; local/offline-first and privacy where relevant.
- How to use: open the main HTML file, use the left rail to jump to top / specifications / limits, follow the in-app steps.
- Guide picture (`guide.png`) and promo video (`promo.mp4`) live in the GitHub package where published.
- © Joel Garland / Xgo — All Rights Reserved. Ask first before coding: open an issue, pull request only, at least 1 approval, moelzy merges.


## New style + player fix (28 Dec 2026)
- Fixed the tall black empty player on phones: 16:9 demo poster with a big Play button, bright sunrise canvas animation, progress bar — tap poster or Play, Pause brings the poster back. Sample animation only, no real video files/catalogue.
- Big transparent 3D realistic icon behind the title writing (AI-generated illustration, embedded so previews show it; `icon.webp` in package), spacey 3D icon-rail buttons, smaller clearer font.
- Labelled picture diagram in Help: Pick a video → Press Play → Like / comment → Watch later, to help people understand (educational).
- Live: https://xgo-dotcom.github.io/Xgo-Video/

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.


## Testing

With Node.js installed, run `node test.js` from this package folder. All checks should pass before any change is merged. Changes are ask-first and pull-request only, and only moelzy merges.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Files (24 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `API.md` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CHANNELS.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `config.example.json` · `CONTRIBUTING.md` · `icon.webp` · `index.html` · `LICENSE` · `LIVE_STREAMING.md` · `OPEN_NETWORK.md` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js` · `video.html`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Video uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: A simple video-site starter template, in the style of YouTube — an original template, not YouTube, and not….
