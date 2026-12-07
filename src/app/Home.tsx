import { Link } from 'react-router-dom'
import { Badge } from '@/components/Badge'
import { DashboardShell } from '@/components/DashboardShell'
import { LazyMount } from '@/components/LazyMount'
import { Select } from '@/components/Select'
import { EmptyState } from '@/components/Status'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { industries } from '@/industries/registry'
import { useUrlParam } from '@/lib/useUrlParam'

const INDUSTRY_FILTER = ['all', ...industries.map((i) => i.id)]
const LIBRARY_FILTER = ['all', 'ECharts', 'D3', 'Plotly'] as const

export function Home() {
  const [industry, setIndustry] = useUrlParam('industry', INDUSTRY_FILTER, 'all')
  const [library, setLibrary] = useUrlParam('library', LIBRARY_FILTER, 'all')
  const shown = industries.filter(
    (i) => (industry === 'all' || i.id === industry) && (library === 'all' || i.library === library)
  )

  return (
    <DashboardShell
      title="Gallery"
      summary="Data dashboards by industry"
      filters={
        <>
          <Select
            label="Industry"
            value={industry}
            onChange={setIndustry}
            options={INDUSTRY_FILTER.map((id) => ({
              value: id,
              label: industries.find((i) => i.id === id)?.title ?? 'All',
            }))}
          />
          <Select
            label="Library"
            value={library}
            onChange={setLibrary}
            options={LIBRARY_FILTER.map((l) => ({ value: l, label: l === 'all' ? 'All' : l }))}
          />
        </>
      }
    >
      {shown.length === 0 && <EmptyState title="Nothing matches">Change a filter to see charts.</EmptyState>}
      <div className="grid gap-6 lg:grid-cols-2">
        {shown.map(({ id, title, summary, library, status, Preview }) => (
          <Card key={id} className="min-w-0">
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle className="text-lg">
                  <Link to={`/${id}`} className="hover:underline">
                    {title}
                  </Link>
                </CardTitle>
                <div className="flex gap-2">
                  <Badge>{library}</Badge>
                  <Badge tone={status === 'live' ? 'success' : 'warning'}>{status === 'live' ? 'Live data' : 'Sample data'}</Badge>
                </div>
              </div>
              <CardDescription>{summary}</CardDescription>
            </CardHeader>
            <CardContent>
              <LazyMount>
                <Preview />
              </LazyMount>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardShell>
  )
}
