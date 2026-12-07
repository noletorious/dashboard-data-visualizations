# Architecture

One static app. One path per industry. The homepage is a gallery of one chart per industry.

## Folders

| Path | Holds |
| --- | --- |
| `src/app/` | Router, layout, homepage, theme controls, error pages |
| `src/industries/` | One folder per industry, and `registry.ts` |
| `src/components/` | Shared pieces: shell, cards, table toggle, source note, states |
| `src/charts/` | `EChart`, `D3Chart`, `PlotlyChart`, and `useChartTheme` |
| `src/data/` | Fetch client, source interface, `useSource`, one file per source |
| `src/lib/` | Formatters, URL filters, seeded random numbers |
| `api/` | Server functions. Empty until a source needs one |
| `public/data/` | JSON snapshots |
| `scripts/data/` | Scripts that produce snapshots |

## Data

```
source file ──► DataSource.load() ──► useSource() ──► dashboard
```

`jsonSource` covers a public API, a function in `api/`, or a snapshot file: it fetches, validates with Zod, and transforms. A database later means writing a different `load`; dashboards do not change. TanStack Query handles caching, retries and refresh.

## Themes

Mode (light, dark, system) and palette come from `@noletorious/ui`. The inline script in `<head>` is generated in `vite.config.ts` and applies both before first paint. A link with `?palette=ocean` saves that palette, replacing the visitor's earlier choice.

`useChartTheme` reads the color tokens and gives every chart wrapper the same values, so charts recolor when the theme changes.

## Loading

Industry code loads on demand, and homepage charts load as they scroll into view. Plotly is by far the largest chunk (about 1.3 MB, 450 kB gzipped) and is only fetched where a Plotly chart is shown. ECharts is about 640 kB (215 kB gzipped). Vite warns about both sizes at build time.

The Plotly bundle is the cartesian one (scatter, bar, box, violin, heatmap). 3D needs `plotly.js-gl3d-dist-min` added.

## Deploy

Vercel. `vercel.json` rewrites page paths to `index.html` so deep links load, leaving `api/`, `data/` and `assets/` alone.
