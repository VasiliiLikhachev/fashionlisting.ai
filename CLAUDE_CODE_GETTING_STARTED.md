# Working on this project in Claude Code

This is the **AImage** marketing site + a small design system ("Figma Weave"). These files are real, working source — open them and edit directly. No build step required; everything runs by opening the HTML in a browser.

## How to preview
Static files, relative asset paths. Serve the folder over a local web server (not `file://`, or images may be blocked):

```bash
# from the project root
python3 -m http.server 8000
# then open http://localhost:8000/ui_kits/website/index.html
```

## What's where
- `ui_kits/website/index.html` — **the main landing page** (hero, before/after slider, approach pairs, cases, portfolio). Single self-contained file: CSS in a `<style>` block at the top, JS at the bottom. Start here.
- `ui_kits/website/images/` — all photos used by the site. **`README.md` in that folder is the source of truth**: it lists every image slot, which block it belongs to, the expected filename + aspect ratio, and whether the file exists yet.
- `styles.css`, `tokens/`, `Foundations.html` — the design-system tokens (color, type, spacing) and foundations page.
- `guidelines/` — written design guidelines.
- `SKILL.md`, `readme.md` — design-system docs.
- `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json` — **generated** by the design-system compiler. Don't hand-edit; they're rebuilt from the sources above.

## Image conventions (important)
- Missing images are intentional: each `<img>` has `onerror="this.remove()"` and sits over a colored placeholder, so absent files degrade gracefully instead of showing broken icons.
- **hero tiles expect `.png`; pair / case / portfolio images expect `.jpg`.** See `ui_kits/website/images/README.md` for exact names and which slots are still empty.
- Aspect ratios are enforced in CSS via `aspect-ratio` — match them when adding real photos (hero tiles 3:4, before/after 4:5, pairs 4:5, portfolio 3:4).

## How the page is structured (index.html)
- Top `<style>` defines CSS custom properties (`--radius-tile`, `--shadow-md`, etc.) and all component styles. Edit tokens there to restyle globally.
- Sections in order: hero (marquee/wall of variants + draggable before/after slider), "approach" pairs, cases, portfolio, footer.
- Scroll-reveal: elements with `data-reveal` animate in via an IntersectionObserver in the bottom `<script>`.
- The before/after slider and hero marquee/wall logic are plain vanilla JS at the bottom — no framework.

## Suggested first tasks
- Fill remaining image slots (see images/README.md status table).
- Tune copy/colors in the `<style>` token block.
- If recreating in a framework (React/Vue/etc.): treat `index.html` as the visual reference and port section by section, reusing the token values.
