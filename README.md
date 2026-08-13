# Prestige Thanisandra — landing page

Static site for **Khandare Realtors**. No framework, no build step, no dependencies.
Upload the folder to any host and it runs.

```
index.html            the landing page
privacy-policy.html   real, working page (a dead privacy link fails Google's review)
terms.html            terms + disclaimer
assets/css/styles.css design system — every colour sampled from the Khandare logo
assets/js/main.js     ~7 KB vanilla JS. CONFIG block at the top is the only thing to edit
assets/img/           WebP renders + logos, every file under 200 KB
CONTENT-MAP.md        every string on the page, and where it came from
serve.py              local preview only — do not upload
```

## Before it goes live — edit one block

Open `assets/js/main.js`. Everything configurable is in the first 15 lines:

```js
var CONFIG = {
  whatsapp:        '',   // digits + country code, e.g. '919812345678'
  leadEndpoint:    '',   // where the forms POST
  mapQuery:        'Thanisandra Main Road, Bengaluru, Karnataka',
  ga4:             '',   // G-XXXXXXXXXX
  adsConversionId: '',   // AW-XXXXXXXXX
  metaPixel:       ''    // numeric pixel id
};
```

Leave a value empty and the UI depending on it is **removed**, not rendered broken.
With no `whatsapp` the WhatsApp buttons delete themselves. With no `leadEndpoint` the
forms still validate and show the success state so the flow stays testable.

## Still outstanding

| Needed | Blocks |
|---|---|
| Lead endpoint / CRM URL | Forms currently succeed without sending anywhere |
| WhatsApp number | WhatsApp buttons are removed until supplied |
| GA4 / Ads / Pixel IDs | No tracking fires. Keep `site_visit_booked` and `brochure_download` as separate conversions — they are not worth the same |
| Amenity list, in writing | `#amenities` is built but `hidden`, and absent from the nav |
| Floor plans | `#floor-plans` is built but `hidden`, and absent from the nav |
| Developer-approved renders | Current images are AI renders from the supplied video, every one captioned "Artist's impression" |
| Written list of additional charges | Needed before anything says "all-inclusive" or "no hidden charges" — do not publish those words until then |
| Drive times verified at 9am on a weekday | Location section. A number that only holds at midnight loses the buyer on their first Saturday visit |

To switch a hidden section on: delete the `hidden` attribute on the `<section>`, and add its
link back to both the header `.nav` and the `.drawer`.

## Decisions worth knowing

- **Project RERA is not shown anywhere** — not the number, not the label. Agent RERA
  `PRM/KA/RERA/1251/309/AG/260728/007575` appears under both price tables, in the booking
  section and in the footer.
- **No partner-disclosure sentence** anywhere, at client direction. The relationship shows only
  through the Prestige *Authorised Sales Partner* badge. The original brief (§0.2) asked for a
  written above-the-fold disclosure and tied its absence to a prior Google Ads suspension — if
  the Ads account is ever reviewed, reinstate that line first.
- **No company address**, no phone number on the page.
- **Prestige badge left, Khandare mark right** in the header. The header uses a tagline-free crop
  of the Khandare logo so the wordmark stays legible at small sizes; the footer uses the full lockup.
- **Poppins only.** No serif, no script, no emoji — icons are an inline SVG sprite.

## Verified

Measured in headless Chrome at 500 / 640 / 768 / 1024 / 1280 / 1920 px:

- No horizontal scroll at any width
- One `<h1>`, correct heading order, no skipped levels
- No interstitial or popup on load
- Price tables become stacked cards below 640px — nothing scrolls sideways
- Map is a facade until clicked: zero iframes on load
- 8 of 11 images lazy-loaded, no broken images, every image has alt text
- Forms block empty submission, mark the 5 invalid fields, and replace themselves in place on success
- No placeholder tokens and no emoji render anywhere

Contrast, all AA or better: white on navy 17.25:1 · ink on bone 16.9:1 · gold on navy 5.44:1 ·
gold-deep on bone 4.85:1. White-on-gold (3.17:1) is never used.

## Deployed

**https://prestige-thanisandra.vercel.app** — Vercel project `prestige-thanisandra`,
team `meerkhurramm-gmailcoms-projects`.

Redeploy after any change:

```bash
vercel deploy --prod --yes
```

`vercel.json` sets clean URLs (so `/privacy-policy` works and `.html` redirects to it),
immutable one-year caching on images, a week on CSS/JS, and `nosniff` /
`strict-origin-when-cross-origin` / `SAMEORIGIN` headers.
`.vercelignore` keeps `serve.py`, `README.md`, `CONTENT-MAP.md` and `.claude/` off the public site —
verified returning 404.

**Live but not ad-ready.** Two things are true of the deployed site right now: the forms validate and
show the success state but POST nowhere until `CONFIG.leadEndpoint` is set, and there is no project
RERA number. Don't point paid traffic at it until both are resolved.

## Local preview

```bash
python3 serve.py
```

Then open http://127.0.0.1:4173
