import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { SheetPreviewGroup } from './sheet-preview'

afterEach(cleanup)

describe('SheetPreviewGroup', () => {
  it('scopes theme selection to its own preview frame', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <SheetPreviewGroup label='Configured preview'>
        <span>Example</span>
      </SheetPreviewGroup>
    )

    const frame = container.querySelector('[data-sheet-preview-frame]')
    expect(frame).not.toBeNull()
    expect(frame?.classList.contains('dark')).toBe(false)

    await user.click(screen.getByRole('radio', { name: 'Dark' }))

    expect(frame?.classList.contains('dark')).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(document.body.classList.contains('dark')).toBe(false)
  })

  it('constrains the preview to 360px and labels the selected viewport', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <SheetPreviewGroup label='State preview'>
        <span>Example</span>
      </SheetPreviewGroup>
    )

    await user.click(screen.getByRole('radio', { name: 'Narrow · 360px' }))

    const frame = container.querySelector('[data-sheet-preview-frame]')
    const content = frame?.firstElementChild as HTMLElement | null
    expect(frame?.getAttribute('data-preview-viewport')).toBe('compact')
    expect(content?.style.width).toBe('360px')
    expect(content?.parentElement?.parentElement?.classList.contains('overflow-x-auto')).toBe(true)
  })
})
