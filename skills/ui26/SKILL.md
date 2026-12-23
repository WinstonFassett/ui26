---
name: ui26
description: Install and use ui26 components (React, Svelte, Astro) from its shadcn-compatible registry. Use when adding a ui26 component, choosing a behavior base (machine, Bits UI, Radix, progressive), or theming with ui26 tokens.
---

# ui26

Source-distributed UI. Each component is a view file per framework plus a shared `<name>.tv.ts` (Tailwind Variants) that carries all styling.

## Install

- One component: `npx shadcn add https://winston-ui26.netlify.app/r/<react|svelte|astro>/<name>.json`
- Index for agents: https://winston-ui26.netlify.app/llms.txt (full tv source: `/llms-full.txt`).
- `/r/<framework>/registry.json` lists every item name, including items that do not support that framework; the `llms.txt` lists only supported ones.

## Pick the behavior base

Some components come in several siblings with different behavior. All share the same `<name>.tv.ts`, so switching does not change appearance.

- `<name>-machine-ui`: ui26's own vanilla state machine (`dialog-machine-ui`). React and Svelte.
- `<name>-bits-ui`: Svelte, built on Bits UI (`dialog-bits-ui`).
- `<name>-radix-ui`: React, built on Radix UI (`dialog-radix-ui`).
- `<name>-progressive`: no-JS-first siblings: native `<dialog>` (`dialog-progressive`, React and Svelte), radio-input tabs (`tabs-progressive`, React), `popover-progressive` and `tooltip-progressive` (Svelte). Use these when the page must work without JavaScript.

## Themes

Themes are CSS on a semantic token contract (`--background`, `--foreground`, `--primary`, `--accent`, `--radius`, `--shadow-*`, font stacks). `/r/themes/<name>.json` is a `registry:theme` item; select with `data-theme="<name>"` (dark: `<name>-dark`). Do not hard-code colors or shadows in components.

## Regenerate

After changing any `*.tv.ts`: `pnpm dlx tsx apps/docs/scripts/tailwind-plugin.ts --components registry --css src/styles/global.css --out registry/plugin/ui26.css` from `apps/docs`.
