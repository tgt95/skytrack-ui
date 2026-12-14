import { describe, expect, it } from 'vitest'
import { contrastRatio, evaluateWcag, NEUTRAL_STEPS } from './wcag'

describe('WCAG contrast checker helpers', () => {
  it('computes 21:1 for pure black on pure white', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5)
  })

  it('matches the 12-step Neutral AA thresholds for 950', () => {
    const n950 = NEUTRAL_STEPS.find((item) => item.step === '950')?.hex
    const n400 = NEUTRAL_STEPS.find((item) => item.step === '400')?.hex
    const n500 = NEUTRAL_STEPS.find((item) => item.step === '500')?.hex
    expect(n950).toBeTruthy()
    expect(n400).toBeTruthy()
    expect(n500).toBeTruthy()

    const with400 = evaluateWcag(n950!, n400!)
    expect(with400?.aaNormal).toBe(true)
    expect(with400?.aaLarge).toBe(true)

    const with500 = evaluateWcag(n950!, n500!)
    expect(with500?.aaNormal).toBe(false)
    expect(with500?.aaLarge).toBe(true)
    expect(with500?.uiComponent).toBe(true)
  })
})
