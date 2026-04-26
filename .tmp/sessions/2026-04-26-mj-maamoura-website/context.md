# Task Context: Maison des Jeunes Maamoura Website

Session ID: 2026-04-26-mj-maamoura-website
Created: 2026-04-26T00:00:00Z
Status: in_progress

## Current Request
Build a fully responsive website for "Maison des Jeunes Maamoura" (دار الشباب المعمورة), a Tunisian youth community center supervised by the Ministry of Youth and Sports. Located in El Maâmoura, Nabeul, Tunisia.

## Context Files (Standards to Follow)
- Existing project: Next.js 16, Tailwind v4, shadcn/ui
- Use cn() utility from lib/utils.ts for conditional classes
- Follow bilingual layout: French (LTR) primary, Arabic (RTL) inline

## Reference Files (Source Material)
- package.json - dependencies
- components.json - shadcn config
- lib/utils.ts - cn() utility
- components/ui/button.tsx - existing shadcn component

## Brand Colors (from logo)
- --brand-blue: #1E90D4 (primary)
- --brand-green: #4CB848 (secondary, free badges)
- --brand-orange: #F7941D (tertiary)
- --brand-red: #E8342A (sport clubs)
- --brand-purple: #8B3FA8 (creative/tech)
- --brand-navy: #0D2E4E (footer)
- --brand-teal: #1ABC9C (languages club)

## Typography
- Primary: Inter (next/font/google)
- Arabic: Noto Naskh Arabic (next/font/google)

## Components to Build
1. Navbar.tsx - sticky, mobile sheet drawer
2. Footer.tsx - 3-column with social links
3. Hero.tsx - with animated badge, fade-in
4. StatsBar.tsx - 4 stats in brand-blue
5. ClubsGrid.tsx - responsive grid with filters
6. WhyJoin.tsx - 4 benefit cards

## Pages
- app/page.tsx - homepage
- app/clubs/page.tsx - full clubs with dialog modals
- app/contact/page.tsx - form + map

## Exit Criteria
- [ ] All pages render without errors
- [ ] Responsive on mobile/tablet/desktop
- [ ] Bilingual text displays correctly
- [ ] All 10 clubs populated with correct data
- [ ] Form validation works
- [ ] Build passes without errors