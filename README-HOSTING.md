# Ringlora Website — Hosting Guide (Cloudflare Pages, Free)

This is a static website (HTML/CSS/JavaScript, no build step, no database).
It is designed for the **free tier of Cloudflare Pages**. Version: see `VERSION`.

> **Important before launch**
> 1. **Domain:** the placeholder domain in the code is `https://ringlora.com`.
>    As of 2026-12-16, RDAP shows **ringlora.com is already registered to
>    someone else** (registered 2026-09-26 via GoDaddy, expires 2027-09-26),
>    so it cannot simply be bought. `getringlora.com` and `ringlora.co`
>    returned RDAP 404 (appears unregistered) on the same date — availability
>    changes, so re-check at a registrar before paying, and do a trademark
>    check before committing to the name. If you choose a different domain,
>    find-and-replace `ringlora.com` in `index.html`, `privacy.html`,
>    `terms.html`, `robots.txt`, and `sitemap.xml`.
> 2. **Contact email:** edit `assets/js/config.js` and set `contactEmail`
>    to a real inbox you check. The demo form's "Send by email" button uses it.
> 3. Do not send outreach email until the site is live on the real domain
>    and the demo form email works.

## Option A — Deploy by drag-and-drop (easiest, no tools to install)

1. Create a free Cloudflare account at https://dash.cloudflare.com/sign-up
   (in Mohammad's own name/email).
2. In the dashboard go to **Workers & Pages → Create → Pages →
   Upload assets**.
3. Name the project `ringlora` (this gives a free
   `ringlora.pages.dev` address; if taken, pick a close variant).
4. Unzip `ringlora-website-source.zip` on your computer and drag the
   **contents** of the folder (index.html, assets/, etc. — not the folder
   itself) into the upload area. Alternatively upload the zip if the
   dashboard offers zip upload.
5. Click **Deploy site**. After a minute the site is live at
   `https://ringlora.pages.dev` (or your chosen project name).
6. Open the URL and test: homepage loads, the interactive demo steps work,
   pricing/FAQ show, and the demo form produces a summary.

To update the site later: Workers & Pages → your project →
**Create deployment** → upload the new files the same way.

## Option B — Deploy with Wrangler (command line)

```bash
npm install -g wrangler        # one time
wrangler login                 # opens browser to authorize your account
cd ringlora-website
wrangler pages deploy . --project-name ringlora
```

`wrangler.toml` in this folder already sets the project name and output
directory (`.` = this folder, since there is no build step).

## Connect a custom domain

You need a domain you own (bought at any registrar) — see the domain note
at the top. Then:

1. In Cloudflare dashboard: **Workers & Pages → ringlora → Custom domains
   → Set up a custom domain**.
2. Enter your domain (for example `getringlora.com`) and click Continue.
3. If the domain's DNS is already on Cloudflare, Cloudflare adds the
   records automatically — just confirm.
4. If the domain is at another registrar, Cloudflare will show you the
   DNS records to add (typically a CNAME from your domain/`www` to
   `ringlora.pages.dev`), **or** ask you to change the domain's
   nameservers to Cloudflare's. Nameserver change is the smoother route:
   in Cloudflare, **Add a site** for the domain (free plan), copy the two
   nameservers Cloudflare gives you, and paste them into your registrar's
   nameserver settings. Propagation usually takes minutes to a few hours.
5. Add both the root domain and `www` as custom domains so both work;
   Cloudflare will redirect one to the other and issue free HTTPS
   certificates automatically.
6. After the domain is live, update the placeholder URLs if your domain
   is not ringlora.com (see note at top), redeploy, and confirm
   `https://yourdomain/sitemap.xml` and `/robots.txt` load.

## Demo form behaviour

- The form validates in the browser, then shows a copyable summary and a
  "Send by email" (mailto) button addressed to `contactEmail` in
  `assets/js/config.js`. Nothing is stored on the server.
- Later, if you add a form backend (Cloudflare Pages Function, Formspree,
  etc.), set `formEndpoint` in `assets/js/config.js` to its POST URL and
  the form will submit JSON there automatically. Note the `_headers`
  Content-Security-Policy `connect-src 'self'` — if the endpoint is on
  another domain, add that origin to `connect-src` in `_headers`.

## Security headers

`_headers` sets CSP, HSTS, X-Content-Type-Options, Referrer-Policy,
Permissions-Policy, X-Frame-Options, and Cross-Origin-Opener-Policy for
all pages, plus a 7-day cache for `/assets/*`. Cloudflare Pages applies
this file automatically. After deploying, you can verify with your
browser's developer tools (Network tab → response headers).

## File map

- `index.html` — homepage (hero, demo, features, calculator, pricing, FAQ, form)
- `privacy.html`, `terms.html` — legal pages
- `assets/css/styles.css` — all styling
- `assets/js/config.js` — contact email / form endpoint settings (edit this)
- `assets/js/main.js` — demo, calculator, form logic
- `assets/img/` — logo.svg, favicon.svg, og-image.svg
- `robots.txt`, `sitemap.xml` — SEO
- `_headers`, `wrangler.toml` — Cloudflare Pages config
- `VERSION`, `CHANGELOG.md` — release tracking
