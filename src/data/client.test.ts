import { afterEach, describe, expect, it, vi } from 'vitest'
import { z } from 'zod'
import { fetchJson } from './client'

const schema = z.object({ value: z.number() })
const respond = (body: unknown, status = 200) =>
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(body), { status })))

afterEach(() => vi.unstubAllGlobals())

describe('fetchJson', () => {
  it('returns data that matches the schema', async () => {
    respond({ value: 1 })
    await expect(fetchJson('/x', schema)).resolves.toEqual({ value: 1 })
  })

  it('reports a failed status', async () => {
    respond({}, 500)
    await expect(fetchJson('/x', schema)).rejects.toThrow('status 500')
  })

  it('reports a changed shape', async () => {
    respond({ value: 'one' })
    await expect(fetchJson('/x', schema)).rejects.toThrow('changed shape')
  })
})
