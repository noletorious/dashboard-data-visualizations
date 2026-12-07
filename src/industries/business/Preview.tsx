import { useCallback } from 'react'
import EChart from '@/charts/EChart'
import type { ChartTheme } from '@/charts/useChartTheme'
import { ChartView } from '@/components/ChartView'
import { formatCurrency } from '@/lib/format'
import { seededRandom } from '@/lib/random'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const random = seededRandom(37)
const channels = ['Direct', 'Partner', 'Online'].map((name, c) => ({
  name,
  values: MONTHS.map((_, m) => Math.round((60 - c * 12 + m * 3 + random() * 20) * 1000)),
}))

const table = {
  columns: ['Month', ...channels.map((c) => c.name)],
  rows: MONTHS.map((month, m) => [month, ...channels.map((c) => formatCurrency(c.values[m]))]),
}

export default function Preview() {
  const option = useCallback(
    (theme: ChartTheme) => ({
      grid: { left: 52, right: 8, top: 32, bottom: 28 },
      legend: { top: 0 },
      tooltip: { trigger: 'axis', valueFormatter: (v: number) => formatCurrency(v) },
      xAxis: { type: 'category', data: MONTHS },
      yAxis: { type: 'value', axisLabel: { formatter: (v: number) => formatCurrency(v) } },
      series: channels.map((c) => ({
        name: c.name,
        type: 'bar',
        stack: 'revenue',
        data: c.values,
        itemStyle: { borderColor: theme.card, borderWidth: 1 },
      })),
    }),
    []
  )
  return (
    <ChartView table={table}>
      <EChart option={option} label="Sample monthly revenue by channel" />
    </ChartView>
  )
}
