import { ChartView } from '@/components/ChartView'
import { ErrorState, Loading } from '@/components/Status'
import { usgsEarthquakes } from '@/data/sources/geospatial/usgsEarthquakes'
import { useSource } from '@/data/useSource'
import QuakeMap from './QuakeMap'
import { quakeTable } from './quakeTable'

export default function Preview() {
  const { data, error, refetch } = useSource(usgsEarthquakes, 'day')
  if (!data) return error ? <ErrorState message={error.message} onRetry={() => void refetch()} /> : <Loading />
  return (
    <ChartView table={quakeTable(data.data)}>
      <QuakeMap quakes={data.data} />
    </ChartView>
  )
}
