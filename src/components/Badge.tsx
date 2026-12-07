import { cn } from '@/lib/utils'

export function Badge({ children, tone = 'muted' }: { children: React.ReactNode; tone?: 'muted' | 'success' | 'warning' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        tone === 'muted' && 'bg-muted text-muted-foreground',
        tone === 'success' && 'bg-success text-success-foreground',
        tone === 'warning' && 'bg-warning text-warning-foreground'
      )}
    >
      {children}
    </span>
  )
}
