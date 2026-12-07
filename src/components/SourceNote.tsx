import type { SourceInfo } from '@/data/source'
import { formatDateTime } from '@/lib/format'
import { Badge } from './Badge'

export function SourceNote({ info, asOf }: { info: SourceInfo; asOf?: Date }) {
  return (
    <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
      {info.synthetic && <Badge tone="warning">Sample data</Badge>}
      <span>
        Source:{' '}
        {info.homepage ? (
          <a className="text-primary underline" href={info.homepage} target="_blank" rel="noopener noreferrer">
            {info.name}
          </a>
        ) : (
          info.name
        )}
      </span>
      <span>· License: {info.license}</span>
      {asOf && <span>· As of {formatDateTime(asOf)}</span>}
    </p>
  )
}
