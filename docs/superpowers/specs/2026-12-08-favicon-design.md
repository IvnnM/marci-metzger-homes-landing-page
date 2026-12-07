# Favicon — design

Date: 2026-12-08
Status: approved

## Intent

Give Marci Metzger Homes a favicon so browser tabs, bookmarks, and home-screen
shortcuts show the brand instead of the browser default. The site is a single
static page; the favicon is a narrow extension of the existing gold/ink/Playfair
identity, not a rebrand.

## Goals

- Read as the brand at 16px, the size a browser tab actually renders.
- Match the wordmark: gold `#C7A96B` on ink `#0F1115`.
- Ship with no build step or runtime dependency.

## Non-goals

- No wordmark or identity redesign.
- No `.ico`, PWA manifest, maskable icon, or `theme-color` changes.

## Approaches considered

- **Gold M on ink (chosen).** A single letter survives at 16px and echoes the
  Playfair wordmark. Palette A was picked by the client over B (ink on gold,
  louder in a tab row but less refined).
- **"MM" monogram.** Too dense at 16px; the two letters blur together.
- **House or key glyph.** Instantly reads "realtor" but looks like generic
  stock art and loses the boutique feel.
- **Photo or headshot.** The repo has no local logo; remote photos are
  unreadable at tab size.
- **Playfair Display 500/700.** The real face, but the hairline diagonal faded
  at 16px. 800 keeps the letter legible while staying recognizably Playfair.
- **Playfair small optical sizes (opsz 5–12).** Sturdy at 16px, but the low
  contrast and slab-like serifs read heavier and cheaper at 180px.
- **Hand-drawn M path.** First pass; replaced by the actual Playfair Display
  outline for fidelity.

## Design

- Mark: Playfair Display **M**, weight **800**, extracted as a vector path from
  the variable font (no font file ships). Glyph height 38 of 64 units (74%
  width), optically weighted for small-size legibility.
- Canvas: 64×64, full-bleed ink `#0F1115`, gold `#C7A96B` mark. Full bleed so
  the tab tile stays solid on light and dark browser chrome; iOS rounds the
  Apple touch icon itself.
- Contrast: gold on ink is about 8.4:1.

## Files and wiring

- `favicon.svg` — primary icon, hand-editable path, 1.1 KB.
- `favicon-32.png` — raster fallback for browsers without SVG favicon support.
- `apple-touch-icon.png` — 180×180 iOS home-screen and bookmark icon.
- Three `<link>` tags in `index.html` `<head>`, relative `href`s matching the
  site's existing static-file convention.

PNG fallbacks are rendered from the same SVG, so the artwork has one source.

## Verification

Rendered and inspected at 16px (nearest-neighbor zoom and a light/dark tab
mock), 32px, and 180px. The M reads at tab size; the serifs and the middle
vertex hold at 180px.

Glyph outline sourced from Playfair Display (SIL Open Font License); a logo
made from a typeface is not font software, so no license file ships with the
page.
