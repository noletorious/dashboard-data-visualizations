import { useCallback, useMemo } from 'react'
import EChart from '@/charts/EChart'
import { ChartCard } from '@/components/ChartCard'
import { ChartView } from '@/components/ChartView'
import { DashboardShell } from '@/components/DashboardShell'
import { KpiCard } from '@/components/KpiCard'
import { Select } from '@/components/Select'
import { SourceNote } from '@/components/SourceNote'
import { EmptyState, ErrorState, Loading } from '@/components/Status'
import { FEEDS, usgsEarthquakes, type FeedId, type Quake } from '@/data/sources/geospatial/usgsEarthquakes'
import { useSource } from '@/data/useSource'
import { formatDateTime, formatNumber } from '@/lib/format'
import { useUrlParam } from '@/lib/useUrlParam'
import { magnitudeBins } from './magnitudeBins'
import QuakeMap from './QuakeMap'
import { quakeTable } from './quakeTable'

const FEED_IDS = Object.keys(FEEDS) as FeedId[]
const MINIMUMS = ['0', '4', '5', '6'] as const

function Content({ quakes }: { quakes: Quake[] }) {
  const bins = useMemo(() => magnitudeBins(quakes), [quakes])
  const option = useCallback(
    () => ({
      grid: { left: 40, right: 8, top: 12, bottom: 28 },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: bins.map((b) => b.label) },
      yAxis: { type: 'value', minInterval: 1 },
      series: [{ name: 'Events', type: 'bar', data: bins.map((b) => b.count) }],
    }),
    [bins]
  )

  if (quakes.length === 0) {
    return <EmptyState title="No events match">Try a longer window or a lower minimum magnitude.</EmptyState>
  }
  const largest = quakes.reduce((a, b) => (b.magnitude > a.magnitude ? b : a))

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard label="Events" value={formatNumber(quakes.length)} />
        <KpiCard label="Largest" value={`M ${formatNumber(largest.magnitude, 1)}`} detail={largest.place} />
        <KpiCard label="Latest" value={`M ${formatNumber(quakes[0].magnitude, 1)}`} detail={formatDateTime(quakes[0].time)} />
      </div>
      <ChartCard title="Locations" description="Circle size shows magnitude">
        <ChartView table={quakeTable(quakes)}>
          <QuakeMap quakes={quakes} height={380} />
        </ChartView>
      </ChartCard>
      <ChartCard title="Magnitude spread" description="Events per magnitude step">
        <ChartView table={{ columns: ['Magnitude', 'Events'], rows: bins.map((b) => [b.label, b.count]) }}>
          <EChart option={option} label="Count of earthquakes per magnitude step" />
        </ChartView>
      </ChartCard>
    </>
  )
}

export default function Dashboard() {
  const [feed, setFeed] = useUrlParam('window', FEED_IDS, 'day')
  const [minimum, setMinimum] = useUrlParam('min', MINIMUMS, '0')
  const { data, error, refetch } = useSource(usgsEarthquakes, feed)
  const quakes = useMemo(() => data?.data.filter((q) => q.magnitude >= Number(minimum)), [data, minimum])

  return (
    <DashboardShell
      title="Geospatial"
      summary="Recent earthquakes worldwide, refreshed every 5 minutes"
      filters={
        <>
          <Select label="Window" value={feed} onChange={setFeed} options={FEED_IDS.map((id) => ({ value: id, label: FEEDS[id].label }))} />
          <Select
            label="Minimum"
            value={minimum}
            onChange={setMinimum}
            options={MINIMUMS.map((m) => ({ value: m, label: m === '0' ? 'Any' : `M ${m}+` }))}
          />
        </>
      }
    >
      {quakes ? (
        <>
          <Content quakes={quakes} />
          <SourceNote info={usgsEarthquakes.info} asOf={data!.asOf} />
        </>
      ) : error ? (
        <ErrorState message={error.message} onRetry={() => void refetch()} />
      ) : (
        <Loading />
      )}
    </DashboardShell>
  )
}
