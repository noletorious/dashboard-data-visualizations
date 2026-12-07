import { ChartCard } from '@/components/ChartCard'
import { DashboardShell } from '@/components/DashboardShell'
import { LazyMount } from '@/components/LazyMount'
import { SourceNote } from '@/components/SourceNote'
import { EmptyState } from '@/components/Status'
import { sampleInfo } from '@/data/sources/sample'
import type { Industry } from '@/industries/types'

/** Page for an industry that has no real data yet. */
export function SampleDashboard({ industry: { title, summary, Preview } }: { industry: Industry }) {
  return (
    <DashboardShell title={title} summary={summary}>
      <EmptyState title="No real data yet">The chart below shows made-up numbers to hold the layout.</EmptyState>
      <ChartCard title="Sample chart">
        <LazyMount>
          <Preview />
        </LazyMount>
      </ChartCard>
      <SourceNote info={sampleInfo} />
    </DashboardShell>
  )
}
