import { PALETTES, useTheme } from '@noletorious/ui'
import { Select } from '@/components/Select'

const MODES = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
] as const

export function ThemeControls() {
  const { theme, setTheme, palette, setPalette } = useTheme()
  return (
    <div className="flex gap-2">
      <Select
        hideLabel
        label="Color palette"
        value={palette}
        onChange={setPalette}
        options={PALETTES.map(({ id, label }) => ({ value: id, label }))}
      />
      <Select hideLabel label="Light or dark" value={theme} onChange={setTheme} options={MODES} />
    </div>
  )
}
