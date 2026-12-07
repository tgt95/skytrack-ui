/**
 * Color data helpers for the Color Picker.
 *
 * Colors handled here are *data* colors (user- or record-owned values), not
 * theme tokens. Components should use semantic tokens for UI states and keep
 * these values on inline styles or CSS variables.
 */

export type RgbaColor = {
  r: number
  g: number
  b: number
  a: number
}

export type HsvColor = {
  /** Hue in degrees, 0–360. */
  h: number
  /** Saturation, 0–100. */
  s: number
  /** Value/brightness, 0–100. */
  v: number
}

export type ColorPreset = {
  label: string
  value: string
}

/** Fixed, labeled palette for quick selection. Values are data colors, not theme tokens. */
export const COLOR_PRESETS: ColorPreset[] = [
  { label: 'Slate', value: '#475569' },
  { label: 'Blue', value: '#2563EB' },
  { label: 'Cyan', value: '#0891B2' },
  { label: 'Teal', value: '#0D9488' },
  { label: 'Green', value: '#16A34A' },
  { label: 'Amber', value: '#D97706' },
  { label: 'Orange', value: '#EA580C' },
  { label: 'Red', value: '#DC2626' },
  { label: 'Pink', value: '#DB2777' },
  { label: 'Violet', value: '#7C3AED' },
  { label: 'Indigo', value: '#4F46E5' },
  { label: 'Neutral', value: '#71717A' }
]

const HEX_PATTERN = /^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const toHexPair = (value: number) =>
  Math.round(clamp(value, 0, 255))
    .toString(16)
    .padStart(2, '0')

/** Parses `#rgb`, `#rgba`, `#rrggbb` or `#rrggbbaa` (the `#` is optional). */
export function parseHexColor(input: string): RgbaColor | null {
  const match = input.trim().match(HEX_PATTERN)
  if (!match) return null

  let hex = match[1]
  if (hex.length === 3 || hex.length === 4) {
    hex = [...hex].map((character) => character + character).join('')
  }

  return {
    r: Number.parseInt(hex.slice(0, 2), 16),
    g: Number.parseInt(hex.slice(2, 4), 16),
    b: Number.parseInt(hex.slice(4, 6), 16),
    a: hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1
  }
}

/** Formats an RGBA value as uppercase hex. Alpha is emitted only when requested. */
export function formatHexColor(color: RgbaColor, { alpha = false }: { alpha?: boolean } = {}): string {
  const base = `#${toHexPair(color.r)}${toHexPair(color.g)}${toHexPair(color.b)}`
  return (alpha ? `${base}${toHexPair(color.a * 255)}` : base).toUpperCase()
}

/** Normalizes any accepted hex form to the package's canonical value, or `null` when invalid. */
export function normalizeHexColor(input: string, alpha = false): string | null {
  const parsed = parseHexColor(input)
  return parsed ? formatHexColor(parsed, { alpha }) : null
}

/** Converts RGB(A) to HSV. Hue is 0 for achromatic colors. */
export function rgbToHsv(color: RgbaColor): HsvColor {
  const r = color.r / 255
  const g = color.g / 255
  const b = color.b / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min

  let h = 0
  if (delta !== 0) {
    if (max === r) h = ((g - b) / delta) % 6
    else if (max === g) h = (b - r) / delta + 2
    else h = (r - g) / delta + 4
    h *= 60
    if (h < 0) h += 360
  }

  return {
    h,
    s: max === 0 ? 0 : (delta / max) * 100,
    v: max * 100
  }
}

/** Converts HSV to RGB(A). Saturation and value are 0–100, hue is degrees. */
export function hsvToRgba(color: HsvColor, alpha = 1): RgbaColor {
  const h = ((color.h % 360) + 360) % 360
  const s = clamp(color.s, 0, 100) / 100
  const v = clamp(color.v, 0, 100) / 100
  const c = v * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = v - c

  const [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x]

  return {
    r: (r + m) * 255,
    g: (g + m) * 255,
    b: (b + m) * 255,
    a: clamp(alpha, 0, 1)
  }
}

/** Returns a readable text color for a swatch, so labels never rely on color alone. */
export function readableTextColor(color: RgbaColor): '#FFFFFF' | '#0A0A0A' {
  const channel = (value: number) => {
    const normalized = value / 255
    return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4
  }
  const luminance = 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b)
  return luminance > 0.45 ? '#0A0A0A' : '#FFFFFF'
}

/** Stable comparison key that ignores alpha, for matching a value against preset swatches. */
export function colorKey(input: string): string | null {
  return normalizeHexColor(input, false)
}
