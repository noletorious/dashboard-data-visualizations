import { useEffect, useRef } from 'react'
// Cartesian bundle: scatter, bar, box, violin, heatmap. For 3D, add plotly.js-gl3d-dist-min.
import Plotly from 'plotly.js-cartesian-dist-min'
import type { Data, Layout } from 'plotly.js'
import { useChartTheme, type ChartTheme } from './useChartTheme'
import { useElementWidth } from './useElementWidth'

export interface PlotlyChartProps {
  figure: (theme: ChartTheme) => { data: Data[]; layout?: Partial<Layout> }
  label: string
  height?: number
}

export default function PlotlyChart({ figure, label, height = 260 }: PlotlyChartProps) {
  const [containerRef, width] = useElementWidth<HTMLDivElement>()
  const plotRef = useRef<HTMLDivElement>(null)
  const theme = useChartTheme()

  useEffect(() => {
    if (!plotRef.current || !theme || width === 0) return
    const { data, layout } = figure(theme)
    const axis = { gridcolor: theme.grid, linecolor: theme.grid, zerolinecolor: theme.grid }
    void Plotly.react(
      plotRef.current,
      data,
      {
        width,
        height,
        margin: { l: 40, r: 8, t: 8, b: 32 },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
        font: { color: theme.mutedText, family: 'system-ui, sans-serif' },
        colorway: theme.series,
        hoverlabel: { bgcolor: theme.popover, bordercolor: theme.grid, font: { color: theme.text } },
        ...layout,
        xaxis: { ...axis, ...layout?.xaxis },
        yaxis: { ...axis, ...layout?.yaxis },
      },
      { displayModeBar: false }
    )
  }, [figure, width, height, theme])

  useEffect(() => {
    const node = plotRef.current
    return () => {
      if (node) Plotly.purge(node)
    }
  }, [])

  return (
    <div ref={containerRef} className="w-full" style={{ height }}>
      <div ref={plotRef} role="img" aria-label={label} />
    </div>
  )
}
