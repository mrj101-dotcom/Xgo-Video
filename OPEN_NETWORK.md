# Garland Video — Open Network Guide

Garland Video is **open source under the MIT licence** (see `LICENSE`). That means anyone who buys the pack can use it, change it, and share their own version — as long as they keep the copyright and licence notice in it.

## What "open network, just like YouTube" means here — honestly

This is a **starter template for an open video network**, not YouTube itself:

- **YouTube** is a huge hosted platform: millions of creators, real video files, accounts, recommendations, moderation, and servers all over the world.
- **Garland Video** is one small file you can host yourself, with 20 made-up demo videos, 5 demo channels, search, Trending, watch history, and a simulated live mode.

Its honest advantage is openness and ownership: no account, no subscription, no ads, no tracking, and the buyer keeps the files. It does **not** have YouTube's catalogue, scale, streaming quality, or recommendation engine — and no one should sell it as if it does.

## How a buyer could run it as an open network

1. **Self-host it.** Put `video.html` on any static host — GitHub Pages, Netlify, a web host, or a home server. It is one file with no server code, no database, and no external requests, so it loads instantly.
2. **Add your own videos and channels.** Edit the `VIDEOS` list in `video.html` — title, channel, views, duration, playlist, colour, letter, and a one-sentence description. See `CHANNELS.md` for the 5 demo channels and how to add your own.
3. **Share the site.** Send the link to friends, a club, a school, or a small community. Anyone with the link can watch the demo — no account or sign-in needed.
4. **Let others contribute.** Because it is MIT-licensed, other people can fork it, add their own videos and channels, and share their version — keeping the licence notice in place.
5. **Connect real video when ready.** Replace the canvas player with a `<video>` element pointing at your own hosted video files (MP4/WebM), or a licensed video host. Only use videos you own or have a licence for.
6. **Live streaming, for real.** The demo live mode is simulated. For real live, see `LIVE_STREAMING.md` — OBS, RTMP, and multi-streaming to Twitch, Kick, YouTube Live, Facebook Live and TikTok Live, with the buyer's own accounts and stream keys.

## What an open network still needs (not included)

- **Hosting and a domain** — the buyer's own, not included in this pack.
- **Real video files and storage** — the demo has no video files at all, only a canvas animation.
- **Accounts, uploads, comments moderation, and copyright handling** — if a buyer opens it up to other people uploading, that is a much bigger build, with moderation, privacy, and copyright rules to follow.
- **Recommendations and scale** — the Trending list here is just the top 5 videos by views. A real recommendation engine is a separate, large project.

## Search — search for anything

Search in `video.html` now searches across **title, channel, description, and playlist** — type any word and the feed filters instantly. If nothing matches, it says so and suggests trying another word or pressing **Clear search**. There are no servers and no tracking: search happens entirely in the buyer's browser, on the page only.
