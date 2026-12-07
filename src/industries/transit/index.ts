import { lazy } from 'react'
import type { Industry } from '../types'

export const transit: Industry = {
  id: 'transit',
  title: 'Transit',
  summary: 'Service, ridership and reliability',
  library: 'D3',
  status: 'sample',
  Preview: lazy(() => import('./Preview')),
}
