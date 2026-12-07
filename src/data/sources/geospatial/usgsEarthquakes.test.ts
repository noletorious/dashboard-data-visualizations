import { describe, expect, it } from 'vitest'
import { toQuakes } from './usgsEarthquakes'

const feature = (id: string, mag: number | null, time: number) => ({
  id,
  properties: { mag, place: null, time, url: 'https://example.test' },
  geometry: { coordinates: [-104.4, 31.6, 8.1] as [number, number, number] },
})

describe('toQuakes', () => {
  it('drops events without a magnitude and sorts newest first', () => {
    const quakes = toQuakes({
      metadata: { generated: 0 },
      features: [feature('old', 3, 1000), feature('none', null, 3000), feature('new', 5, 2000)],
    })
    expect(quakes.map((q) => q.id)).toEqual(['new', 'old'])
    expect(quakes[0]).toMatchObject({ longitude: -104.4, latitude: 31.6, place: 'Unknown location' })
  })
})
