# AImage — Design System

Brand & UI design system for **AImage** — a **full-cycle image agency for fast
fashion**. AImage grows **CTR / CR** on apparel, footwear, and swimwear/lingerie
listings by generating multiple AI image variants per product, A/B-testing them, and
shipping the winner.

> **Status:** Foundations + first landing. This delivers the *design code* (color,
> type, fonts, spacing, radius, elevation, motion), specimen cards, and the marketing
> **landing page** built from the client's wireframe in the AImage visual style.

---

## 1. What is AImage?

A done-for-you **image production agency** for fashion e-commerce. The pitch, in the
brand's own words:

- *"Full-cycle image agency for fast fashion. We grow CTR by 3× on apparel and
  footwear."* · *"We just happen to be really good at A/B testing."*
- **We don't guess — we test.** Every product gets several generated variants
  (up to ~15); the winning image is shipped after testing.
- **Full-cycle:** the client never touches the generation. From any source photo
  (even a phone shot) to a live product page.
- **Hard categories included:** swimwear & lingerie, where most AI tools lose quality.
- **AI scale + a human eye:** AI generates models and variants at volume; experts
  review where it changes the outcome.
- **Real numbers, by category:** e.g. T-shirts **1.5% → 4.5% CTR** (not a rounded
  "2×"). 2,170 products in full-cycle production.

**Confirmed metrics (from the brief):** 3,156 images delivered last month · 280 A/B
tests run last month · 125 products with CTR more than doubled.

**Tagline:** *AI scale + a human eye.* · **Brand name:** **AImage** (no sub-word).

### Surfaces
1. **Marketing website / landing** — the primary surface. *(built — see UI kit)*
2. (Future) client portal / variant-review tool.

### Sources given to me
- **Visual style reference:** weave.figma.com (Figma Weave) — used **only** for the
  *look & feel* (light canvas, blueprint grid, bold black type, highlighter-yellow
  accent, image-tile motif). AImage is **not** affiliated with Figma/Weavy; all
  Weavy/Figma naming has been removed.
- **Site structure:** the client's wireframe `aimage-landing-wireframe.html`
  (imported to `uploads/`), which defines the 6 landing blocks. The landing follows
  this structure in the AImage style.

> ⚠️ Some figures in the wireframe are flagged *"need info"* (red italics) — e.g.
> swimwear lift, jeans/dresses CTR, throughput phrasing. Those are shown as
> **"data pending"** placeholders, never invented. See *Caveats*.

---

## 2. Content fundamentals (voice & tone)

- **Confident, plain-spoken, results-first.** Short declarative claims, often a
  fragment: *"We don't guess — we test."* · *"Real numbers, not nice-looking
  percentages."* · *"Results by category."*
- **Second person, benefit-first:** speaks to *you / your catalog*. *"you never touch
  the generation."*
- **Specific over vague:** real CTR figures (*1.5% → 4.5%*), real counts (*2,170
  products*, *up to 15 variants*). Avoids rounded marketing fluff — that honesty *is*
  the positioning.
- **Casing:** Title/Sentence case headlines; **UPPERCASE** mono for eyebrows, tile
  captions, and metric labels.
- **No emoji.** Restrained, premium, technical.
- **Fashion + performance vocabulary:** CTR, CR, A/B test, variant, listing, catalog,
  SKU, swimwear/lingerie, footwear, before/after.
- **CTAs:** *See case studies · Start a conversation · Send.*

Tone in one line: *a performance agency that happens to make beautiful fashion
images — confident, numerate, no fluff.*

---

## 3. Visual foundations

**Overall feel:** a **bright, technical, editorial** canvas. A cool light-gray ground
with a faint **blueprint grid**, oversized **black** neo-grotesque headlines, generous
whitespace, and one loud **highlighter-yellow** accent. The color comes from the
**fashion imagery** itself (shown in rounded image tiles), not the chrome.

- **Color / theme:** **Light-first.** Ground is cool light gray (`--canvas` `#E8EAEF`);
  content sections go **white** (`--paper`). Text is **near-black** (`--ink` `#0B0B0D`)
  → gray. **Signature accent = highlighter yellow** (`--accent` `#F7FF9E`) with **black
  text on it** — CTAs, highlighted words, winner badges. **Black** (`#0B0B0D`) is the
  **inverse surface** (stats band, contact, footer). An optional vivid **spectrum**
  exists for category tags only.
- **Type:** One **bold neutral neo-grotesque** for display + text (the reference reads
  like **Aeonik / Helvetica Now** → substituted with **Hanken Grotesk**, FLAGGED).
  Display is **huge, heavy (700), tracked tight** (`-0.03 → -0.045em`). A **technical
  mono** (**JetBrains Mono**), UPPERCASE + letter-spaced, captions image tiles and
  metrics (*VARIANT 02 · WINNER · CTR 1.5% → 4.5%*).
- **Backgrounds:** light gray + **44px blueprint grid** (`.grid-bg`) for hero/feature
  areas; **white** for content; **black** for stats/contact/footer. Imagery sits in
  rounded **image tiles** (the place real fashion photos go).
- **Image-tile motif:** the signature device. Rounded tiles (~14px), 3:4 portrait for
  product shots, with a mono caption and optional **winner** badge; before/after pairs
  split a tile in two; variant strips show several side by side.
- **Borders:** **hairlines** as low-opacity black (`rgba(11,11,13,.06/.10/.18)`).
- **Corner radii:** image tiles ~**14px**, cards ~**18px**, controls & chips **pill**.
- **Cards:** white surface + soft low-contrast shadow lifting off the gray canvas;
  hover lifts slightly. **Accent is a flat highlighter fill**, not a glow.
- **Shadows:** soft, cool, **low-contrast** (`rgba(17,22,40,.06–.18)`).
- **Blur:** the sticky nav is light **glass** (translucent canvas + `blur(18px)`).
- **Hover:** light tint / slight lift; accent buttons darken (`--accent-hover`).
  **Press:** `--accent-press`; pills nudge down 1px.
- **Motion:** smooth, restrained. Ease `cubic-bezier(.22,1,.36,1)`, 120–360ms. One
  signature flourish: stat **counters count up** on scroll (reduced-motion safe).
- **Layout:** wide containers, big section rhythm, oversized type, sticky light nav.

---

## 4. Iconography

- AImage leans on **photography + the image-tile motif**, not a dense icon set.
- Functional glyphs should be **thin geometric line icons** (~1.5px stroke, rounded
  joins). Inline **checks** (✓ in a yellow chip) mark list items; **arrows (→)** appear
  in metrics (*1.5% → 4.5%*) and CTAs.
- **No emoji.** No brand icon font confirmed.
- **Substitution (FLAGGED):** use **[Lucide](https://lucide.dev)** via CDN until the
  brand provides its own SVGs.
- **Logo:** the brand is a **text wordmark "AImage"** set in the display face (black
  pill in the nav) — no separate mark requested.

---

## 5. Index / manifest

**Global entry (consumers link this one file):** [`styles.css`](./styles.css) — `@import` list.

**Tokens** (`tokens/`): `fonts.css` · `colors.css` (ramp, accent, spectrum, inverse,
grid, status, semantic aliases; `data-accent` + `data-theme="dark"`) · `typography.css`
· `spacing.css` · `effects.css` (radius, shadow, blur, motion, z-index).

**Specimen cards** (`guidelines/*.card.html`) — Design System tab:
- *Colors:* neutral ramp · signature accent · spectrum (category tags) · borders/inverse/status · accent alternates
- *Type:* display scale · headings & body · mono labels · type variations
- *Spacing:* spacing scale · radius scale · elevation
- *Brand:* wordmark & tagline · image tile & case card · nav & motion

**UI kit** — [`ui_kits/website/index.html`](./ui_kits/website/index.html): the AImage
**landing** (hero · stats · approach pairs · cases · portfolio · process · contact),
built from the wireframe. Placeholder image tiles mark where real photos go.

**Showcase:** [`Foundations.html`](./Foundations.html) — one-page system overview.

**Skill:** `SKILL.md`. **This file:** `readme.md`.

### Variations
- **Accent:** `data-accent="yellow|acid|violet"` (default **yellow** — canonical).
- **Type voice:** `data-type="grotesk|space|mono-display"`.
- **Theme:** `data-theme="dark"` for the inverse (stats/contact/footer surfaces).
- **Grid:** add `.grid-bg` for the blueprint grid.

---

## 6. Caveats — please confirm 🔴

1. **Real fashion photos needed.** The landing & tiles use styled **placeholders** —
   drop in real before/after + variant images to finish it.
2. **Pending metrics.** Swimwear lift, jeans/dresses CTR, throughput phrasing, and the
   human-review scope are flagged *"data pending"* per the wireframe — confirm the real
   figures before publishing (do not guess).
3. **Fonts are substitutes.** Display/text → **Hanken Grotesk**, mono → **JetBrains
   Mono** (you approved keeping these). Send real files (Aeonik/Helvetica Now-like) to
   self-host.
4. **Accent confirmed:** `#F7FF9E` (per your note). Easy to retune in `colors.css`.
5. **Logo:** currently the text wordmark "AImage" (no mark, per your note).
6. **Next:** send any remaining site sections / pages and I'll extend the kit and add
   reusable components on top of these foundations.
