import { formatHexColor, parseHexColor } from '@/lib/color/color'

const clampByte = (value: number) => Math.min(255, Math.max(0, Math.round(value)))

function linearToSrgb(channel: number): number {
  const clamped = Math.min(1, Math.max(0, channel))
  return clamped <= 0.0031308 ? clamped * 12.92 : 1.055 * clamped ** (1 / 2.4) - 0.055
}

/** Converts an OKLCH color (`L` in 0..1, `C` chroma, `H` degrees) to uppercase `#RRGGBB`. */
export function oklchToHex(l: number, c: number, h: number): string {
  const rad = (h * Math.PI) / 180
  const a = c * Math.cos(rad)
  const b = c * Math.sin(rad)

  const l_ = l + 0.3963377774 * a + 0.2158037573 * b
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b
  const s_ = l - 0.0894841775 * a - 1.291485548 * b

  const l3 = l_ ** 3
  const m3 = m_ ** 3
  const s3 = s_ ** 3

  const r = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3
  const g = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3
  const bl = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3

  return formatHexColor({
    r: clampByte(linearToSrgb(r) * 255),
    g: clampByte(linearToSrgb(g) * 255),
    b: clampByte(linearToSrgb(bl) * 255),
    a: 1
  })
}

/** Computes WCAG 2.1 relative luminance (0..1) from a hex color string. */
export function relativeLuminance(hex: string): number | null {
  const parsed = parseHexColor(hex)
  if (!parsed) return null

  const channel = (value: number) => {
    const srgb = value / 255
    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
  }

  return 0.2126 * channel(parsed.r) + 0.7152 * channel(parsed.g) + 0.0722 * channel(parsed.b)
}

/** Computes WCAG 2.1 contrast ratio (`1` to `21`) between two hex colors. */
export function contrastRatio(hexA: string, hexB: string): number | null {
  const lumA = relativeLuminance(hexA)
  const lumB = relativeLuminance(hexB)
  if (lumA === null || lumB === null) return null

  const lighter = Math.max(lumA, lumB)
  const darker = Math.min(lumA, lumB)
  return (lighter + 0.05) / (darker + 0.05)
}

export type WcagEvaluation = {
  ratio: number
  aaNormal: boolean
  aaaNormal: boolean
  aaLarge: boolean
  uiComponent: boolean
}

export function evaluateWcag(bgHex: string, fgHex: string): WcagEvaluation | null {
  const ratio = contrastRatio(bgHex, fgHex)
  if (ratio === null) return null

  return {
    ratio,
    aaNormal: ratio >= 4.5,
    aaaNormal: ratio >= 7.0,
    aaLarge: ratio >= 3.0,
    uiComponent: ratio >= 3.0
  }
}

export type NeutralStep = {
  step: string
  hex: string
}

export const NEUTRAL_STEPS: NeutralStep[] = [
  { step: '950', hex: oklchToHex(0.145, 0, 0) },
  { step: '900', hex: oklchToHex(0.205, 0, 0) },
  { step: '800', hex: oklchToHex(0.269, 0, 0) },
  { step: '700', hex: oklchToHex(0.371, 0, 0) },
  { step: '600', hex: oklchToHex(0.439, 0, 0) },
  { step: '500', hex: oklchToHex(0.556, 0, 0) },
  { step: '400', hex: oklchToHex(0.708, 0, 0) },
  { step: '300', hex: oklchToHex(0.87, 0, 0) },
  { step: '200', hex: oklchToHex(0.922, 0, 0) },
  { step: '100', hex: oklchToHex(0.97, 0, 0) },
  { step: '50', hex: oklchToHex(0.985, 0, 0) },
  { step: 'White', hex: '#FFFFFF' }
]

export type TokenSwatch = {
  token: string
  role: 'surface' | 'text' | 'accent' | 'status' | 'border'
  light: string
  dark: string
}

export const SKYTRACK_TOKEN_SWATCHES: TokenSwatch[] = [
  { token: '--canvas', role: 'surface', light: oklchToHex(0.97, 0, 0), dark: oklchToHex(0.254, 0, 0) },
  { token: '--background', role: 'surface', light: '#FFFFFF', dark: oklchToHex(0.205, 0, 0) },
  { token: '--card', role: 'surface', light: '#FFFFFF', dark: oklchToHex(0.269, 0, 0) },
  { token: '--card-nested', role: 'surface', light: oklchToHex(0.973, 0, 0), dark: oklchToHex(0.305, 0, 0) },
  { token: '--muted', role: 'surface', light: oklchToHex(0.922, 0, 0), dark: oklchToHex(0.371, 0, 0) },
  { token: '--foreground', role: 'text', light: oklchToHex(0.145, 0, 0), dark: oklchToHex(0.985, 0, 0) },
  { token: '--muted-foreground', role: 'text', light: oklchToHex(0.556, 0, 0), dark: oklchToHex(0.87, 0, 0) },
  { token: '--primary', role: 'accent', light: '#7357FF', dark: '#AC9CFF' },
  {
    token: '--primary-foreground',
    role: 'text',
    light: oklchToHex(0.969, 0.016, 293.756),
    dark: oklchToHex(0.145, 0, 0)
  },
  { token: '--border-strong', role: 'border', light: oklchToHex(0.647, 0, 0), dark: oklchToHex(0.556, 0, 0) },
  { token: '--ring', role: 'border', light: oklchToHex(0.708, 0, 0), dark: oklchToHex(0.556, 0, 0) },
  {
    token: '--success',
    role: 'status',
    light: oklchToHex(0.527, 0.154, 150.069),
    dark: oklchToHex(0.792, 0.209, 151.711)
  },
  {
    token: '--warning',
    role: 'status',
    light: oklchToHex(0.553, 0.195, 38.402),
    dark: oklchToHex(0.837, 0.128, 66.29)
  },
  {
    token: '--destructive',
    role: 'status',
    light: oklchToHex(0.505, 0.213, 27.518),
    dark: oklchToHex(0.704, 0.191, 22.216)
  },
  { token: '--info', role: 'status', light: oklchToHex(0.546, 0.245, 262.881), dark: oklchToHex(0.707, 0.165, 254.624) }
]
