export function DashboardShell({
  title,
  summary,
  filters,
  children,
}: {
  title: string
  summary: string
  filters?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="text-muted-foreground">{summary}</p>
        </div>
        {filters && <div className="flex flex-wrap gap-3">{filters}</div>}
      </div>
      {children}
    </div>
  )
}
