import { useEffect, useState } from 'react'
import { useTheme } from '@noletorious/ui'

export interface ChartTheme {
  text: string
  mutedText: string
  grid: string
  card: string
  popover: string
  primary: string
  success: string
  danger: string
  series: string[]
  sequential: string[]
  diverging: string[]
}

/** Read the current color tokens as hex, which every chart library understands. */
function readTheme(): ChartTheme {
  const styles = getComputedStyle(document.documentElement)
  const context = document.createElement('canvas').getContext('2d')!
  const color = (name: string) => {
    // The canvas normalises any opaque CSS color to #rrggbb.
    context.fillStyle = styles.getPropertyValue(`--color-${name}`).trim()
    return String(context.fillStyle)
  }
  const scale = (name: string, count: number) =>
    Array.from({ length: count }, (_, i) => color(`${name}-${i + 1}`))

  return {
    text: color('foreground'),
    mutedText: color('muted-foreground'),
    grid: color('border'),
    card: color('card'),
    popover: color('popover'),
    primary: color('primary'),
    success: color('success'),
    danger: color('destructive'),
    series: scale('chart', 8),
    sequential: scale('seq', 7),
    diverging: scale('div', 7),
  }
}

/** Chart colors for the current mode and palette. Null until first read. */
export function useChartTheme(): ChartTheme | null {
  const { palette, resolvedTheme } = useTheme()
  const [theme, setTheme] = useState<ChartTheme | null>(null)
  useEffect(() => setTheme(readTheme()), [palette, resolvedTheme])
  return theme
}
