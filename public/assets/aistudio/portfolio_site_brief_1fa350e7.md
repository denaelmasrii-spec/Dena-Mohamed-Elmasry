# Master brief: Dena Elmasry's portfolio website

Paste this whole file into an AI site builder (for example Google AI Studio, Build mode), together with `portfolio_content.json` and `case_studies_first_three.md`. Then give the build steps in section 12 one at a time.

## 1. Goal
Build a bilingual (English default, Arabic with full RTL) portfolio website for **Dena Mohamed Elmasry**, a Senior UX/UI and Product Designer based in Alexandria, Egypt. Her goal is to get interviews for a **full-time, remote-first** role. The site must show how she thinks (process and decisions), not only polished screens.

## 2. Audience and the two visitor journeys
- **Recruiter or hiring manager (2 to 3 minutes):** reads the hero, checks the "at a glance" facts, opens one featured case study, scans its metadata and outcome, then downloads the CV or contacts her.
- **Design lead (deeper):** filters the project grid, reads a case study's decisions and reflection, opens a live link, reads About (experience and learning), then contacts her.

## 3. Tech
- Static single-page app: React + TypeScript + Tailwind (or plain CSS variables), no backend, no tracking.
- Routes: `/` (one long page with anchors) and `/work/:slug` (case study). Add `/ar` language prefix or a language switch that keeps the route.
- All text comes from `portfolio_content.json`. Never hard-code copy in components.
- Must be exportable and hostable on free static hosting (Netlify, Cloudflare Pages, GitHub Pages).

## 4. Languages and RTL
- Two locales: `en` (default) and `ar`. A visible language switch in the navigation; the choice is remembered.
- Arabic switches `dir="rtl"` and `lang="ar"`, and mirrors layout, arrows, carousels and timelines.
- Fonts: English display serif (for example Newsreader or Fraunces) + Inter for UI; Arabic: IBM Plex Sans Arabic (UI) and Noto Naskh Arabic (display). Keep font choices in CSS variables so they can change.
- Keep project and company names in English in both languages.

## 5. Information architecture
### Home (one scrolling page, sections alternate light and dark)
1. **Sticky nav (light):** brand "Dena Elmasry", anchors Work, Approach, About, Contact, language switch, and a **Download CV** button.
2. **Hero (light):** eyebrow, headline, sub-headline, "Open to work" line, two buttons (Selected work, Download CV), and an **interactive diagram**: a roles-by-permissions grid. Hovering or tapping a role (Admin, Owner, Department head) highlights which dashboard widgets that role can see.
3. **At a glance (light):** four short facts.
4. **Selected work (dark):** 3 featured case studies as large cards (image, title, one-liner, tags, status, "Read case study").
5. **More work (light):** filter pills (All, Platforms and dashboards, Mobile apps, Websites, Research) and a card grid. Cards show thumbnail, title, one-liner, business tag (B2B or B2C) and year.
6. **Approach (dark):** three pillars with small diagrams.
7. **About (light):** portrait photo, short bio, **experience timeline** with employer logos, and **Education and learning** (degree, then a learning timeline grouped by stage).
8. **Contact (dark):** headline, availability, email (with a "copy email" button), LinkedIn, Behance, Upwork, Download CV.
9. **Footer.**

### Case study page template (`/work/:slug`)
Header (title, one-line hook, hero image) → **metadata strip** (Client, My role, Timeline, Industry, plus a "View live" button when a live URL exists) → **three callouts** (Pattern, Structure, System) → **"The idea" highlighted block** → tags → a **sticky "On this page" nav** (Context, Research and discovery, Approach, Solution, Outcome, Reflection) → the six sections with annotated images and captions → **Next project** link.

## 6. Visual direction (defaults, easy to retheme)
Editorial and calm. Warm off-white (#F7F5F0) alternating with charcoal (#1F1F24). Accent: deep purple (#5B2A86) used sparingly for links, active states and the hero diagram. Generous whitespace, large serif headlines, small monospace-style eyebrows. All colours and fonts are CSS variables. A different style reference may be supplied later, so keep the design tokens in one file.

## 7. Motion
Subtle only: section fade-and-rise on scroll, link and card hover, the hero diagram, smooth anchor scroll, sticky-nav active state. Respect `prefers-reduced-motion` (turn motion off). No autoplay video, no parallax.

## 8. Rules about content (very important)
- Use **only** the text and facts in the content files. **Do not invent** projects, numbers, metrics, awards, quotes, client logos or testimonials.
- Several projects have **no outcome metrics**; show "I'm not reporting performance numbers" style honesty exactly as written.
- Image slots without a file show a neutral placeholder with the caption text, so the page never looks broken.
- A project with no live URL shows no "View live" button.
- Keep the placeholders marked `[needs input]` visible in development mode only.

## 9. Images and assets
- Project images live in `/public/projects/<slug>/` as WebP or PNG, with the file list described in `portfolio_content.json` under `projects[].images`.
- Employer logos live in `/public/logos/`; show them in the experience timeline on small neutral tiles (some logos are white and need a dark tile).
- Portrait photo: `/public/dena.jpg`, vertical crop, used in About.
- CV: `/public/Dena_Elmasry_CV.pdf`.

## 10. Accessibility, performance, SEO
- WCAG 2.1 AA: contrast, visible focus, keyboard navigation, skip link, semantic landmarks, alt text on every image, 44px touch targets.
- Lazy-load images, responsive `srcset`, no layout shift.
- Per-page `<title>` and meta description, Open Graph image, `hreflang` for en and ar.
- Responsive from 360px to wide desktop. The nav collapses to a menu on mobile.

## 11. Acceptance checklist
- [ ] Language switch flips the whole site, including layout direction.
- [ ] Every project in the JSON has a working card and case study route (placeholder text if not yet written).
- [ ] Featured projects are exactly: 3keys, wessam, mini-market.
- [ ] Filters work and are reachable by keyboard.
- [ ] No invented numbers anywhere.
- [ ] Lighthouse accessibility score of 95 or more.

## 12. Build order (give these to the tool one at a time)
1. "Set up the project, the i18n system with `en` and `ar`, the design tokens, and load `portfolio_content.json`."
2. "Build the sticky nav, hero (with the roles-by-permissions diagram) and the at-a-glance strip."
3. "Build Selected work and More work with filters, from the `projects` array."
4. "Build Approach, About (experience and learning timelines), Contact and Footer."
5. "Build the case study template and render `case_studies_first_three.md` for 3keys, mixed-miles and mini-market; use placeholders for the other twelve."
6. "Add motion, reduced-motion support, accessibility fixes and SEO tags. Then run through the acceptance checklist."
