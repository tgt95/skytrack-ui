import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { Sheet } from '@/workbench/pages/sheet'
import { installBrowserStubs } from '@/workbench/testing/demo-harness'

beforeAll(installBrowserStubs)
beforeEach(() => {
  window.history.replaceState({}, '', '/?view=sheet&component=input&axis.size=md&state=disabled')
})
afterEach(cleanup)

describe('Sheet reference additions', () => {
  it('shows the documentation note for state options without a state preview', () => {
    window.history.replaceState({}, '', '/?view=sheet&component=button')
    render(<Sheet />)

    const stateGroup = screen.getByRole('radiogroup', { name: 'Button states' })
    const note = screen.getByText(
      'Hover, focus and disabled are CSS interaction states; the variant preview covers the visual axes.'
    )

    expect(note).toBeTruthy()
    expect(stateGroup.getAttribute('aria-describedby')).toBe('button-state-preview-note')
  })

  it('integrates API, shared preview settings, guidance, anatomy, and PNG action in one row', async () => {
    const user = userEvent.setup()
    const { container } = render(<Sheet />)

    expect(screen.getByRole('button', { name: /API reference/ })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Designer guidance' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Component anatomy' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Export Input row as PNG' })).toBeTruthy()

    await user.click(screen.getByRole('radio', { name: 'Dark' }))
    await user.click(screen.getByRole('radio', { name: 'Narrow · 360px' }))

    const frames = [...container.querySelectorAll<HTMLElement>('[data-sheet-preview-frame]')]
    expect(frames.length).toBe(2)
    expect(frames.every((frame) => frame.classList.contains('dark'))).toBe(true)
    expect(frames.every((frame) => frame.dataset.previewViewport === 'compact')).toBe(true)

    await user.click(screen.getByRole('button', { name: 'Component anatomy' }))
    expect(screen.getByText('Control heights')).toBeTruthy()
  })
})
