import { lazy } from 'react'
import type { Industry } from '../types'

export const geospatial: Industry = {
  id: 'geospatial',
  title: 'Geospatial',
  summary: 'Earthquakes and other located events',
  library: 'D3',
  status: 'live',
  Preview: lazy(() => import('./Preview')),
  Dashboard: lazy(() => import('./Dashboard')),
}
