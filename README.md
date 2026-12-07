# Dashboards

Data dashboards by industry, for dashboards.noletorious.com. React, TypeScript, Vite, Tailwind CSS v4 and [`@noletorious/ui`](https://github.com/noletorious/noletorious-ui).

| Industry | Data | Chart library |
| --- | --- | --- |
| Fintech | Sample | ECharts |
| Health | Sample | Plotly |
| Geospatial | Live (USGS earthquakes) | D3, ECharts |
| General business | Sample | ECharts |
| Transit | Sample | D3 |

## Run

Needs Node 22.13 or newer.

```bash
npm install
npm run dev
```

No env vars are needed.

## Check

```bash
npm run type-check
npm run lint
npm test
npm run build
```

## Docs

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how the pieces fit
- [docs/ADDING-A-DASHBOARD.md](docs/ADDING-A-DASHBOARD.md): add an industry or a data source
- [docs/DATA-SOURCES.md](docs/DATA-SOURCES.md): every dataset and its license
- [docs/DISCLOSURES.md](docs/DISCLOSURES.md): backend, env and deploy changes
- [docs/PLAN.md](docs/PLAN.md): the original plan
