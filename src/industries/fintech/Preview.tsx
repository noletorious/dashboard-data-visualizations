import { useCallback } from 'react'
import EChart from '@/charts/EChart'
import type { ChartTheme } from '@/charts/useChartTheme'
import { ChartView } from '@/components/ChartView'
import { formatNumber } from '@/lib/format'
import { seededRandom } from '@/lib/random'

const random = seededRandom(11)
let last = 100
const days = Array.from({ length: 40 }, (_, i) => {
  const open = last
  const close = open + (random() - 0.46) * 6
  last = close
  return {
    day: `Day ${i + 1}`,
    open,
    close,
    low: Math.min(open, close) - random() * 2,
    high: Math.max(open, close) + random() * 2,
  }
})

const table = {
  columns: ['Day', 'Open', 'Close', 'Low', 'High'],
  rows: days.map((d) => [d.day, ...[d.open, d.close, d.low, d.high].map((v) => formatNumber(v, 2))]),
}

export default function Preview() {
  const option = useCallback(
    (theme: ChartTheme) => ({
      grid: { left: 40, right: 8, top: 12, bottom: 28 },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: days.map((d) => d.day) },
      yAxis: { type: 'value', scale: true },
      series: [
        {
          name: 'Price',
          type: 'candlestick',
          data: days.map((d) => [d.open, d.close, d.low, d.high]),
          // Rising candles are hollow, so direction does not rest on color alone.
          itemStyle: { color: theme.card, borderColor: theme.success, color0: theme.danger, borderColor0: theme.danger },
        },
      ],
    }),
    []
  )
  return (
    <ChartView table={table}>
      <EChart option={option} label="Sample daily price candlesticks over 40 days" />
    </ChartView>
  )
}
