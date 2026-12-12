import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { SPECS } from '@/workbench/data/component-specs'
import { renderConfiguredSpecimen, renderStateSpecimen } from './specimens/registry'
import { installBrowserStubs } from '@/workbench/testing/demo-harness'

beforeAll(installBrowserStubs)
afterEach(cleanup)

describe('Sheet specimen console output', () => {
  it('renders every default specimen without React or accessibility console issues', () => {
    const issues: string[] = []

    for (const spec of SPECS) {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const axes = Object.fromEntries((spec.axes ?? []).map((axis) => [axis.name, axis.default ?? axis.values[0]]))

      try {
        render(
          <>
            {renderConfiguredSpecimen(spec.id, axes)}
            {renderStateSpecimen(spec.id, spec.states?.[0])}
          </>
        )
        const messages = [...error.mock.calls, ...warn.mock.calls].map((call) => call.map(String).join(' '))
        for (const message of messages) {
          if (message.includes('The width(0) and height(0) of chart should be greater than 0')) continue
          issues.push(`${spec.id}: ${message}`)
        }
      } finally {
        cleanup()
        error.mockRestore()
        warn.mockRestore()
      }
    }

    expect(issues).toEqual([])
  })
})
