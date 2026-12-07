import { useEffect, useRef } from 'react'
import { select, type Selection } from 'd3'
import { useChartTheme, type ChartTheme } from './useChartTheme'
import { useElementWidth } from './useElementWidth'

export interface DrawContext {
  width: number
  height: number
  theme: ChartTheme
}

export interface D3ChartProps {
  draw: (svg: Selection<SVGSVGElement, unknown, null, undefined>, context: DrawContext) => void
  label: string
  height?: number
}

/** An SVG that is cleared and redrawn when size, theme or `draw` changes. */
export default function D3Chart({ draw, label, height = 260 }: D3ChartProps) {
  const [containerRef, width] = useElementWidth<HTMLDivElement>()
  const svgRef = useRef<SVGSVGElement>(null)
  const theme = useChartTheme()

  useEffect(() => {
    if (!svgRef.current || !theme || width === 0) return
    const svg = select(svgRef.current)
    svg.selectAll('*').remove()
    draw(svg, { width, height, theme })
  }, [draw, width, height, theme])

  return (
    <div ref={containerRef} className="w-full" style={{ height }}>
      <svg ref={svgRef} width={width} height={height} role="img" aria-label={label} />
    </div>
  )
}
