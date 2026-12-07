import { lazy } from 'react'
import type { Industry } from '../types'

export const fintech: Industry = {
  id: 'fintech',
  title: 'Fintech',
  summary: 'Markets, payments and risk',
  library: 'ECharts',
  status: 'sample',
  Preview: lazy(() => import('./Preview')),
}
