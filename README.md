# Tube — a very nascent YouTube mockup

A static, client-only clone of YouTube. Home feed, search, categories,
watch page with player, like / subscribe / comments (local only), and a
mock upload that plays a file in your own browser.

Live: https://aidencullo.github.io/tube/ (once GitHub Pages is enabled)

## What's in v0.1

- `index.html` — layout: top bar, sidebar, home grid, watch page, upload modal
- `style.css` — YouTube-like styling (white, red accent, rounded thumbnails)
- `app.js` — 10 sample videos, search + category filters, watch / up-next,
  likes, subscribe, comments, local-only upload via `URL.createObjectURL`

## How videos are "stored" right now

They aren't — not on a server.

- Sample videos are free Blender open movies streamed straight from
  Internet Archive (archive.org) — the old Google sample bucket now
  returns 403, which left the player black:
  Big Buck Bunny, Sintel, Tears of Steel, Elephants Dream, etc.
- Thumbnails are placeholder images from picsum.photos.
- Uploads never leave your browser. Picking a file creates a local object
  URL and the video plays from that. Refresh and it's gone.

That's intentional for v0.1: prove the UI before paying for infrastructure.

## What a real version would need

1. **Upload → object storage:** S3 / Cloudflare R2 / GCS, with signed
   upload URLs so the browser uploads direct, not through your server.
2. **Transcoding:** ffmpeg / AWS MediaConvert / Cloudflare Stream to make
   360p / 720p / 1080p + thumbnails, and HLS/DASH for adaptive streaming.
3. **Metadata DB:** Postgres (titles, channels, views, comments, likes),
   plus search (Postgres full-text or Meilisearch/Typesense to start).
4. **Delivery:** CDN (CloudFront / Cloudflare) in front of storage,
   so playback is fast and cheap.
5. **Auth + moderation:** accounts, upload limits, copyright / abuse
   checks — the expensive, un-fun part that makes it a real platform.

## Run locally

Just open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

No build step, no keys, no backend.
