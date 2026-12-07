# dashboard-data-visualizations

Data dashboards by industry. Static React app, no backend. Read `docs/ARCHITECTURE.md` first.

## Rules

- This repository is public. Commit only redistributable data. Health data is public aggregates only. No keys in the frontend or in git.
- Every dataset has a `SourceInfo` (name, license, synthetic) shown on screen, and a row in `docs/DATA-SOURCES.md`.
- Made-up data is labelled "Sample data" everywhere it appears.
- Dashboards read data only through `useSource`.
- Charts go through the wrappers in `src/charts/` and take colors from the theme passed in. No hex values in dashboard code.
- Every chart is wrapped in `ChartView` with a table of the same numbers. Color is never the only way to tell things apart.
- Use series colors in order. Scatter plots and maps use at most three.
- Colors and palettes belong to `@noletorious/ui`. Change them there and bump the tag here.
- One library per chart: ECharts unless it cannot do the job, D3 for custom visuals, Plotly for statistical and scientific plots.
- Record backend, env and deploy changes in `docs/DISCLOSURES.md`.

## Checks before commit

`npm run type-check`, `npm run lint`, `npm test`, `npm run build`.
