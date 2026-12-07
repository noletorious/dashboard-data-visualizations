import { Card } from '@/components/ui/card'

export function KpiCard({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <Card className="p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-3xl font-semibold">{value}</p>
      {detail && <p className="mt-1 truncate text-sm text-muted-foreground">{detail}</p>}
    </Card>
  )
}
