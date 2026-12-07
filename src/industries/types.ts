import type { ComponentType, LazyExoticComponent } from 'react'

export type ChartLibrary = 'ECharts' | 'D3' | 'Plotly'

export interface Industry {
  /** Also the path: /<id> */
  id: string
  title: string
  summary: string
  library: ChartLibrary
  /** `live` has real data; `sample` shows made-up data. */
  status: 'live' | 'sample'
  /** One chart with its table, shown on the homepage. */
  Preview: LazyExoticComponent<ComponentType>
  /** Full dashboard. Leave out until there is real data; a placeholder page is shown. */
  Dashboard?: LazyExoticComponent<ComponentType>
}
