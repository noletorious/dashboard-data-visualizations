/** Whole-magnitude buckets from the smallest to the largest value present, including empty ones. */
export function magnitudeBins(events: Array<{ magnitude: number }>) {
  if (events.length === 0) return []
  const steps = events.map((e) => Math.floor(e.magnitude))
  const low = Math.min(...steps)
  return Array.from({ length: Math.max(...steps) - low + 1 }, (_, i) => ({
    label: `${low + i}–${low + i}.9`,
    count: steps.filter((s) => s === low + i).length,
  }))
}
