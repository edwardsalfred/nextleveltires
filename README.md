# Next Level Tires and Detail — website

Premium scroll-animated marketing site for **Next Level Tires and Detail**, a 24/7 mobile tire service and pro detail shop headquartered at 4968 US-80, Jackson, MS 39209.

Built with vanilla HTML, CSS, and JavaScript plus GSAP + ScrollTrigger. No frameworks. Mobile-first. Lighthouse-friendly.

## Project structure

```
nextleveltires/
├── netlify.toml                  # Pins publish dir to site/
├── vercel.json                   # Vercel equivalent
├── README.md                     # You are here
├── research/
│   ├── 01-client-brand.md        # Brand snapshot from logo + business info
│   ├── 02-competitor-analysis.md # Local + national niche research
│   └── 03-build-brief.md         # Strategy + content + tech plan
└── site/                          # Publish directory
    ├── index.html                # Homepage
    ├── tire-service.html         # 24/7 mobile tire service
    ├── detailing.html            # Pro detail packages + ceramic
    ├── service-area.html         # Jackson Metro coverage
    ├── about.html                # Story + crew
    ├── contact.html              # Booking form + phone + email
    ├── 404.html
    ├── competitive-analysis.html # Client-only PDF-ready report (noindex)
    ├── robots.txt
    ├── sitemap.xml
    ├── css/styles.css
    ├── js/main.js
    └── assets/
        ├── logo.svg              # Recreated from provided PNG
        ├── logo-mark.svg         # Badge only (without script)
        └── favicon.svg
```

## Things you MUST update before launch

These are placeholders. Search-and-replace before going live.

| Placeholder | Where it lives | Replace with |
|-------------|----------------|--------------|
| `(601) 259-4048` and `+16012594048` | Every HTML file | The real 24/7 phone number |
| `hello@nextleveltiresanddetail.com` | Every footer | Real inbox |
| `https://formspree.io/f/REPLACE_ME` | `contact.html` | Your real form endpoint (Formspree, Netlify, or your CRM) |
| `https://nextleveltiresanddetail.com` | Canonical + OG tags + sitemap.xml + robots.txt | Real domain (or keep if it's already correct) |
| Owner bio placeholder | `about.html` | 100–150 words about the founder |
| Reviews | `index.html` | Wire up Google Business Profile reviews when populated |
| Logo PNG | `site/assets/` | (Optional) Drop your original logo PNG file in here as `logo.png` and swap the `src` references if you prefer the raster over the SVG recreation |

The **logo.svg** file is a faithful recreation of your provided PNG, built from scratch with the same colors and proportions. It will scale perfectly. If you'd rather use the original raster, save the PNG to `site/assets/logo.png` and find-and-replace `logo.svg` with `logo.png` across the HTML files.

## Local preview

From the project root:

```bash
cd site
python -m http.server 8765
```

Open http://localhost:8765/ in a browser.

## Deploy

### Netlify (recommended)

```bash
# from project root, with Netlify CLI installed
netlify deploy --prod
```

The `netlify.toml` file pins the publish directory to `site/` and sets cache headers. Drop the project on Netlify with no other config.

### Vercel

```bash
# from project root, with Vercel CLI installed
vercel --prod
```

The `vercel.json` file pins the output directory to `site/` and sets cache headers.

### Plain static host (Cloudflare Pages, GitHub Pages, S3, etc.)

Upload the contents of `site/` to your bucket. Make `index.html` the default document and `404.html` the error document.

## What's deliberately not in here

- **No backend.** Forms post to a placeholder endpoint — wire to whatever you use (Formspree is the easiest).
- **No analytics.** Add Google Analytics 4 / Plausible / Fathom in `<head>` of each HTML file when you're ready.
- **No third-party booking calendar.** The booking form is HTML-only. If you use Square Appointments, Calendly, or HouseCallPro, link the "Book Detail" buttons there instead.
- **No CMS.** Copy edits are made directly in HTML files. For a small mobile-service business this is the right call — it's faster, cheaper, and more reliable than WordPress.

## Brand colors (locked)

```
Navy deep    #0F1E4D   Background, hero, footer
Navy logo    #1B2D6B   Cards, mid-tone surfaces
Royal blue   #1E5BC6   Detail accent, links, CTAs
Red          #D72E2A   Tire emergency, primary CTA
Yellow       #F5C518   Trust accents, checkmarks
Off-white    #F7F6F2   Light section background
Steel        #1A1B1F   Ultra-dark cinematic sections
```

## Fonts

- **Anton** — display (headings, hero)
- **Inter** — body
- **Caveat** — script accent ("and Pro Detail")

Loaded via Google Fonts in each HTML head.

## Animations

- GSAP + ScrollTrigger for parallax + reveal
- Pure CSS for hover and micro-interactions
- All animations skip when `prefers-reduced-motion: reduce`
- Three-layer reveal fallback so content can never stay invisible

## Accessibility

- Semantic HTML5 throughout, single H1 per page
- `aria-label` and `aria-expanded` on nav toggle
- All form inputs `font-size: 16px` (prevents iOS Safari zoom)
- Focus styles visible
- Color contrast tuned to WCAG AA on every surface
- Tap targets ≥ 44px on mobile

## Schema markup

Homepage includes LocalBusiness + AutoRepair JSON-LD with:
- Name, image, URL, phone
- Full address
- 24/7 OpeningHoursSpecification
- 8-city areaServed list
- Service offers

Once the domain is live, submit `https://nextleveltiresanddetail.com/sitemap.xml` to Google Search Console.

## Competitive analysis report

`site/competitive-analysis.html` is a print-ready, PDF-friendly client deliverable. It is set to `noindex,nofollow` and excluded in `robots.txt`. Open it in a browser, hit Print → Save as PDF for a polished hand-off document.

---

Built with the Website Builder skill — research-driven competitive intelligence engine. See `research/` for the full strategy paper trail.
