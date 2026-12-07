import { lazy } from 'react'
import type { Industry } from '../types'

export const business: Industry = {
  id: 'business',
  title: 'General business',
  summary: 'Revenue, growth and operations',
  library: 'ECharts',
  status: 'sample',
  Preview: lazy(() => import('./Preview')),
}
