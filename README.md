# freedomconstructioniowa.net

Website for **Freedom Construction Inc.** — family-owned general contractor in Ankeny, IA.

Live at [freedomconstructioniowa.net](https://freedomconstructioniowa.net)

## What's in this repo

| File | Purpose |
|---|---|
| `index.html` | Single-page website — all HTML, CSS, and JS in one file |
| `assets/` | Logo, favicon, OG image, project photos |
| `CNAME` | GitHub Pages custom domain config |
| `sitemap.xml` | Search engine sitemap |
| `robots.txt` | Crawler instructions |

## Tech

- Plain HTML/CSS/JS — no frameworks, no build tools
- Hosted on GitHub Pages (free)
- DNS/CDN/SSL via Cloudflare (free)
- Contact form via Formspree (`xeenpkzk`)
- Analytics: Google Analytics 4 (uncomment GA block in `<head>` once you have a measurement ID)

## To-Do Before Launch

- [x] Formspree wired (`xeenpkzk`)
- [x] Phone confirmed as Yasko's number, `info@freedomconstructioniowa.net` confirmed
- [ ] **Drop the 5 listing photos into `assets/photos/`** (see filenames in the next section)
- [ ] Add `assets/og-image.jpg` (1200×630) — see "OG Image" section below
- [x] GA4 wired (`G-6BPYNLQK40`)
- [ ] Optional: drop in a real logo file at `assets/logo.svg` if Yasko has a designed one. Current logo is a minimal house outline that matches the inline SVG used in the nav/footer.

## Photos

The HTML expects these 5 files to live in `assets/photos/`. Until they're added, the page will render with broken-image placeholders in those spots.

| Filename | Source URL |
|---|---|
| `cascade-falls-exterior.jpg` | https://photos.zillowstatic.com/fp/a5441e9c19cb05fbd47dc8648c0cf9d0-cc_ft_1536.jpg |
| `cascade-falls-interior.jpg` | https://photos.zillowstatic.com/fp/01f4d71a4ff12a319ca1a1db11c00c5f-cc_ft_1536.jpg |
| `abilene-2207-exterior.jpg` | https://photos.zillowstatic.com/fp/6a170f8eee62db049d3f1a424e633b76-cc_ft_1536.jpg |
| `abilene-2303-exterior.jpg` | https://photos.zillowstatic.com/fp/415e688712443676fcc1048f541f651e-cc_ft_1536.jpg |
| `urbandale-141st-exterior.jpg` | https://photos.zillowstatic.com/fp/b3b1fa0f84e4310b5b4402bc63a091e2-cc_ft_1536.jpg |

## OG Image

`assets/og-image.jpg` is the preview image that appears when someone shares a link to the site in iMessage / WhatsApp / Slack / Facebook / X / etc. Without it, those services show a generic placeholder.

It's not a screenshot of the site — it's a single image, 1200×630px, JPG or PNG. The simplest approach is to take the `cascade-falls-exterior.jpg` photo and crop/resize it to 1200×630. A nicer version would have a logo + tagline overlay (e.g., "Freedom Construction · Roofing · Siding · New Builds · Ankeny, IA"). Either works.

## Recent Builds Section

Currently features four homes:

- **Newest:** 2112 SW Cascade Falls Dr, Ankeny (custom 2025 build) — Cascade Falls is shown as the latest build, not as an active for-sale listing. When it sells, swap it for the next new build.
- **Past projects:** 2207 SW Abilene Rd (Ankeny, 2016), 2303 SW Abilene Rd (Ankeny, 2020), 4118 141st St (Urbandale, 2006).

All cards link out to Zillow.

## Contact

(515) 865-5270 · info@freedomconstructioniowa.net · Ankeny, IA
