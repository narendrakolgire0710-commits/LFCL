# LFCL — Latur Football Champions League · Season 1

One folder = the whole website. It is **both the source code and the deployable site** (plain HTML / CSS / JS, no build step).

```
index.html        the website
style.css         all styles (incl. the stadium intro at the bottom)
script.js         all behaviour: players data -> results engine -> site code -> intro -> speed safety net
results.html      admin page: type match scores (e.g. 2-1), see the table + playoffs, download results-data.js
results-data.js   the scores that are live on the website (the ONLY file you update during the season)
404.html          not-found page
_headers          Cloudflare Pages headers: security, caching, Early Hints
assets/           images, audio, intro textures (never re-compressed)
tools/            make-intro-lights.py  - regenerates the intro lighting textures (optional)
```

## Deploy (Cloudflare Pages)
1. Put these files in your GitHub repo (replace the old ones) and push.
2. Cloudflare Pages -> your project: **Build command: (empty)** · **Build output directory: `/`**.
   (Or: Cloudflare Pages -> Create -> *Direct Upload* -> drag this folder.)

## Update match results
Open `results.html` (double-click it, or `/results.html` on the live site) -> type the final score of each match
(`2-1`) -> **Download results-data.js** -> replace that file in the repo and push. The fixtures, Match Centre,
points table and playoffs update by themselves. Playoff matches 29-32 get their teams from the table; if a playoff is level,
add penalties like `1-1 (4-3)`.

## After you get your domain (WhatsApp / Facebook sharing)
Social apps only accept **absolute** image addresses. Once you know your site address (the `*.pages.dev` one or your own domain), in `index.html` change
`og:image` and `twitter:image` from `assets/og-image.jpg` to `https://YOUR-DOMAIN/assets/og-image.jpg`, and (optional) add
`<link rel="canonical" href="https://YOUR-DOMAIN/">` and `<meta property="og:url" content="https://YOUR-DOMAIN/">` in the `<head>`. The share card itself
(`assets/og-image.jpg`, 1200x630) is already made. iPhone home-screen icon: `assets/apple-touch-icon.png`; browser tab icon: `favicon.ico`.

## The intro
While it plays, nothing below the hero is rendered or downloaded (a tiny inline script in the `<head>` sets `html.intro-calm`; it is released at the merge, with a 14 s failsafe).
If you ever edit that inline script, its `sha256` in the Content-Security-Policy (`index.html` meta tag **and** `_headers`) must be updated too.
The choreography waits (max 2.6 s) until its textures, logos and fonts are decoded, so it never plays half-loaded; a small spinner shows if that takes longer than half a second.
Links like `/#schedule` skip the intro and land on the section. Set `PLAY_ONCE_PER_SESSION = true` in `loader()` (script.js) to show it only on the first visit of a browser tab.
Floodlights ignite -> logo -> the 8 team logos -> title -> everything merges into the home page (the logo flies into the navbar).
* It starts only when its textures, logos and fonts are decoded (a small spinner shows on slow connections, max 2.6 s wait).
* Length: `MIN` in the `loader()` function of `script.js` (milliseconds, default 4300). A tap/click skips it.
* A deep link such as `https://yoursite/#schedule` skips the intro and opens that section. `PLAY_ONCE_PER_SESSION = true`
  (top of `loader()`) shows the intro only once per browser tab session.
* Music starts as the intro starts. Browsers only allow sound after a tap/click/key press, so if autoplay is blocked the
  first tap or key press anywhere starts the music (the navbar shows "TAP FOR MUSIC" until then).
* The intro uses the same stadium photo as the hero (`assets/hero-stadium.jpg`), so the merge into the home page is seamless.
  Lighting textures are baked: `assets/intro-lights*.webp`, `intro-flare.webp`. Re-create them with
  `python3 tools/make-intro-lights.py` (needs numpy + Pillow).

## Glass navigation
The top bar follows the visitor but stays small: a slim glass pill at the top that smoothly shrinks into a compact pill once the page is scrolled (`.nav.scrolled`).
The top bar and the mobile dock are frosted glass (`GLASS NAVIGATION` block at the end of style.css). The mobile bottom dock stays visible while
scrolling; to hide it add `.m-tabs{display:none}` at the end of style.css. The blur is small and cheap, and it turns itself off (the bars stay tinted) on
devices that cannot keep up, on browsers that draw in software, behind open pop-ups, when the browser has no `backdrop-filter`, and for visitors who
prefer reduced transparency.

## Speed notes
* While the intro plays only the hero is rendered/downloaded; the rest is released at the merge. After the intro, `smartPrefetch()` (script.js) quietly pre-loads the
  remaining images one at a time when the browser is idle (never on data-saver / 2G / 3G, never in a hidden tab), so scrolling and pop-ups find them ready.
* `gpuCheck()` (script.js) detects browsers that render in software (no real graphics chip: old PCs, remote desktops, hardware acceleration off) and
  switches those to the light mode. Real GPUs - every normal phone, Mac and PC - are never affected.
* Animations only use transform / opacity (GPU). Closed pop-ups and the hidden home page do not animate in the background.
* Three automatic safety levels, all in `script.js`, none of which touch images or layout:
  1. `html.no-gpu` - the browser renders in software (no graphics chip): glass bars become solid and the endless decorative loops pause.
  2. `html.no-glass` - a device whose typical scroll frame is slower than ~24 ms loses only the glass blur.
  3. `html.perf-lite` - typical frame slower than ~40 ms (twice in a row): endless decorative loops pause too.
  Capable devices never reach any of them.
* Reduced-motion visitors get a static intro and native scrolling instead of Lenis.
* Cloudflare compresses html/js/css (Brotli) automatically; `_headers` also sends Early Hints for the key files.
