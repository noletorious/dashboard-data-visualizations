import { useCallback } from 'react'
import { geoGraticule10, geoNaturalEarth1, geoPath, max, scaleSqrt } from 'd3'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
// Natural Earth land outline (public domain), bundled so no map service is called.
import landTopology from 'world-atlas/land-110m.json'
import D3Chart, { type D3ChartProps } from '@/charts/D3Chart'
import type { Quake } from '@/data/sources/geospatial/usgsEarthquakes'
import { formatDateTime, formatNumber } from '@/lib/format'

const topology = landTopology as unknown as Topology<{ land: GeometryCollection }>
const land = feature(topology, topology.objects.land)

export default function QuakeMap({ quakes, height = 260 }: { quakes: Quake[]; height?: number }) {
  const draw = useCallback<D3ChartProps['draw']>(
    (svg, { width, height, theme }) => {
      const projection = geoNaturalEarth1().fitSize([width, height], { type: 'Sphere' })
      const path = geoPath(projection)
      const radius = scaleSqrt([0, max(quakes, (q) => q.magnitude) ?? 8], [0, Math.max(5, width / 90)])

      svg.append('path').attr('d', path({ type: 'Sphere' })).attr('fill', 'none').attr('stroke', theme.grid)
      svg.append('path').attr('d', path(geoGraticule10())).attr('fill', 'none').attr('stroke', theme.grid).attr('stroke-opacity', 0.5)
      svg.append('path').attr('d', path(land)).attr('fill', theme.grid)
      svg
        .append('g')
        .selectAll('circle')
        // Largest first, so small events stay on top and can be hovered.
        .data([...quakes].sort((a, b) => b.magnitude - a.magnitude))
        .join('circle')
        .attr('transform', (q) => `translate(${projection([q.longitude, q.latitude])})`)
        .attr('r', (q) => radius(q.magnitude))
        .attr('fill', theme.series[0])
        .attr('fill-opacity', 0.55)
        .attr('stroke', theme.card)
        .append('title')
        .text((q) => `M ${formatNumber(q.magnitude, 1)} · ${q.place} · ${formatDateTime(q.time)}`)
    },
    [quakes]
  )
  return <D3Chart draw={draw} height={height} label={`World map of ${quakes.length} earthquakes, sized by magnitude`} />
}
