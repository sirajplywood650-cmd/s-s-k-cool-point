# Design Brief: S.S.K.COOL.POINT

## Purpose & Tone
Local AC service, sales, and repair business emphasizing affordability and second-hand/refurbished units. Pragmatic, trustworthy, approachable—not corporate or sterile.

## Visual Direction
Cool blue primary (trust, cooling industry standard) with warm rust-orange accent for approachability. Bright green for savings highlights. Light mode with dark accents. Card-based layout with structured grid. Geometric efficiency.

## Color Palette

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Primary | `0.42 0.18 262` (Cool Blue) | `0.68 0.18 262` | CTAs, badges, hero accents |
| Accent | `0.58 0.24 146` (Rust Orange) | `0.72 0.24 146` | Approachability, secondary actions |
| Success | `0.62 0.23 142` (Bright Green) | `0.76 0.23 142` | Savings, discounts, refurbished badges |
| Warning | `0.68 0.2 70` (Gold) | `0.78 0.18 70` | Alerts, stock status |
| Destructive | `0.55 0.22 25` (Red) | `0.65 0.19 22` | Errors, unavailable |
| Muted | `0.92 0.02 250` | `0.22 0.02 260` | Secondary text, borders, backgrounds |

## Typography
Display: **Figtree** (geometric, strong) | Body: **DM Sans** (clean, legible) | Mono: **Geist Mono** (technical)

## Structural Zones

| Zone | Background | Border | Purpose |
|------|-----------|--------|---------|
| Header/Nav | Card (elevation) | Border | Brand, navigation, search |
| Hero | Background + gradient | None | Brand promise, CTA, service areas |
| Product Cards | Card (elevated) | Border | New/Refurbished badges, pricing, CTAs |
| Section Headers | Muted/30 | Border-b | Affordability callout, condition filters |
| Footer | Muted/40 | Border-t | Local contact, service area, hours |

## Spacing & Rhythm
Baseline: 4px grid. Sections: 32px, cards: 16px internal, 24px external.

## Component Patterns
Badge-new, badge-refurbished, badge-savings (condition visibility). Price display: prominent, with savings % highlighted. Trust badges: years, certifications, warranty.

## Motion & Interaction
Smooth transitions (0.3s cubic-bezier) on hover/focus. Condition badges slide in on product load. No excessive animation—functional, not decorative.

## Signature Detail
Second-hand/refurbished products feature a semi-transparent "REFURBISHED" overlay badge + savings percentage in bright green. Pricing always shows both original and discounted amounts.

## Constraints
- No template copies; entirely original branding
- Mobile-first responsive design (sm, md, lg breakpoints)
- Dark mode ready (OKLCH variables included)
- Accessibility: AA+ contrast on all text and interactive elements
