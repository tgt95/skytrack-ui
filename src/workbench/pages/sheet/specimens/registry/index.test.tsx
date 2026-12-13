import { isValidElement } from 'react'
import { describe, expect, it } from 'vitest'
import { renderConfiguredSpecimen } from '@/workbench/pages/sheet/specimens/registry'

describe('Sheet specimen family registry', () => {
  it.each(['button', 'date-picker', 'alert', 'number-field', 'menu'])(
    'keeps configured %s rendering available through the registry entry',
    (specId) => {
      expect(isValidElement(renderConfiguredSpecimen(specId, {}))).toBe(true)
    }
  )

  it('preserves configured Number Field defaults', () => {
    const specimen = renderConfiguredSpecimen('number-field', {})

    expect(isValidElement(specimen)).toBe(true)
    if (!isValidElement(specimen)) return

    expect(specimen.props).toMatchObject({ size: 'default', layout: 'horizontal', showSteppers: true })
  })
})
