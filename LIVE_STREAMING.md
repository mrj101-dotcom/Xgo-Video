# Garland Video — Live Streaming Guide

## The demo in `video.html` is simulated live only

Pressing **“Go LIVE (simulated)”** shows a LIVE badge, a simulated viewer count, and a simulated live chat with canned messages. No real streaming happens, no real viewers are watching, and nothing is sent anywhere. That is deliberate: this pack includes no streaming account, no stream key, and no server.

## How real live streaming works

To go live for real, a developer needs:

1. **A streaming account** on the platform they want to stream to.
2. **A stream key** from that platform — a secret that proves the stream is theirs. Never share it, never put it in source code, never publish it.
3. **Broadcasting software** — usually OBS Studio (free), or the platform's own app.
4. **An RTMP URL + stream key** entered into OBS — OBS sends the video to the platform, the platform shows it to viewers.
5. **Bandwidth** — a stable upload connection. Live video uses a lot of upload data.

A common real setup is: camera/mic → OBS Studio → RTMP → platform (Twitch / YouTube Live / etc.) → viewers. For playback on a website, the platform usually provides an embed, or the stream is delivered as HLS (HTTP Live Streaming) from a streaming server.

## Multi-streaming — Twitch, Kick, YouTube Live, Facebook Live, TikTok Live

Multi-streaming means sending **one** live broadcast to several platforms at the same time. The buyer needs **their own account and their own stream key on each platform** — none are included in this pack, and no real keys or accounts are in this guide.

| Platform | What you need | How it usually works | Notes |
|---|---|---|---|
| **Twitch** | Twitch account, stream key from Creator Dashboard → Settings → Stream | OBS → RTMP URL `rtmp://live.twitch.tv/app` + your stream key | Most established for live gaming/chat. Affiliate/Partner rules apply to monetisation. |
| **Kick** | Kick account, stream key from Creator Dashboard | OBS → Kick RTMP URL + your stream key | Newer platform, similar OBS setup to Twitch. Check Kick's current terms. |
| **YouTube Live** | YouTube channel, verified, live streaming enabled, stream key from YouTube Studio → Go Live | OBS → YouTube RTMP URL + your stream key, or use YouTube's built-in webcam/mobile live | YouTube may require channel verification and a waiting period before live is enabled. |
| **Facebook Live** | Facebook account / Page, live producer access | OBS → Facebook RTMP URL + stream key, or use Facebook Live Producer in the browser | Streaming to a Page usually needs Page admin access. |
| **TikTok Live** | TikTok account, live access (usually needs a follower minimum / account age), stream key where available | TikTok Live Studio, or OBS → TikTok RTMP URL + stream key where TikTok provides one | Live access rules change often and vary by region — check TikTok's current requirements. Some accounts cannot stream from OBS and must use TikTok's own app. |

## How to multi-stream in practice

- **OBS alone** can only send to one RTMP destination at a time. To reach several platforms at once, most creators use one of these:
  - **A multi-stream service** such as Restream, Streamlabs, or similar — you send one stream to the service, it forwards it to Twitch, Kick, YouTube Live, Facebook Live, TikTok Live, etc. These services are usually paid, and you still need your own account and stream key on each destination.
  - **Multiple OBS outputs / a local RTMP server** — advanced, needs more upload bandwidth (one upload per platform) and more setup.
- **Bandwidth:** multi-streaming multiplies upload usage. A stable, fast upload connection matters more than download speed.
- **Chat:** each platform has its own chat. Multi-stream services often combine chats into one view; OBS alone does not.
- **Rules differ per platform:** music, content, and monetisation rules are not the same on Twitch, Kick, YouTube, Facebook, and TikTok. Check each platform's rules before streaming the same content everywhere.
- **Do not share stream keys.** A stream key lets anyone stream as you. Treat it like a password: keep it in the streaming software only, never in code, screenshots, or chat.

## What this pack does NOT include

- No streaming accounts, no stream keys, no Restream or other service subscription.
- No OBS setup, no server, no hosting, no bandwidth.
- No guarantee a platform will accept a stream, or that live access will be granted — that is the platform's decision, based on the buyer's account.
- The demo live mode in `video.html` stays simulated. A developer must build the real streaming part using the platform's own tools, as above.
