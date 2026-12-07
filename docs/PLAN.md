# Plan: dashboards.noletorious.com

Status: scaffold built. Date: 2026-12-06. [ARCHITECTURE.md](ARCHITECTURE.md) describes what exists.

## Goal

One site of data dashboards, organised by industry: fintech, health, geospatial, general business, transit, and more later. Build the scaffold first, then add industries as data arrives.

## Shape

One app, one deploy, one path per industry. No backend at the start.

```
api/                  server functions, only when a source needs one
src/
  app/                router, layout, navigation, error and not-found pages
  industries/
    registry.ts       one list drives navigation, homepage cards and routes
    <industry>/       one self-contained folder per industry
  components/         dashboard shell, KPI card, chart card, source note, empty state
  charts/             shared wrappers for ECharts, D3 and Plotly
  data/
    client.ts         fetch wrapper: timeouts and errors
    sources/          one file per source: URL, schema, transform, attribution
    useSource.ts      the one hook dashboards use
  lib/                formatters and types
public/data/          JSON snapshots
scripts/data/         fetch and clean scripts
docs/
```

Adding an industry means one folder and one registry line.

## Stack

- React 18, TypeScript, Vite, Tailwind CSS v4, `@noletorious/ui`
- React Router, with filters kept in the URL
- TanStack Query for fetching, Zod for response validation
- Vitest for data transforms

Starts from the owner's Vite starter, without its payments, backend, auth, ads or form modules.

## Charts

| Library | Use for |
| --- | --- |
| ECharts | Default: line, bar, candlestick, heatmap, gauge |
| D3 | Custom visuals such as flows and transit maps |
| Plotly | 3D, scientific and statistical plots |

One library per chart. All go through the wrappers in `src/charts/` so they share theme colors and resizing. Plotly loads only where it is used.

## Homepage

`/` is the gallery: one card per industry with a chart preview, filters by industry and chart library, and the theme pickers. Fake data is labelled "sample". Charts load as they scroll into view.

## Themes

Two independent settings: mode (light, dark, system) and color palette (Slate by default, plus Ocean, Forest, Ember, Violet and High contrast). The choice is saved, applied before first paint, and can be set by link (`?palette=ocean`).

Palettes belong to `@noletorious/ui`, released as v0.2.0. All changes are additive:

- Palette token files, generated into `[data-palette]` blocks
- New tokens: chart series, sequential and diverging scales, `success`, `warning`
- `ThemeProvider` and the no-flash script learn about palettes; the existing API does not change
- Contrast checks for every palette and mode, and a color-blind separation check for chart colors, both in CI
- Storybook palette switcher, and updated docs

The library gets no chart dependencies. Palettes are code-only for now, not mirrored to Figma.

## Data and APIs

| Case | Route |
| --- | --- |
| Open API that allows browser calls | Call it directly |
| Needs a key, or blocks browser calls | Vercel Function in `api/` (local testing needs `vercel dev`) |
| Needs history or scheduled pulls | A database (Convex), decided when it comes up |

Every dataset records source, license, as-of date and whether it is synthetic, and the dashboard shows them. This repository is public: only redistributable data goes in, health data is public aggregates only, and no keys reach the frontend or git.

The first end-to-end example is the USGS earthquake feed (open, no key) on the geospatial dashboard.

## Later, when data calls for it

TanStack Table (first table), MapLibre and deck.gl (maps), DuckDB-WASM (large files).

## Build order

1. `@noletorious/ui` on a branch: tokens, provider, checks, stories.
2. Review the diff and screenshots of every palette. Commit and tag after approval. The owner pushes.
3. Scaffold this app against a local copy of the library: router, layout, registry, chart wrappers, data layer, gallery homepage, USGS example.
4. Pin `@noletorious/ui` to `v0.2.0` once the tag is pushed. This app cannot deploy before that.
5. Check type, lint, tests, build, bundle sizes, themes, mobile and deep links. Review before commit.

## Deploy

`vercel.json` (rewrites for deep links) is the only deploy config in the scaffold. No env vars, database or server functions yet. Deploying and DNS are separate steps that need their own approval.

## Open

- Whether to add a palette section to the shared UI workflow doc, which currently says neutral colors are the same in every app.
