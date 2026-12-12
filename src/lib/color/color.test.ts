import { describe, expect, it } from 'vitest'
import {
  COLOR_PRESETS,
  colorKey,
  formatHexColor,
  hsvToRgba,
  normalizeHexColor,
  parseHexColor,
  readableTextColor,
  rgbToHsv
} from './color'

describe('parseHexColor', () => {
  it('accepts short and long hex with or without a hash', () => {
    expect(parseHexColor('#abc')).toEqual({ r: 170, g: 187, b: 204, a: 1 })
    expect(parseHexColor('abcd')).toEqual({ r: 170, g: 187, b: 204, a: 221 / 255 })
    expect(parseHexColor('#7357ff')).toEqual({ r: 115, g: 87, b: 255, a: 1 })
    expect(parseHexColor('7357FF80')).toEqual({ r: 115, g: 87, b: 255, a: 128 / 255 })
  })

  it('rejects malformed values', () => {
    for (const value of ['', '#12', '#12345', '#1234567', 'not-a-color', '#gggggg']) {
      expect(parseHexColor(value)).toBeNull()
    }
  })
})

describe('formatHexColor and normalizeHexColor', () => {
  it('emits uppercase six- or eight-digit values', () => {
    expect(formatHexColor({ r: 115, g: 87, b: 255, a: 1 })).toBe('#7357FF')
    expect(formatHexColor({ r: 115, g: 87, b: 255, a: 0.5 }, { alpha: true })).toBe('#7357FF80')
  })

  it('normalizes input to the alpha mode of the picker', () => {
    expect(normalizeHexColor('#abc')).toBe('#AABBCC')
    expect(normalizeHexColor('#abc', true)).toBe('#AABBCCFF')
    expect(normalizeHexColor('#7357ff80', false)).toBe('#7357FF')
    expect(normalizeHexColor('zzz')).toBeNull()
  })

  it('compares colors without alpha for preset matching', () => {
    expect(colorKey('#7357ff80')).toBe('#7357FF')
    expect(colorKey('#7357ff')).toBe(colorKey('#7357FF'))
  })
})

describe('HSV conversion', () => {
  it('round-trips primary colors', () => {
    for (const hex of ['#FF0000', '#00FF00', '#0000FF', '#FFFFFF', '#000000', '#7357FF']) {
      const rgba = parseHexColor(hex)
      expect(rgba).not.toBeNull()
      const roundTrip = formatHexColor(hsvToRgba(rgbToHsv(rgba!)))
      expect(roundTrip).toBe(hex)
    }
  })

  it('reports saturation and value as percentages', () => {
    expect(rgbToHsv({ r: 255, g: 0, b: 0, a: 1 })).toEqual({ h: 0, s: 100, v: 100 })
    expect(rgbToHsv({ r: 255, g: 255, b: 255, a: 1 })).toEqual({ h: 0, s: 0, v: 100 })
    expect(rgbToHsv({ r: 0, g: 0, b: 0, a: 1 })).toEqual({ h: 0, s: 0, v: 0 })
  })

  it('wraps hue and clamps saturation/value', () => {
    expect(formatHexColor(hsvToRgba({ h: 360, s: 100, v: 100 }))).toBe('#FF0000')
    expect(formatHexColor(hsvToRgba({ h: 0, s: 140, v: 140 }))).toBe('#FF0000')
    expect(formatHexColor(hsvToRgba({ h: 0, s: -10, v: -10 }))).toBe('#000000')
  })
})

describe('readableTextColor', () => {
  it('picks dark text on light colors and light text on dark colors', () => {
    expect(readableTextColor({ r: 255, g: 255, b: 255, a: 1 })).toBe('#0A0A0A')
    expect(readableTextColor({ r: 0, g: 0, b: 0, a: 1 })).toBe('#FFFFFF')
  })
})

describe('COLOR_PRESETS', () => {
  it('has unique labels and valid colors', () => {
    expect(new Set(COLOR_PRESETS.map((preset) => preset.label)).size).toBe(COLOR_PRESETS.length)
    for (const preset of COLOR_PRESETS) expect(normalizeHexColor(preset.value)).not.toBeNull()
  })
})
