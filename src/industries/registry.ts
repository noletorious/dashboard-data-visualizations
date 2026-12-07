import { business } from './business'
import { fintech } from './fintech'
import { geospatial } from './geospatial'
import { health } from './health'
import { transit } from './transit'
import type { Industry } from './types'

/** Navigation, homepage cards and routes all come from this list, in this order. */
export const industries: Industry[] = [fintech, health, geospatial, business, transit]
