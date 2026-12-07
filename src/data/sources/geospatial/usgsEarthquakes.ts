import { z } from 'zod'
import { jsonSource } from '@/data/source'

const feedSchema = z.object({
  metadata: z.object({ generated: z.number() }),
  features: z.array(
    z.object({
      id: z.string(),
      properties: z.object({
        mag: z.number().nullable(),
        place: z.string().nullable(),
        time: z.number(),
        url: z.string(),
      }),
      geometry: z.object({
        // longitude, latitude, depth in km
        coordinates: z.tuple([z.number(), z.number(), z.number().nullable()]),
      }),
    })
  ),
})

export interface Quake {
  id: string
  magnitude: number
  place: string
  time: Date
  longitude: number
  latitude: number
  depthKm: number | null
  url: string
}

export const FEEDS = {
  day: { label: 'Past day, M2.5+', path: '2.5_day' },
  week: { label: 'Past week, M2.5+', path: '2.5_week' },
  month: { label: 'Past month, M4.5+', path: '4.5_month' },
} as const

export type FeedId = keyof typeof FEEDS

/** Events without a magnitude are dropped; newest first. */
export function toQuakes(feed: z.infer<typeof feedSchema>): Quake[] {
  return feed.features
    .flatMap(({ id, properties, geometry }) => {
      if (properties.mag === null) return []
      const [longitude, latitude, depthKm] = geometry.coordinates
      return [
        {
          id,
          magnitude: properties.mag,
          place: properties.place ?? 'Unknown location',
          time: new Date(properties.time),
          longitude,
          latitude,
          depthKm,
          url: properties.url,
        },
      ]
    })
    .sort((a, b) => b.time.getTime() - a.time.getTime())
}

export const usgsEarthquakes = jsonSource({
  id: 'usgs-earthquakes',
  info: {
    name: 'USGS Earthquake Hazards Program',
    homepage: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php',
    license: 'U.S. public domain',
    synthetic: false,
  },
  refreshMs: 5 * 60_000,
  url: (feed: FeedId) =>
    `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/${FEEDS[feed].path}.geojson`,
  schema: feedSchema,
  transform: toQuakes,
  asOf: (feed) => new Date(feed.metadata.generated),
})
