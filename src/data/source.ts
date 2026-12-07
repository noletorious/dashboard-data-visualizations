import type { z } from 'zod'
import { fetchJson } from './client'

/** Shown on every dashboard that uses the data. */
export interface SourceInfo {
  name: string
  /** Page that documents the data, for attribution. */
  homepage?: string
  license: string
  /** True for made-up sample data. */
  synthetic: boolean
}

export interface Loaded<TData> {
  data: TData
  asOf: Date
}

/**
 * Anything a dashboard can read: a live API, a JSON snapshot, later a database.
 * Dashboards only see this interface, so a source can change without touching them.
 */
export interface DataSource<TData, TParams = void> {
  id: string
  info: SourceInfo
  refreshMs?: number
  load: (params: TParams, signal?: AbortSignal) => Promise<Loaded<TData>>
}

/** A source that is one JSON request: a public API, a function in api/, or a file in public/data/. */
export function jsonSource<TRaw, TData, TParams = void>(options: {
  id: string
  info: SourceInfo
  refreshMs?: number
  url: (params: TParams) => string
  schema: z.ZodType<TRaw>
  transform: (raw: TRaw) => TData
  asOf: (raw: TRaw) => Date
}): DataSource<TData, TParams> {
  const { url, schema, transform, asOf, ...source } = options
  return {
    ...source,
    load: async (params, signal) => {
      const raw = await fetchJson(url(params), schema, signal)
      return { data: transform(raw), asOf: asOf(raw) }
    },
  }
}
