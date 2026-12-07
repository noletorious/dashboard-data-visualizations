import { lazy } from 'react'
import type { Industry } from '../types'

export const health: Industry = {
  id: 'health',
  title: 'Health',
  summary: 'Public health and care operations',
  library: 'Plotly',
  status: 'sample',
  Preview: lazy(() => import('./Preview')),
}
