import { describe, expect, it } from 'vitest'
import type { ComponentSpec } from '@/workbench/data/component-specs'
import { createSheetUrl, readSheetUrl } from './sheet-url'

const specs: ComponentSpec[] = [
  {
    id: 'button',
    title: 'Button',
    group: 'Actions',
    axes: [
      { name: 'variant', values: ['default', 'outline'], default: 'default' },
      { name: 'size', values: ['xs', 'default'], default: 'default' }
    ],
    states: ['ready', 'disabled']
  }
]

describe('sheet URL state', () => {
  it('serializes axis values and state while preserving the sheet route', () => {
    expect(
      createSheetUrl(
        'https://example.test/?view=sheet&keep=1',
        { componentId: 'button', axes: { variant: 'outline', size: 'all' }, state: 'disabled' },
        specs
      )
    ).toBe('/?view=sheet&keep=1&component=button&axis.variant=outline&axis.size=all&state=disabled#button')
  })

  it('restores valid values and falls back for invalid axis and state values', () => {
    expect(
      readSheetUrl('?view=sheet&component=button&axis.variant=unknown&axis.size=all&state=unknown', specs)
    ).toEqual({ componentId: 'button', axes: { size: 'all' }, state: 'ready' })
  })

  it('ignores component ids that are not in the specs', () => {
    expect(readSheetUrl('?view=sheet&component=missing&axis.variant=outline', specs)).toEqual({
      componentId: null,
      axes: {}
    })
  })
})
