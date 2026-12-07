import { describe, expect, it } from 'vitest'
import { magnitudeBins } from './magnitudeBins'

describe('magnitudeBins', () => {
  it('counts per whole magnitude and keeps empty steps', () => {
    expect(magnitudeBins([{ magnitude: 2.5 }, { magnitude: 2.9 }, { magnitude: 4 }])).toEqual([
      { label: '2–2.9', count: 2 },
      { label: '3–3.9', count: 0 },
      { label: '4–4.9', count: 1 },
    ])
  })

  it('returns nothing for no events', () => {
    expect(magnitudeBins([])).toEqual([])
  })
})
