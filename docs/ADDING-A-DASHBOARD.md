# Adding a dashboard

## A new industry

1. Create `src/industries/<id>/index.ts` exporting an `Industry` (see `types.ts`). `<id>` is also the path.
2. Add `Preview.tsx`: one chart inside `ChartView`, default export.
3. Add it to `src/industries/registry.ts`.

Navigation, the homepage card and the route follow from the registry. Without a `Dashboard`, the page shows the preview and a "No real data yet" note.

## Real data for an industry

1. Check the license allows redistribution and add a row to [DATA-SOURCES.md](DATA-SOURCES.md).
2. Add `src/data/sources/<id>/<source>.ts`:

```ts
export const mySource = jsonSource({
  id: 'my-source',
  info: { name: 'Publisher', homepage: 'https://…', license: '…', synthetic: false },
  url: () => 'https://…',
  schema: z.object({ updated: z.string(), rows: z.array(z.object({ value: z.number() })) }),
  transform: (raw) => raw.rows,
  asOf: (raw) => new Date(raw.updated),
})
```

3. Read it with `const { data, error, refetch } = useSource(mySource)`.
4. Add `Dashboard.tsx` using `DashboardShell`, `KpiCard`, `ChartCard`, `ChartView` and `SourceNote`. Geospatial is the worked example.
5. Set `status: 'live'`, update `Preview.tsx` to use the source, and add a test for the transform.

Keep filters in the address with `useUrlParam` so views can be shared.

## Where the data comes from

| Case | Do this |
| --- | --- |
| Open API that allows browser calls | Point `url` at it |
| Needs a key, or blocks browser calls | Add a function: [api/README.md](../api/README.md) |
| Fixed or slow-changing dataset | Commit a snapshot: [public/data/README.md](../public/data/README.md) |
| Needs history or scheduled pulls | Decide on a database first |

## Charts

Wrap option, figure and draw functions in `useCallback` (or define them from stable data), or the chart redraws on every render. ECharts registers only the chart types listed in `src/charts/EChart.tsx`; add new ones there.
