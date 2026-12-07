import { useCallback } from 'react'
import { axisBottom, axisLeft, line, scaleLinear, scalePoint } from 'd3'
import D3Chart, { type D3ChartProps } from '@/charts/D3Chart'
import { ChartView } from '@/components/ChartView'
import { seededRandom } from '@/lib/random'

const STATIONS = ['North', 'Park', 'Central', 'Market', 'Harbor']
const random = seededRandom(51)

// Each trip is the minute it reaches each station, in line order.
const trips = Array.from({ length: 10 }, (_, i) => {
  const southbound = i % 2 === 0
  const order = southbound ? STATIONS : [...STATIONS].reverse()
  let minute = Math.floor(i / 2) * 12 + (southbound ? 0 : 5)
  return {
    id: `Trip ${i + 1}`,
    southbound,
    stops: order.map((station, s) => {
      if (s > 0) minute += 4 + Math.round(random() * 4)
      return { station, minute }
    }),
  }
})

const table = {
  columns: ['Trip', 'Direction', 'Departs (min)', 'Arrives (min)'],
  rows: trips.map((t) => [t.id, t.southbound ? 'Southbound' : 'Northbound', t.stops[0].minute, t.stops.at(-1)!.minute]),
}

export default function Preview() {
  const draw = useCallback<D3ChartProps['draw']>((svg, { width, height, theme }) => {
    const margin = { top: 28, right: 12, bottom: 28, left: 60 }
    const x = scaleLinear()
      .domain([0, Math.max(...trips.map((t) => t.stops.at(-1)!.minute))])
      .range([margin.left, width - margin.right])
    const y = scalePoint(STATIONS, [margin.top, height - margin.bottom])
    const path = line<{ station: string; minute: number }>()
      .x((d) => x(d.minute))
      .y((d) => y(d.station)!)

    svg
      .append('g')
      .attr('transform', `translate(0,${height - margin.bottom})`)
      .call(axisBottom(x).ticks(width / 80).tickFormat((d) => `${d}m`))
    svg.append('g').attr('transform', `translate(${margin.left},0)`).call(axisLeft(y))
    svg.selectAll('.tick text').attr('fill', theme.mutedText)
    svg.selectAll('.tick line, path.domain').attr('stroke', theme.grid)

    // Southbound solid, northbound dashed: direction does not rest on color alone.
    svg
      .append('g')
      .attr('fill', 'none')
      .attr('stroke-width', 2)
      .selectAll('path')
      .data(trips)
      .join('path')
      .attr('d', (t) => path(t.stops))
      .attr('stroke', (t) => theme.series[t.southbound ? 0 : 1])
      .attr('stroke-dasharray', (t) => (t.southbound ? null : '5 3'))
      .append('title')
      .text((t) => `${t.id}, ${t.southbound ? 'southbound' : 'northbound'}`)

    const legend = svg.append('g').attr('font-size', 12)
    ;['Southbound', 'Northbound'].forEach((name, i) => {
      const left = margin.left + i * 110
      legend.append('line').attr('x1', left).attr('x2', left + 18).attr('y1', 10).attr('y2', 10)
        .attr('stroke', theme.series[i]).attr('stroke-width', 2).attr('stroke-dasharray', i ? '5 3' : null)
      legend.append('text').attr('x', left + 24).attr('y', 14).attr('fill', theme.mutedText).text(name)
    })
  }, [])

  return (
    <ChartView table={table}>
      <D3Chart draw={draw} label="Sample time and distance chart of trips along one rail line" />
    </ChartView>
  )
}
