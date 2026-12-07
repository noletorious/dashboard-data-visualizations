import { useEffect, useRef } from 'react'
import { BarChart, CandlestickChart, GaugeChart, HeatmapChart, LineChart, ScatterChart } from 'echarts/charts'
import {
  AriaComponent,
  DataZoomComponent,
  GridComponent,
  LegendComponent,
  TooltipComponent,
  VisualMapComponent,
} from 'echarts/components'
import * as echarts from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import type { EChartsCoreOption } from 'echarts/core'
import { useChartTheme, type ChartTheme } from './useChartTheme'

echarts.use([
  AriaComponent,
  BarChart,
  CandlestickChart,
  CanvasRenderer,
  DataZoomComponent,
  GaugeChart,
  GridComponent,
  HeatmapChart,
  LegendComponent,
  LineChart,
  ScatterChart,
  TooltipComponent,
  VisualMapComponent,
])

export interface EChartProps {
  /** Build the option from the current theme colors. */
  option: (theme: ChartTheme) => EChartsCoreOption
  label: string
  height?: number
}

/** Shared text, axis and tooltip styling. Chart options override these. */
function baseTheme(theme: ChartTheme) {
  const axis = {
    axisLine: { lineStyle: { color: theme.grid } },
    axisLabel: { color: theme.mutedText },
    splitLine: { lineStyle: { color: theme.grid } },
  }
  return {
    color: theme.series,
    backgroundColor: 'transparent',
    textStyle: { color: theme.text, fontFamily: 'system-ui, sans-serif' },
    categoryAxis: axis,
    valueAxis: axis,
    timeAxis: axis,
    legend: { textStyle: { color: theme.mutedText } },
    tooltip: {
      backgroundColor: theme.popover,
      borderColor: theme.grid,
      textStyle: { color: theme.text },
    },
  }
}

export default function EChart({ option, label, height = 260 }: EChartProps) {
  const ref = useRef<HTMLDivElement>(null)
  const theme = useChartTheme()

  // A new instance per theme change: ECharts fixes its theme at init.
  useEffect(() => {
    if (!ref.current || !theme) return
    const chart = echarts.init(ref.current, baseTheme(theme))
    chart.setOption({ aria: { enabled: true, label: { description: label } }, ...option(theme) })
    const observer = new ResizeObserver(() => chart.resize())
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      chart.dispose()
    }
  }, [theme, option, label])

  return <div ref={ref} style={{ height }} className="w-full" />
}
