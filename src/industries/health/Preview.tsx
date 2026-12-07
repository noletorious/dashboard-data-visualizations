import { useCallback } from 'react'
import PlotlyChart from '@/charts/PlotlyChart'
import type { ChartTheme } from '@/charts/useChartTheme'
import { ChartView } from '@/components/ChartView'
import { formatNumber } from '@/lib/format'
import { seededRandom } from '@/lib/random'

const random = seededRandom(23)
const groups = [
  { name: 'Clinic A', center: 24 },
  { name: 'Clinic B', center: 35 },
  { name: 'Clinic C', center: 18 },
].map((group) => ({
  ...group,
  waits: Array.from({ length: 80 }, () => Math.max(2, group.center + (random() + random() + random() - 1.5) * 18)),
}))

const median = (values: number[]) => {
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

const table = {
  columns: ['Clinic', 'Visits', 'Median wait (min)', 'Longest (min)'],
  rows: groups.map((g) => [g.name, g.waits.length, formatNumber(median(g.waits), 1), formatNumber(Math.max(...g.waits), 1)]),
}

export default function Preview() {
  const figure = useCallback(
    (theme: ChartTheme) => ({
      data: groups.map((group, i) => ({
        type: 'box' as const,
        name: group.name,
        y: group.waits,
        marker: { color: theme.series[i] },
        line: { color: theme.series[i], width: 2 },
      })),
      layout: { showlegend: false, yaxis: { title: { text: 'Wait (minutes)' } }, margin: { l: 48, r: 8, t: 8, b: 32 } },
    }),
    []
  )
  return (
    <ChartView table={table}>
      <PlotlyChart figure={figure} label="Sample wait time spread for three clinics" />
    </ChartView>
  )
}
