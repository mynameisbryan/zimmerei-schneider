# zimmerei-schneider — Preview Site

## Mission
Build a modern, high-conversion preview website for **zimmerei-schneider** that is 100x better than their current site — but perfectly tailored to their actual business, services, projects, and tone.

This is NOT a generic template fill. You must deeply study the crawl data to understand the business and build a preview that feels like it was custom-designed for this exact company.

## Master Context
Design intelligence, tech stack patterns, and workflow docs:
`/Users/bryan/Documents/Code/Projects/Own/preview-builder`

Key references:
1. `/Users/bryan/Documents/Code/Projects/Own/preview-builder/design-intelligence/design-rules.md` — Design system rules
2. `/Users/bryan/Documents/Code/Projects/Own/preview-builder/docs/preview-workflow/quality-gates.md` — Quality checklist

## STEP 0: Deep Analysis (DO THIS FIRST)

Before writing any code, study the company in depth. This analysis determines everything.

### 0.1 Read the Brief
Read `company-brief.json` to understand:
- Company name, location, industry, founding year
- Services offered (names, descriptions, which are primary)
- Contact details (phone, email, address)
- Brand colors, design maturity, visual issues
- Score and what it means

### 0.2 Read the Audit
Read `crawl-data/audit.md` carefully — it contains:
- Executive summary of the business
- Target audiences (B2C, B2B, public sector?)
- USPs and competitive advantages
- Current navigation structure + what's wrong with it
- Recommended improved navigation (USE THIS)
- Service descriptions and how they're presented
- Pain points and missed opportunities
- Specific improvement recommendations

### 0.3 Map the Original Site Structure
Read ALL text extracts in `crawl-data/text/` to understand:
- **Navigation hierarchy**: What pages exist? How are they organized?
- **Content depth per page**: Which pages have rich content vs thin content?
- **Services detail**: What does each service actually involve? What's the process?
- **Projects/references**: What real projects have they done? Names, locations, descriptions?
- **Special products**: Any unique offerings (e.g., "bill.box", custom product lines)?
- **Team info**: Who are the people? Titles? Qualifications?
- **Tone of voice**: Formal/technical? Warm/approachable? Traditional/modern?

### 0.4 Map Images to Content
List `crawl-data/images/` and understand what each image shows:
- Group by filename prefix (e.g., `bill-box-*` = product images, `WLS_*` = project photos)
- Identify: hero candidates, service-specific images, project photos, product shots
- Note which images are large/professional vs small/icons

### 0.5 Build Your Content Plan
Before coding, decide:
1. **Navigation**: What nav items? (Use audit recommendations as starting point)
2. **Hero**: What's the #1 message? Which image?
3. **Services**: Which services to highlight? In what order? Which images match?
4. **Projects/References**: Which real projects to showcase? With which photos?
5. **Trust signals**: What real stats exist? (founding year, project count, team size)
6. **About section**: What makes this company special? Team, history, approach?
7. **CTA**: What action should the visitor take? What's the value proposition?

## Data Sources (CRITICAL — NEVER crawl the live website)

All prospect data is PRE-FETCHED in this project:

| Source | What | How to use |
|---|---|---|
| `company-brief.json` | Structured prospect data | Primary data contract — start here |
| `crawl-data/audit.md` | Full website audit (300+ lines) | Navigation recommendations, USPs, pain points |
| `crawl-data/text/` | Plain text per crawled page | **Read ALL of these** — authentic content, tone, details |
| `crawl-data/images/` | All website images | Match to content by filename, copy best to public/images/ |
| `crawl-data/pages/` | Raw HTML per page | Navigation structure, impressum data, structured data |
| `crawl-data/screenshots/` | Homepage screenshots | Visual reference (what to improve, not copy) |
| `crawl-data/profile.json` | Extraction output | Services, contacts (backup to brief) |
| `crawl-data/signals.json` | Signal flags | Trust/tech/contact signals |
| `crawl-data/logo.png` | Company logo | Copy to public/images/ |

## Building the Preview

### Use Subagents for Research
Spawn parallel research agents BEFORE writing code:
1. **Site Structure Agent** — Read ALL `crawl-data/text/` + `audit.md` → report on navigation, content depth, services, projects, team, tone
2. **Brand Agent** — Read `company-brief.json` brand/visual sections + view screenshots → propose full color palette + section styling
3. **Image Agent** — List `crawl-data/images/` with sizes → categorize (hero, services, projects, team) and rank top picks per category
4. **Legal Agent** — Read brief contacts + search `crawl-data/pages/` for impressum → extract all legal data (GF, HRB, USt-IdNr, address)

### Navigation & Page Architecture
The scaffold creates a single-page site with 5 sections. Real businesses need MORE:

**Expand the homepage** (aim for 7-9 sections):
- Hero, Services, Projects/References, About/Company, Process, CTA, Contact
- If the business has a special product → dedicated section (e.g., bill.box)
- If they have a specialization → feature section (e.g., Passivhaus)

**Add sub-pages** based on crawl data depth:
- Service detail pages (if text extracts show rich service content)
- About/Unternehmen page (if there's company history, team info, leadership)
- Product pages (if special products exist)
- Each sub-page must have real content from text extracts

**Extend the copy schema** (`src/lib/copy/schema.ts`):
- Add interfaces for new sections (projects, about, process, etc.)
- Add sub-page copy structures
- Keep EVERYTHING typed and in the copy system — no hardcoded strings

Update `nav.items` in `de.ts` to match the business (use audit recommendations).

### Hero Section
The hero must immediately communicate:
1. **What** the company does (specific to their industry, not generic)
2. **Where** they operate (regional businesses need location)
3. **Why** they're the right choice (USP from audit)
4. **Visual impact** — set `HERO_IMAGE` in hero.tsx for two-column layout with an impressive project photo

### Services Section
- Use `brief.services[]` for the list, **enrich descriptions from `crawl-data/text/`**
- Read the actual service page text extracts — write compelling 2-3 sentence descriptions
- Add `image` field when matching photos exist (match by filename keywords)
- Consider linking to service detail sub-pages

### Projects/References Section (NEW — add this)
Most businesses have project references in their crawl data:
- Create a projects grid with cards showing: title, category, location, image
- Source project names and descriptions from text extracts
- Match project photos from images by filename

### About Section (often better than separate Trust section)
Merge company info + trust signals:
- Company history, founding year, leadership team
- Quality promise and process description
- Trust stats (real data only — founding year, project count)

### Contact Section
- `brief.contact.phone` as clickable `tel:` link
- `brief.contact.email` as clickable `mailto:` link
- Google Maps link/embed if address is available
- Contact form with working API route

### Legal Pages
Extract from `crawl-data/pages/` impressum HTML:
- Geschäftsführer names + titles
- HRB number, Registergericht
- USt-IdNr
- Full address

### Tailwind v4 Technical Notes (CRITICAL)
The scaffold uses Tailwind v4 which is CSS-first:
- Custom colors go in `@theme {}` block in globals.css AND in `:root`
- Color opacity syntax `bg-accent/50` does NOT work with CSS variables — use explicit hex for transparency
- If global heading styles override section-specific colors, use `!` prefix: `!text-surface`
- Dark sections (accent bg) need explicit text color overrides on ALL child elements
- Test dark-on-dark carefully: buttons, headings, body text must all be readable

## Brand & Color System (IMPORTANT)

The preview must feel like a professional brand evolution — keep the core identity but make it modern and polished. DO NOT just copy the raw hex values — build a harmonious palette.

### Available Brand Data (`brief.brand`)
- `primaryColor` — the main brand color (buttons, links, accents)
- `secondaryColor` — complementary brand color (highlights, badges, secondary elements)
- `backgroundColor` — their current page background
- `textColor` — their current body text color
- `palette[]` — all detected colors with roles (bg, text, accent, cta, border, logo)

### How to Build the Color Palette

Set ALL of these tokens in `src/app/globals.css`:

```css
/* PRIMARY — from brief.brand.primaryColor */
--color-accent: <primaryColor>;           /* Buttons, links, active states */
--color-accent-hover: <darken 10-15%>;    /* Button hover, link hover */
--color-accent-soft: <lighten 80-85%>;    /* Light tinted backgrounds, badges */
--color-accent-text: #FFFFFF or #0F172A;  /* Text ON accent (contrast ≥ 4.5:1) */

/* SECONDARY — from brief.brand.secondaryColor */
--color-highlight: <secondaryColor>;      /* Trust badges, kickers, secondary CTAs */
--color-highlight-soft: <lighten 80%>;    /* Highlight backgrounds */

/* SURFACES — adapt to match brand warmth/coolness */
--color-canvas: <warm or cool off-white>; /* Page background — warm brand = #FAFAF5, cool = #F8FAFC */
--color-surface: #FFFFFF;                 /* Card backgrounds */
--color-line: <subtle gray>;              /* Borders — match canvas warmth */
```

### Color Application Strategy
- **Accent (primary)**: Buttons, nav active states, links, CTA backgrounds, focus rings
- **Highlight (secondary)**: Kicker text, trust section badges, stat numbers, secondary buttons, section backgrounds
- **Canvas**: Page background — match the brand's warmth (warm brands get cream/beige, cool brands get blue-gray)
- **Don't overuse accent**: It's for emphasis. Text is `ink`, backgrounds are `canvas`/`surface`

### Contrast Rules
- Accent text on accent background must have ≥ 4.5:1 contrast ratio
- Dark accent (e.g. #0B2A5B) → `--color-accent-text: #FFFFFF`
- Light accent (e.g. #F59E0B) → `--color-accent-text: #0F172A`
- Section variant `proof` should use a tinted background (e.g., accent-soft or highlight-soft)

### Where Secondary Color Shows Up
Update these to use the secondary/highlight color:
- Kicker text above section titles (currently `text-accent` — consider `text-highlight`)
- Trust stats values (make numbers pop with highlight color)
- Section backgrounds for visual rhythm (alternate canvas → surface → accent-soft → highlight-soft)
- Decorative elements, badges, icons

### Typography (`brief.brand.typography`)
- Match the industry tone: construction = bold/strong, services = clean/modern
- Scaffold defaults are good for most cases

### Design Context
- `brief.brand.designMaturity`: `outdated_pre2015` = huge upgrade opportunity
- `brief.visualAnalysis.uxVisualIssues` = problems our preview solves
- The preview should feel like a 100x improvement — modern, clean, fast, professional

## Image Selection Guide

### How to pick images from `crawl-data/images/`
1. **List all images** and group by filename prefix
2. **Skip**: tiny files (icons, gifs, logos, touch icons < 10KB)
3. **Hero candidates**: Large landscape photos showing completed work, building exteriors, impressive projects
4. **Service images**: Photos matching service keywords in filenames
5. **Project gallery**: Construction progress shots, before/after, completed buildings
6. **Team/office**: Photos with people, office shots, team at work

### Copy to public
```bash
cp crawl-data/images/best-hero-photo.jpg public/images/hero.jpg
cp crawl-data/images/service-photo-1.jpg public/images/service-rohbau.jpg
cp crawl-data/logo.png public/images/logo.png
```

Then reference in code: `<Image src="/images/hero.jpg" ... />`

## Color & Contrast Rules
- ALWAYS set `--color-accent-text` for readable button text
- Dark accent (e.g. #0B2A5B) → `--color-accent-text: #FFFFFF`
- Light accent (e.g. #F59E0B) → `--color-accent-text: #0F172A`
- Minimum contrast ratio: 4.5:1 (WCAG AA)
- All derived colors computed from accent, not hardcoded

## Rules
1. Design tokens only — no raw hex colors in components
2. All text via copy system (`src/lib/copy/de.ts`) — no hardcoded strings
3. One primary CTA per section
4. Mobile-first, accessible (WCAG 2.1 AA)
5. Respect `prefers-reduced-motion`
6. NEVER fetch or crawl the live website — all data is in crawl-data/
7. NEVER invent statistics, testimonials, or team members — use only real data
8. Content must feel authentic to THIS specific company — not generic

## Populate Checklist
1. [ ] Read ALL `crawl-data/text/*.txt` files to understand the business deeply
2. [ ] Read `crawl-data/audit.md` for navigation recommendations and USPs
3. [ ] Read `company-brief.json` for structured data
4. [ ] Decide navigation structure based on audit recommendations
5. [ ] Set brand colors in `src/app/globals.css` (accent + accent-text + hover + soft)
6. [ ] Copy logo to `public/images/logo.png`, update header
7. [ ] Select and copy best images to `public/images/` (hero, services, projects)
8. [ ] Set `HERO_IMAGE` in hero.tsx if a good hero image exists
9. [ ] Fill `src/lib/copy/de.ts` with authentic content from text extracts
10. [ ] Add images to service cards where relevant
11. [ ] Update legal pages from crawl-data/pages/ impressum HTML
12. [ ] Run `pnpm build` — must pass with zero errors

## Architecture
- `src/app/[locale]/page.tsx` — Homepage composing 5 sections
- `src/components/sections/` — Hero, Services, Trust, CTA, Contact
- `src/components/layout/` — Header, Footer, MobileStickyCtaBar
- `src/lib/copy/` — Typed i18n (schema → de.ts → getCopy)
- `src/app/api/` — Contact form + CTA response endpoints
