import { Button } from '@noletorious/ui'

export function Loading({ height = 260 }: { height?: number }) {
  return (
    <div role="status" style={{ height }} className="flex items-center justify-center text-sm text-muted-foreground">
      Loading…
    </div>
  )
}

export function ErrorState({ message, onRetry, height = 260 }: { message: string; onRetry?: () => void; height?: number }) {
  return (
    <div role="alert" style={{ minHeight: height }} className="flex flex-col items-center justify-center gap-3 text-sm">
      <p>{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  )
}

export function EmptyState({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-border p-8 text-center">
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{children}</p>
    </div>
  )
}
