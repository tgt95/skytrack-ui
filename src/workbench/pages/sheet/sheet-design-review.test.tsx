import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { SheetDesignReview } from './sheet-design-review'

afterEach(cleanup)

describe('SheetDesignReview', () => {
  it('shows parsed guidance and source-backed anatomy on demand', async () => {
    const user = userEvent.setup()
    render(<SheetDesignReview componentId='button' />)

    await user.click(screen.getByRole('button', { name: 'Designer guidance' }))
    expect(screen.getByText(/Use Button for a clear, discrete action/)).toBeTruthy()
    expect(
      screen.getByText(
        'Give one main action primary emphasis in the layout, and use neutral or quieter styles for supporting actions.'
      )
    ).toBeTruthy()

    await user.click(screen.getByRole('button', { name: 'Component anatomy' }))
    expect(screen.getByText('Control heights')).toBeTruthy()
    expect(screen.getByText('src/lib/control-sizes.ts')).toBeTruthy()
  })

  it('omits the panel for components without reviewed facts or guidance', () => {
    const { container } = render(<SheetDesignReview componentId='empty-state' />)
    expect(container.firstChild).toBeNull()
  })
})
