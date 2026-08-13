# Content map — Prestige Thanisandra landing page

Single source of truth for every string on the page. Taken from the brief verbatim where the brief
specifies wording. `[[TOKEN]]` marks a value that must be supplied before launch — every one of them
is also listed in `README.md` under Blockers.

---

## 0. Global / meta

| Slot | Value |
|---|---|
| `<title>` | Prestige Thanisandra \| 2 & 3 Bed Homes, Thanisandra Main Road, Bangalore |
| `<meta description>` | 2 & 3 bed homes on Thanisandra Main Road, North Bangalore. 3 acres, 250+ homes, 10 min to Manyata. Early EOI pricing from Rs 1.73 Cr. (147 chars) |
| Canonical | `[[SITE_URL]]` |
| Company | **Khandare Realtors** — used verbatim everywhere, no variants |
| Address | **Not shown** — client direction |
| Phone | not supplied — no phone appears on the site |
| WhatsApp | set `CONFIG.whatsapp` in `assets/js/main.js`; buttons auto-remove while empty |
| Project RERA | **Omitted entirely** — not shown, not labelled, per client direction |
| Agent RERA | `PRM/KA/RERA/1251/309/AG/260728/007575` |

**Naming rule — enforced everywhere.** The project's marketing name is never used: not in copy, title,
URL, image filenames, or meta. Only these three forms are permitted:
`Prestige Thanisandra` · `at Thanisandra by Prestige` · `Prestige at Thanisandra Main Road`

---

## 1. Partner disclosure — REMOVED at client direction

No "authorised channel partner" sentence appears anywhere on the site. The relationship is conveyed
only by the Prestige **Authorised Sales Partner** badge in the header and footer.

> Noted for the record: the brief (§0.2) called for a written above-the-fold disclosure, citing a
> previous Google Ads suspension. That text has been removed as instructed. If the Ads account is
> reviewed again, this is the first thing to reinstate.

---

## 2. Header

- **Left:** Prestige "Authorised Sales Partner" badge
- **Right of it:** Khandare Realtors mark (tagline-free crop so the wordmark stays legible)
- Centre nav: Overview · Highlights · Price · Gallery · Location
- Far right: **Book a Site Visit** (desktop) / hamburger (below 1080px)

> Amenities and Floor Plans nav items are removed from the DOM while those sections are hidden.

---

## 3. Hero

**H1** (carries the bid keywords)
> Prestige Thanisandra 2 & 3 Bed Homes on Thanisandra Main Road, North Bangalore

**Sub-headline**
> 3 acres. 250+ homes. 10 minutes to Manyata Tech Park and the new Blue Line metro. Early EOI pricing from Rs 1.73 Cr.

**EOI strip**
> EOI OPEN · Not yet launched · Early pricing applies

**CTAs** — primary `Book a Site Visit` (filled) · secondary `Download Brochure` (outline)

**Quick facts row**
| 3 acres | 250+ homes | 2 & 3 Bed | From Rs 1.73 Cr |

**Image** — hero render, captioned as artist's impression.

**Form A also sits in the hero**, beside the copy on desktop and directly below it on mobile.

---

## 4. Overview

**H2** About Prestige Thanisandra

**Body**
> Prestige Thanisandra is a new residential development on Thanisandra Main Road in North Bangalore,
> spread across 3 acres with just over 250 homes. Configurations are 2 and 3 bed, from 1,300 to 2,000 sq ft.
>
> The project is currently at the Expression of Interest stage — it has not been formally launched,
> which is why early EOI pricing is still available and floor and facing are still open to choose.
>
> Manyata Tech Park is 10 minutes away. So is the upcoming Namma Metro Phase 2B (Blue Line) corridor.
> Kempegowda International Airport is 30 minutes.

**Configuration table**

| Configuration | Size | Early EOI price |
|---|---|---|
| 2 Bed | 1,300 sq ft | Rs 1.73 Cr* |
| 3 Bed | 1,700 – 1,900 sq ft | Rs 2.30 Cr* |
| 3 Bed (larger) | 2,000 sq ft | Rs 2.78 Cr* |

\* Early EOI pricing, indicative and subject to revision. Excludes statutory charges. Ask for the full cost break-up.

**CTA** — Download Brochure (soft CTA by design; a hard site-visit ask converts worse this early)

---

## 5. Highlights

**H2** Why Prestige Thanisandra

Six cards, each headlined by a number or hard fact. No adjectives.

1. **3 ACRES, 250+ HOMES** — A boutique development, not a township. No thousand-family scale.
2. **10 MINUTES TO MANYATA** — Thanisandra Main Road puts North Bangalore's largest tech park inside a short commute.
3. **10 MINUTES TO METRO PHASE 2B** — The upcoming Blue Line corridor runs close to the address.
4. **SCHOOLS INSIDE THE SCHOOL RUN** — VIBGYOR, Ekya and Orchids are all within minutes.
5. **MALLS AND HEALTHCARE NEARBY** — Bhartiya Mall 5 min · Elements Mall 10 min · Cloudnine close by.
6. **BUILT BY PRESTIGE** — One of India's most established residential developers.

**CTA** — Book a Site Visit

**Banned words (enforced):** luxurious, iconic, world-class, dream home, premium living, elevate your lifestyle.
**Never write:** anything about price appreciation, rental yield, investment returns or high ROI. Regulatory, not stylistic.

---

## 6. Price

**H2** Price & Payment

**Intro**
> Early EOI pricing, published in full. These are indicative and will be revised at formal launch.

Same table as section 4, plus a `Get Cost Break-up` link on each row and the RERA line beside every price.

**Honesty block — the differentiator**

> ### What's not in the number above
> The prices shown are base prices. Statutory and other charges — GST, registration, and applicable
> development charges — are additional. We'll send you the full break-up with every figure itemised
> before your site visit, so nothing appears later.

**CTAs** — primary `Get the Full Cost Sheet` · secondary `Book a Site Visit`

> ⚠ Do not publish "all-inclusive" or "no hidden charges" until the exact list of what the additional
> charges cover is confirmed by the developer **in writing**. `[[ADDITIONAL_CHARGES_LIST]]`

---

## 7. Amenities — HIDDEN

**H2** Amenities

Four grouped categories, not a flat icon grid: Clubhouse & Fitness · Outdoor & Landscape ·
Family & Children · Convenience & Safety.

> ⚠ **CONTENT BLOCKED.** No confirmed amenity list exists. Section is built but hidden, and its nav item
> removed, until `[[AMENITY_LIST]]` arrives in writing. A section with three generic bullets is worse than
> no section — thin content is a named negative in Google's Landing Page Experience assessment.

**CTA** — Download Brochure

---

## 8. Floor plans — HIDDEN

**H2** Floor Plans

Tabs per configuration: 2 Bed 1,300 sq ft · 3 Bed 1,700–1,900 sq ft · 3 Bed 2,000 sq ft.
Each shows the plan with size and early EOI price beside it. Plans must pinch-zoom on mobile.

**CTA per plan** — Get This Floor Plan on WhatsApp
**Section CTA** — Download All Floor Plans

> ⚠ **CONTENT BLOCKED** until `[[FLOOR_PLANS]]` are supplied.

---

## 9. The Neighbourhood (runs in place of Gallery)

**H2** The Neighbourhood

Location photographs, each captioned with its drive time. Honest, useful, and it supports the location
angle the ads run on. Switches to "Gallery" with captioned renders when `[[RENDER_PACK]]` arrives.

Required shots — `[[LOCATION_PHOTOS]]`:
Thanisandra Main Road · Manyata Tech Park corridor · Bhartiya Mall · Metro Phase 2B alignment ·
Elements Mall · Hebbal flyover approach

Every image caption: **Artist's impression** for renders, or the real drive time for photographs.

**CTA** — Book a Site Visit

---

## 10. Location

**H2** Location — Thanisandra Main Road, North Bangalore

Embedded Google Map, pinned, **lazy-loaded** behind a facade.

**WORK**
- Manyata Tech Park — 10 min
- Kirloskar Business Park — `[[KIRLOSKAR_MIN]]` min

**TRANSPORT**
- Namma Metro Phase 2B (Blue Line) — 10 min
- Kempegowda International Airport — 30 min

**EVERYDAY**
- Bhartiya Mall — 5 min
- Elements Mall — 10 min
- PVR Nagawara — 10 min
- Phoenix Mall of Asia — 20 min

**SCHOOLS & HEALTHCARE**
- VIBGYOR, Ekya, Orchids — within minutes
- Cloudnine Hospital — nearby

**CTA** — Book a Site Visit

> ⚠ Verify every drive time on Google Maps at 9am on a weekday before publishing. A number that only
> holds at midnight loses the buyer on their first Saturday visit — and if the page contradicts the ad,
> that is a landing-page-experience problem too.

---

## 11. Forms — exactly two, four fields maximum each

### Form A — Site Visit (primary conversion)
Name · Phone · Email · Preferred slot *(Sat AM / Sat PM / Sun AM / Sun PM / Weekday — we'll call)*
Button: **Book My Site Visit** → event `site_visit_booked`

### Form B — Download (brochure / price sheet / floor plans)
Name · Phone · Email · Which home? *(2 Bed / 3 Bed / Not sure yet)*
Button by context: **Send Me the Price Sheet** / **Send Me the Brochure** / **Send Me the Floor Plans**
→ event `brochure_download`

No message textarea. No budget dropdown — that gets asked on the call. Every field past the fourth
costs roughly a quarter of your submissions.

**Consent line**
> I agree to be contacted about this project by phone, SMS, email or WhatsApp.

**Thank-you state** — replaces the form in place, never a page reload:
> Sent. Check your phone — we'll call to confirm today.

Plus a WhatsApp button.

---

## 12. Sticky mobile bar

Fixed bottom, always visible, 60/40 split, 64px + safe-area inset:
- **Book a Site Visit** (primary, filled)
- **Download Brochure** (secondary, outline)

---

## 13. Footer

- Khandare Realtors (no address)
- Agent RERA PRM/KA/RERA/1251/309/AG/260728/007575
- Both logos
- Privacy Policy — must be a real, working page. A dead privacy link silently breaks form submissions
  and fails Google's landing page review.
- Terms
- **Disclaimer:** All images are artist's impressions. Not actual site photographs. Prices are indicative
  early-EOI pricing and subject to revision.

---

## 14. CTA map — one primary per section, never two equal-weight buttons side by side

| Section | Primary | Secondary |
|---|---|---|
| Hero | Book a Site Visit | Download Brochure |
| Overview | Download Brochure | — |
| Highlights | Book a Site Visit | — |
| Price | Get the Full Cost Sheet | Book a Site Visit |
| Amenities *(hidden)* | Download Brochure | — |
| Floor Plans *(hidden)* | Get This Floor Plan on WhatsApp | Download All Floor Plans |
| Gallery | Book a Site Visit | — |
| Location | Book a Site Visit | — |
| Sticky mobile bar | Book a Site Visit | Download Brochure |

Rule: one filled, one outline, always.
