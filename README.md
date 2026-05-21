# Pluckers Wing Bar — Website Revamp

> A full-stack redesign of [pluckers.com](https://www.pluckers.com), built by a CS student who works there and found too many things to ignore.

**Live demo:** [pluckers-revamp.vercel.app](https://pluckers-revamp.vercel.app) *(coming soon)*  
**Audit report:** [AUDIT.md](./AUDIT.md)  
**Stack:** Next.js 14 · TypeScript · Tailwind CSS · Recharts · Framer Motion · Vercel

---

## Background

I'm a junior Computer Science student and a server at Pluckers Wing Bar in San Marcos, TX. After noticing issues with the website that directly affect the guest experience — and hearing feedback from customers firsthand — I decided to do something about it rather than just complain.

I spent a day going through every page on pluckers.com and documented 44 issues across 11 sections. Some are minor polish items. Some, like critically outdated allergen and nutritional PDFs listing menu items that haven't been served in years, are urgent. The full audit is in [AUDIT.md](./AUDIT.md).

This repository is my summer project between my junior and senior year. The goal is to build a production-quality redesign and present it to Pluckers corporate as a working proof of concept — not a pitch deck, but an actual deployed site with real features their current platform doesn't have.

---

## Vision

The current site does its job, but only barely. It gets visitors to a menu and a location — but it doesn't make anyone hungry, it doesn't sell the Pluckers Club rewards program, and it treats a large portion of its customer base (Spanish speakers) as an afterthought.

This redesign is built around three goals:

**1. Make it feel alive.**  
The homepage should feel like Pluckers: loud, fun, confident. A dynamic news carousel surfacing promotions and events on entry. High-quality food photography. Energy.

**2. Actually sell the rewards program.**  
The Pluckers Club is genuinely excellent — free meals, birthday perks for the whole family, challenges, table naming rights at 2,500 points. The current page undersells it badly. This version leads with an interactive savings calculator so guests can see exactly what membership is worth to them personally, based on how often they visit.

**3. Fix what's broken.**  
Spanish language support that actually works across every page. Allergen information that's accurate and readable. A menu that doesn't require infinite scrolling. A navigation bar that doesn't have 12 competing items.

---

## Features

### Homepage
- **News & Events Carousel** — rotating cards for promotions, new menu items, and upcoming events, pulled from a structured data layer. Auto-plays, pauses on hover, fully accessible.
- **Pluckers Club teaser** — quick benefit highlights with a direct sign-up CTA above the fold.
- **Location finder** — inline search by city, rendered without a full page reload.

### Menu (`/menu`)
- **Sticky category tabs** — Sauces · Apps · Entrées · Sides · Desserts. Jump anywhere without scrolling.
- **Entrée filter bar** — filter by Wings, Boneless, Sandwiches, Burgers, or Salads within the Entrées section.
- **Collapsible sections** — reduce vertical length without hiding information.
- **Visible allergen callouts** — bold, badged, and prominent. Not buried in a slow PDF.
- **Sauce availability by location** — surface which sauces aren't available at a given store.

### Pluckers Club (`/club`)
- **Tier ladder visualization** — Member → Elite (1,000 pts) → Legend (2,500 pts), with benefits at each level.
- **Savings calculator** — input visit frequency, average check size, party size, and family details. Outputs estimated annual point earnings, dollar value, free meals, and birthday savings. Rendered as a live bar chart.
- **Sauce recommendation quiz** — 4 questions about heat tolerance and flavor preference, returns a personalized sauce recommendation. Built as a simple scoring engine with a clear path to a trained ML classifier.

### News (`/news`)
- **Split layout** — current news on the left, Giving Back stories on the right.
- **News archive** — older items move to `/news/archive` automatically, keeping the main page current.
- **Homepage carousel integration** — featured news surfaced directly on the landing page.

### Site-wide
- **Spanish language support** — implemented with `next-intl`. Every page. Every form. Actually works.
- **Accessible tap targets** — all interactive elements meet WCAG 2.1 AA minimum (44×44px). Fixes one of the most consistent issues in the audit.
- **Performance** — static generation where possible, image optimization via `next/image`, no slow PDF embeds.

---

## Audit Summary

The full audit is in [AUDIT.md](./AUDIT.md). High-level findings:

| Severity | Count |
|----------|-------|
| 🔴 Critical | 16 |
| 🟡 Moderate | 20 |
| 🟢 Minor | 8 |

Top 5 highest-impact issues addressed by this project:
1. Spanish language support broken on highest-traffic pages
2. Allergen/nutritional PDFs severely outdated — items listed that haven't been served in years
3. No primary CTA on the Pluckers Club page
4. Food menu requires excessive scrolling with no filtering or navigation
5. Navigation dropdown too long with redundant and misplaced items

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Next.js 14 (App Router) | SSG/SSR flexibility, file-based routing, image optimization |
| Language | TypeScript | Type safety across the full data model |
| Styling | Tailwind CSS | Fast iteration, consistent design tokens, no CSS bloat |
| Animation | Framer Motion | News carousel, page transitions, micro-interactions |
| Charts | Recharts | Savings calculator visualization |
| Carousel | Embla Carousel | Lightweight, accessible, touch-friendly |
| i18n | next-intl | EN/ES support, locale routing |
| Deployment | Vercel | Zero-config, preview deployments per branch |

---

## Project Structure

```
pluckers-revamp/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout (Navbar, Footer)
│   ├── page.tsx                # Homepage
│   ├── menu/page.tsx
│   ├── club/page.tsx
│   ├── news/page.tsx
│   └── locations/page.tsx
│
├── components/
│   ├── layout/                 # Navbar, Footer
│   ├── home/                   # Hero, NewsCarousel, LocationFinder
│   ├── menu/                   # MenuCategoryTabs, EntreeFilter, MenuItem, AllergenBadge
│   ├── club/                   # SavingsCalculator, TierLadder, BenefitCards
│   ├── sauce-quiz/             # QuizCard, QuizResult
│   └── ui/                     # Button, Badge, Card, Collapsible (shared primitives)
│
├── lib/
│   ├── data/                   # menu.ts, news.ts — structured content layer
│   ├── types/                  # Shared TypeScript types
│   ├── utils/                  # savings.ts, sauce-quiz.ts
│   └── hooks/                  # useLocale, useCarousel, etc.
│
└── public/                     # Static assets
```

---

## Getting Started

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/pluckers-revamp.git
cd pluckers-revamp

# Install
npm install

# Run dev server
npm run dev

# Open
open http://localhost:3000
```

---

## Roadmap

- [x] Project scaffold, types, data layer
- [x] Navbar (streamlined, accessible, language toggle)
- [x] Footer
- [ ] Homepage hero
- [ ] News carousel
- [ ] Menu page (tabs, filters, allergen callouts)
- [ ] Pluckers Club page (tier ladder, savings calculator)
- [ ] Sauce recommendation quiz
- [ ] News page (split layout + archive)
- [ ] EN/ES i18n implementation
- [ ] Locations page
- [ ] Vercel deployment + custom domain

---

## A Note on Scope

This is an unsolicited personal project. I'm not affiliated with Pluckers Wing Bar beyond being an employee at one location. The intent is to demonstrate what the site could be and present it to the right people. All brand assets used here belong to Pluckers Wing Bar — I'm not claiming ownership of any of them.

If you work at Pluckers and you're reading this: I'd love to talk.  
Corporate office: [stishgart@pluckers.net](mailto:stishgart@pluckers.net)

---

## Author

**[Your Name]**  
Computer Science, [Your University] · Class of 2027  
[github.com/YOUR_USERNAME](https://github.com)  
[linkedin.com/in/YOUR_PROFILE](https://linkedin.com)
