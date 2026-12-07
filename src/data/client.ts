import type { z } from 'zod'

const TIMEOUT_MS = 15_000

export class DataError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options)
    this.name = 'DataError'
  }
}

/** Fetch JSON and check its shape. Every failure becomes a `DataError` with a readable message. */
export async function fetchJson<T>(url: string, schema: z.ZodType<T>, signal?: AbortSignal): Promise<T> {
  const timeout = AbortSignal.timeout(TIMEOUT_MS)
  let body: unknown
  try {
    const response = await fetch(url, { signal: signal ? AbortSignal.any([signal, timeout]) : timeout })
    if (!response.ok) throw new DataError(`Request failed with status ${response.status}`)
    body = await response.json()
  } catch (error) {
    if (error instanceof DataError || signal?.aborted) throw error
    throw new DataError(timeout.aborted ? 'The request timed out' : 'Could not load data', { cause: error })
  }
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    throw new DataError('The data source changed shape', { cause: parsed.error })
  }
  return parsed.data
}
