# LFCL website — security notes

This is a **static website** (HTML, CSS, JavaScript, images, one audio file). It has no
server code, database, login, forms, cookies or API keys, so SQL injection, CSRF and
API/backend attacks have nothing to attack. Security therefore lives in how the site is
served and how the browser is told to treat it.

## What protects the site

| Area | What is in place | Where |
|---|---|---|
| XSS | Strict Content-Security-Policy: scripts only from this site and one pinned CDN file; no inline scripts, no inline event handlers, no `eval`; objects/plugins off. All dynamic text is escaped (`esc()`) or set with `textContent`. | `netlify.toml`, `index.html` (meta fallback), `script.js` |
| Clickjacking | `frame-ancestors 'none'` and `X-Frame-Options: DENY` | `netlify.toml` |
| HTTPS | `Strict-Transport-Security` (1 year), `upgrade-insecure-requests`; Netlify serves HTTPS and redirects HTTP | `netlify.toml` |
| MIME sniffing | `X-Content-Type-Options: nosniff` | `netlify.toml` |
| Privacy / leakage | `Referrer-Policy`, third-party loads send no referrer, camera/mic/location/payment/USB etc. disabled | `netlify.toml`, `index.html` |
| Cross-origin isolation | `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin` (other sites cannot hot-link your images) | `netlify.toml` |
| Tabnabbing | every `target="_blank"` link has `rel="noopener noreferrer"` | `index.html` |
| Private files | `/.git`, `.env*`, `netlify.toml`, `README.md`, this file and the old `LFCL_Website/` copy return 404 | `netlify.toml` |
| Bots / abuse | per-IP rate limit (600 requests / 60 s, then HTTP 429) | `netlify.toml` |
| Secrets | none in the project; `.gitignore` blocks `.env`, keys and logs | `.gitignore` |

## Two things to know

1. `style-src-attr 'unsafe-inline'` is allowed because the site uses inline `style="..."`
   attributes (for animation delays and team colours). This cannot run script.
2. The smooth-scroll library (Lenis) is loaded from jsDelivr, pinned to version 1.3.29.
   To lock it with Subresource Integrity, generate the hash yourself and add it to the tag:
   `curl -s https://cdn.jsdelivr.net/npm/lenis@1.3.29/dist/lenis.min.js | openssl dgst -sha384 -binary | openssl base64 -A`
   then use `integrity="sha384-<result>" crossorigin="anonymous"`.

## After every deploy

- Open the deploy log -> *Post processing* and confirm the headers, redirects and rate-limit rule were accepted.
- Test the site at https://securityheaders.com and https://observatory.mozilla.org.
- Turn on **Force HTTPS** and, for a custom domain, 2-factor login on your Netlify and GitHub accounts.
- If you ever add a form, login or API, it must be validated and escaped on the server and protected with CSRF tokens and its own rate limit.
