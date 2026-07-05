---
name: aimage-design
description: Use this skill to generate well-branded interfaces and assets for AImage, a full-cycle AI image agency for fast fashion (grows CTR/CR on apparel, footwear, and swimwear/lingerie listings). Contains design guidelines, colors, type, fonts, and UI kit for prototyping or production.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view — link `styles.css` to pick up the real tokens, and build light-first against a cool light-gray canvas (use the `.grid-bg` blueprint grid for hero/feature areas, image tiles for product shots). If working on production code, copy assets and read the rules here to become an expert in designing with this brand.

Key files:
- `styles.css` — the only file consumers link; `@import`s every token file.
- `tokens/` — colors, typography, spacing, effects (radius/shadow/motion), fonts.
- `guidelines/*.card.html` — foundation specimens.
- `ui_kits/website/index.html` — the AImage marketing landing (reference layout).
- `Foundations.html` — one-page system overview.

Brand in one line: a bright light-gray canvas with a faint blueprint grid, oversized BOLD BLACK neo-grotesque headlines, and one highlighter-yellow accent `#F7FF9E` (black text on it) — plus a 3:4 image-tile motif (before/after, variants, winner badges) where real fashion photos live. Black is the inverse surface (stats/contact/footer). Brand name is just "AImage". Voice is results-first and numerate ("We don't guess — we test", "Real numbers, not nice-looking percentages"). No emoji.

Variations: `data-accent="yellow|acid|violet"` (yellow is canonical), `data-type="grotesk|space|mono-display"`, `data-theme="dark"` for inverse surfaces.

When using real metrics, only use confirmed figures (3,156 images/mo, 280 A/B tests/mo, 125 products doubled, 2,170 in production, T-shirts 1.5%→4.5%); mark anything unconfirmed as "data pending" — never invent stats. Image placeholders should be replaced with real fashion photography.

If the user invokes this skill without other guidance, ask what they want to build, ask a few questions, and act as an expert designer who outputs HTML artifacts _or_ production code.
