import type { TableData } from '@/components/ChartView'
import type { Quake } from '@/data/sources/geospatial/usgsEarthquakes'
import { formatDateTime, formatNumber } from '@/lib/format'

export const quakeTable = (quakes: Quake[]): TableData => ({
  columns: ['Magnitude', 'Place', 'Time', 'Depth (km)'],
  rows: quakes.map((q) => [
    formatNumber(q.magnitude, 1),
    <a key={q.id} className="text-primary underline" href={q.url} target="_blank" rel="noopener noreferrer">
      {q.place}
    </a>,
    formatDateTime(q.time),
    q.depthKm === null ? '–' : formatNumber(q.depthKm, 1),
  ]),
})
