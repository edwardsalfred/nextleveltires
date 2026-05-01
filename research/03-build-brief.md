---
name: 03-build-brief
description: Master build brief for Next Level Tires and Detail — combines brand extraction and competitor analysis into a build plan ready for execution
---

# Build Brief — Next Level Tires and Detail

## Strategic Position

**One brand. Two services. One number. Around the clock.**

Next Level is the only mobile provider in Jackson Metro that does *both* tires and detail. Every page reinforces that wedge. Tire customers feel the speed and reliability. Detail customers feel the polish and pride. The brand is the bridge.

## Design Direction

### Refined Color Palette

Built directly from the logo. Locked.

| Role | Hex | Usage |
|------|-----|-------|
| Navy (deep) | `#0F1E4D` | Dominant background. Hero base. Footer. |
| Navy (logo) | `#1B2D6B` | Mid-tone surfaces. Card backgrounds on dark sections. |
| Royal blue | `#1E5BC6` | Section accents. Detail-lane CTAs. Motion gradients. |
| Red | `#D72E2A` | Emergency / phone CTA. Tire-lane accent. |
| Yellow | `#F5C518` | Trust accents (checkmarks, ratings, "24/7"). Sparingly used. |
| Off-white | `#F7F6F2` | Light section background. Body copy on dark. |
| White | `#FFFFFF` | Pure. Cards on light sections. |
| Steel | `#1A1B1F` | Optional ultra-dark sections (cinematic detail showcases). |

### Typography

- **Display / Headlines:** Anton (Google Fonts) — compressed bold sans, matches the boxy "NEXT LEVEL" wordmark in the logo. All-caps treatment for hero. Title-case for section heads.
- **Body:** Inter — neutral, fast, readable.
- **Script accent:** Caveat — italic handwritten for "and Pro Detail" callouts only, mirroring the script under the badge in the logo. Used sparingly (3-4 places max).

### Photography style guide

- Real, on-location, documentary feel.
- Hero: a lit-up service van on US-80 at dusk (placeholder until client supplies; will use a tasteful CSS gradient + 3D placeholder).
- Tire section: hands-on close-up — torque wrench, lug nuts, jack stand.
- Detail section: paint reflection, polisher in motion, before/after split.
- People: crew portrait — placeholder slot reserved for client photo.

### Animation Plan

- GSAP + ScrollTrigger throughout.
- Hero: typewriter / fade-in stack — "TIRES." → "DETAILS." → "AT YOUR LOCATION." Number "24/7" counts up from 0.
- Service cards: rise-and-reveal on scroll, subtle tilt on hover.
- "How it works" strip: horizontal scroll-pinned narrative — Call → Arrive → Done.
- Color washes: as you scroll between tire and detail sections, background transitions navy → black → royal blue.
- Reduced-motion users get static fade only.
- 3D placeholder: a marked slot in the hero for a future scroll-stop video of the truck rolling up.

### What to avoid

- Generic blue/white detailing template look.
- Stock photos of dealership cars or smiling-people-with-clipboards.
- Bouncy SaaS-style animations.
- "Click here to learn more" CTAs.
- Em-dash ornament copy. Periods and commas.
- Empty review sections.

## Site Architecture

Single-page-app feel, but built as multi-page HTML for SEO and performance.

```
/                       Homepage — both lanes, one funnel
/tire-service.html      24/7 mobile tire deep-dive
/detailing.html         Pro Detail packages + ceramic
/service-area.html      Jackson, Pearl, Brandon, Clinton, Ridgeland, Madison, Flowood, Byram
/about.html             Who we are, why mobile, the crew
/contact.html           Phone, text, book, map
/competitive-analysis.html (noindex — client-only)
404.html
```

### Navigation

Sticky top nav. Logo left, links center, two-button CTA right (red "Call 24/7", blue "Book Detail"). On mobile: logo left, hamburger right opens full-screen drawer with body-scroll lock.

Persistent mobile-only bottom bar: split half-and-half — "📞 Call" and "🗓 Book."

## Content Framework

### Hero — three headline options

A. **"24/7 mobile tires. Pro detail at your driveway."**
   *Sub:* "Flat at 2 a.m.? Detail at noon? One call. We come to you anywhere in Jackson Metro."

B. **"We come to you. Day. Night. Driveway. Office."**
   *Sub:* "Mobile tire service and pro detail across Jackson, Pearl, Brandon, and the metro. Open 24/7 on US-80."

C. **"One number for tires. Same number for detail."**
   *Sub:* "Jackson's only 24/7 mobile shop that does both. Call now or book online."

**Recommendation:** Option A. Strongest first three words ("24/7 mobile tires") match the logo's literal claim, then bridges into detail. Two services, one breath.

### Value Proposition (above the fold)

```
🛞  Tires fixed in 30 minutes or less, anywhere in Jackson Metro.
✨  Pro detail done while you work — in your driveway, your office, your job site.
📞  One call. Two services. 24/7.
```

### Section order (homepage)

1. **Hero** — Headline + speed promise + dual CTA (Call + Book)
2. **Trust strip** — "Insured · Licensed · 4968 US-80 Jackson MS · Open 24/7" — single row of badges
3. **Two lanes** — "What we do" — split section: TIRES (red accent) | DETAIL (blue accent), each with its own CTA
4. **Tire deep dive** — services list, response promise, what we carry, fleet line for US-80 truckers
5. **Detail packages** — Express / Pro / Showroom — three-tier card grid with starting prices and "what's included"
6. **How it works** — 3-step horizontal scroll: Call → We roll → Done
7. **Service area** — Map / neighborhood list with same-day promise
8. **Social proof** — Google reviews placeholder + star count (populate when live)
9. **Why us** — Owner-led, 24/7, two-services advantage, US-80 location
10. **Final CTA** — Big red emergency band + blue book band
11. **Footer** — Hours, address, phone, links, schema

### CTA Strategy

- **Primary (tire):** "Call 24/7 — (601) XXX-XXXX" — red, sticky, never far from view
- **Primary (detail):** "Book your detail" — blue, opens booking form / external scheduler
- **Secondary:** "Text us" / "Get a quote" — links to SMS or short form

> Phone number placeholder: insert client's real number before launch. Currently using `(601) 259-4048` as placeholder; mark with comment.

### SEO Keyword Targets

Per page:

- **Homepage:** mobile tire repair Jackson MS · mobile car detailing Jackson MS · 24 hour tire service Jackson · Next Level Tires and Detail
- **Tire page:** flat tire roadside Jackson · mobile tire change Pearl MS · 24/7 tire service US-80
- **Detail page:** mobile car detailing Jackson MS · ceramic coating Jackson · paint correction Pearl MS
- **Service area:** mobile tire Brandon MS · mobile detailer Madison MS · etc. — one cluster per neighborhood

Schema markup: LocalBusiness, AutoRepair, AutoDetailing, OpeningHoursSpecification (24/7), GeoCoordinates for 4968 US-80, AreaServed list of 8 neighborhoods.

## Conversion Playbook

- **Primary goal:** Phone call (tire) or detail booking submission
- **Secondary goal:** Newsletter / SMS list opt-in (build for the future)
- **Lead capture:**
  - Tire: `tel:` link + click-to-call button. Always.
  - Detail: 6-field booking form (name, phone, vehicle, service, preferred date, address) → emails owner + sends SMS confirmation
- **Trust signals to embed:**
  - "Insured & Licensed" — top of page
  - Google star rating + review count — once populated
  - "Serving Jackson Metro since [YEAR]" — populate from client
  - Real photos of crew + van — placeholder slots, swap on launch
- **Risk reducers:**
  - Money-back-if-we're-late guarantee on tire emergency? (Optional — confirm with owner)
  - Free estimate language on detail
  - Transparent starting prices on every package

## Tech & Deploy

- HTML5, CSS, vanilla JS
- GSAP + ScrollTrigger via CDN
- Google Fonts: Anton, Inter, Caveat
- Mobile-first CSS, breakpoint at 720px
- `prefers-reduced-motion` respected
- Lighthouse 90+ targets
- Deploy: Vercel or Netlify, `site/` as publish dir
- `vercel.json` and `netlify.toml` both shipped
- Forms: HTML form posts to a placeholder endpoint (Formspree/Vercel form action) — owner will wire to email + SMS in production
- Logo: SVG version generated to match the provided PNG, saved at `site/assets/logo.svg`. Owner can drop the original `logo.png` in `site/assets/` to replace.

## Hard Stop — Approval Checkpoint

Before I build, please confirm:

1. **Hero headline option** — A (recommended), B, or C? Or your own line?
2. **Phone number** — what's the real 24/7 number? (Placeholder right now is `(601) 259-4048`.)
3. **Detail packages and starting prices** — does this fit?
   - **Express Detail** — wash + vacuum + windows + tires dressed → starts at $99
   - **Pro Detail** — full interior shampoo + clay bar + wax + engine bay → starts at $249
   - **Showroom Ceramic** — paint correction + 1-year ceramic + interior reset → starts at $599
4. **Tire response promise** — "30 minutes or less anywhere in Jackson Metro" OK, or different number?
5. **Service area** — Jackson, Pearl, Brandon, Clinton, Ridgeland, Madison, Flowood, Byram — add or remove anything?
6. **Owner / about copy** — would you like me to write a placeholder bio you can edit, or leave blank for the client?
7. **Booking form action** — leave as a Formspree placeholder, or do you have an existing email/CRM/scheduler to wire to?

If you're happy with sensible defaults across the board (option A hero, placeholder phone for now, the tier prices above, 30-min tire promise, the 8 neighborhoods, placeholder bio, Formspree placeholder), reply **"build it"** and I'll ship Phase 5 immediately.
