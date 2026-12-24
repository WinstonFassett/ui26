# Design

## Visual Theme

Sharp, precise, editorial. Warm off-white in light mode; near-black in dark mode. One fog-blue accent. Boxes have a small 3px corner; capsules (switch, slider, progress, avatar) are fully round. No shadows. No gradients. Hierarchy through 1px hairline borders and background elevation tiers.

Dark mode is primary — the target user is in a terminal environment. Light mode is fully supported and equally intentional.

## Color

Strategy: **Restrained** — tinted neutrals + one accent used at under 10% surface area.

All values are source hex (from the design handoff). Convert to OKLCH when authoring new tokens.

### Light mode

| Role | Value | Use |
|------|-------|-----|
| Background | `#f6f5f1` | Page background |
| Panel | `#ffffff` | Cards, panels tier 1 |
| Panel 2 | `#faf9f6` | Raised surfaces |
| Panel 3 | `#ecebe4` | Hover state backgrounds |
| Border | `#e3e0d8` | Primary dividers |
| Border soft | `#ecebe4` | Subtle separators |
| Text | `#15130f` | Primary copy |
| Text dim | `#6a665d` | Secondary copy |
| Text mute | `#747068` | Third-tier text, 4.5:1 on the page |
| Input border | `#97948e` | Outline of fields with no fill, 3:1 on the card |
| Accent | `#8ab4d8` | Fog blue — active states, links, focus |
| Accent soft | `rgba(138,180,216,0.2)` | Callout backgrounds, hover tints |

### Dark mode

| Role | Value | Use |
|------|-------|-----|
| Background | `#0e0e0f` | Page background |
| Panel | `#141416` | Cards, panels tier 1 |
| Panel 2 | `#1a1a1c` | Raised surfaces, hover backgrounds |
| Panel 3 | `#212124` | Deepest surfaces |
| Border | `#2e2e32` | Primary dividers |
| Border soft | `#1e1e20` | Subtle separators |
| Text | `#ececec` | Primary copy |
| Text dim | `#8a8a90` | Secondary copy |
| Text mute | `#7e7e82` | Third-tier text, 4.5:1 on the panel |
| Input border | `#626264` | Outline of fields with no fill, 3:1 on the panel |
| Accent | `#8ab4d8` | Fog blue — same as light |
| Accent soft | `rgba(138,180,216,0.14)` | Callout backgrounds, hover tints |

### Semantic colors

| Role | Light | Dark |
|------|-------|------|
| Success | `#2f7a3a` | `#8fd1a3` |
| Warning | `#a35a00` | `#e6b86a` |
| Danger | `#b3332e` | `#e68a8a` |
| Info | `#1f5ab8` | `#8fb9d6` |
| Purple | `#6a3fb5` | `#b89dd8` |

### Alternative accent options (swap into `--color-accent`)

- Soft Gold `#e6d089` — warm, refined
- Lavender `#b89dd8` — dusty, unexpected
- Apricot `#e0a876` — warm, friendly

### Code syntax

| Token | Light | Dark |
|-------|-------|------|
| Keyword | `#6a3fb5` | `#c8a6ff` |
| Identifier | `#0a6fb3` | `#8fd1ff` |
| String | `#a35a00` | `#ffd48a` |
| Comment | `#a09b91` | `#56565c` |
| Highlight | `#fff6b3` | `#2a2a15` |

## Typography

Three families only. Never more.

- **Georgia** (pinned stack `Georgia, Cambria, "Times New Roman", serif`) — H1 display title, stat numerals, wordmark only. System font, no web font. Newsreader was tried and dropped: its ascent/descent box sits about 5px high next to Geist at 40px (3px at 22px). If it returns it must ship with `ascent-override: 100.5%` and `descent-override: 29.5%`.
- **Geist** — all UI text, body copy, H1–H3, buttons, labels, sidebar items. 400–700.
- **Geist Mono** — code, filenames, ids, keyboard shortcuts, version pills. Never for navigation, section labels, badges or form labels. 400/500/600.

### Type scale

| Style | Family | Size | Line height | Weight | Letter spacing |
|-------|--------|------|-------------|--------|----------------|
| Display XL | Georgia | 64px | 1.02 | 400 italic | -0.025em |
| Display LG | Georgia | 48px | 1.02 | 400 | -0.022em |
| H1 | Geist | 28px | 1.2 | 600 | -0.015em |
| H2 | Geist | 20px | 1.25 | 600 | -0.015em |
| H3 | Geist | 15px | 1.3 | 600 | — |
| Body LG | Geist | 15px | 1.55 | 400 | — |
| Body | Geist | 13px | 1.55 | 400 | — |
| Caption | Geist | 11px | 1.4 | 400 | — |
| Label | Geist | 12-14px | 1.4 | 500-600 | — |
| Code | Geist Mono | 12px | 1.6 | 400 | — |

### Casing rules

- Labels, section titles, table headers, nav: sentence case Geist. No ALL-CAPS and no tracked micro-labels anywhere (the mono-caps eyebrow reads as an AI/terminal costume).
- Headlines: Sentence case, never Title Case
- Buttons: Sentence case (`Get started`, `Save changes`)
- Badges: sentence case Geist 11px (`Active`, `P1`)
- Sidebar items: Sentence case

Body line length: cap at 65–75ch.

## Spacing

Base unit: 4px grid. Common steps: `4 / 8 / 12 / 16 / 24 / 32 / 48px`. (The previous 14 / 20 / 28 steps were almost never used in code.)

Key layout dimensions:
- Content padding: `48px 56px`
- Sidebar item padding: `3px 16px`
- Stat row gap: `48px`
- CTA button gap: `8px`
- Content width: `56rem`

## Layout

3-column docs layout:
- Sidebar: `240px`
- Main content: `1fr`
- TOC: `260px`
- Top nav: `44px` tall

No container wrapping the whole page. Sections sit in the grid.

## Components

### Borders

1px hairlines everywhere. No exceptions for decorative use. Decoration stays faint, but the outline of a field with no fill is functional, so it is `--input`, held at 3:1 against its surface.

- Active sidebar item: `2px solid accent` left + `panel2` background + weight 500
- Active tab: `1.5px solid accent` bottom (underline is the default Tabs variant; pill is opt-in)
- Active TOC item: `1.5px solid accent` left, `padding-left: 8px`, `margin-left: -10px`
- Callouts: `2px solid accent` left + accent-soft background
- Toasts: `2px solid <semantic-color>` left

### Corner radii

Two shape classes, one token each:
- **Boxes** (buttons, inputs, textareas, cards, dialogs, popovers, tabs, badges, checkboxes): `--radius`, 3px in editorial. Tune this to make the whole system softer or harder.
- **Capsules** (switch, slider, progress, avatar, and any badge that contains a status dot `●`): `--radius-pill`, fully round. A dot is a circle, so the chip around it takes the circle's end shape; a badge without a dot (priority, count) stays a box. A semicircle is a different shape from a softened corner, so it has its own token.

### Shadows

None in editorial: every `--shadow-*` is `0 0 #0000` and `--highlight-inset` is `inset 0 0 #0000` (not `none`, which breaks focus and invalid rings) in both the light and dark block (dark is a peer block and must restate them). Elevation through 1px borders + background tier (`panel` → `panel2` → `panel3`). Components read `var(--shadow-*)` so other themes can opt in.

### Hover states

- Sidebar items: text-primary + `panel3` background
- Links: underline, `text-underline-offset: 3px`, `text-decoration-thickness: 1px`
- Hover swaps to a solid background tier (`muted`, or a `color-mix` of the fill with foreground) rather than fading opacity. Buttons may lift a shadow step on hover and press down 1px on active
- Color, border, shadow and transform transition for 100 to 150ms with the standard ease-out curve

### Iconography

No icon library. All icons are Unicode glyphs in Geist Mono:

| Glyph | Use |
|-------|-----|
| `→` | CTA arrow, forward navigation |
| `↗` | External link |
| `⎘` | Copy / clipboard |
| `✕` | Close, delete, error |
| `⌘` | Command key |
| `⌕` | Search |
| `✦` | AI / Claude indicator |
| `⤓` | Apply / download |
| `⧉` | Duplicate |
| `↵` | Enter / submit |
| `▾` | Dropdown indicator |
| `●` | Status dot (accent, active/live) |
| `✓` | Checkbox check |
| `⚠` | Warning |
| `ℹ` | Info |

No emoji anywhere (replace `⚡` with `✦`).

Logo: `mdi-state-machine` SVG (24×24, `currentColor`).

## Motion

Transitions are welcome when they explain a change of state; keep them short (100 to 200ms) and ease-out. Dialogs, popovers, dropdowns and tooltips fade and zoom in and out, and slide a few pixels from their anchor side. The dialog backdrop blurs. Switch thumbs slide. No page transitions, no bouncing, no elastic curves, no looping decoration.

## Hero card pattern

2-column layout with 1px border, `panel2` background:
- Left pane: SVG canvas `460×200`, dotted grid (0.7r circles, 60×50px spacing), nodes as sharp 32px rectangles in accent color
- Right pane: syntax-highlighted code with line numbers
- Active elements use accent color

## Stat rows

Georgia italic numeral (18px) + Geist label (12px). Flex gap 48px.
Format: `2kb gzipped · 0 dependencies · 100% type-inferred`

## Version pills

Geist Mono 11px in a `1px bordered` capsule. Format: `v2.1`. No background fill.
