import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApiReference, isApiReferenceEligible } from './api-reference'

const BUTTON_VARIANT_TYPE = "'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'"

function stubClipboard(writeText: (value: string) => Promise<void>) {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText }
  })
}

async function openApi(componentId: string) {
  const user = userEvent.setup()
  const view = render(<ApiReference componentId={componentId} />)
  await user.click(screen.getByRole('button', { name: /API reference/ }))
  return { user, ...view }
}

afterEach(() => {
  cleanup()
  delete (navigator as unknown as { clipboard?: Clipboard }).clipboard
})

describe('ApiReference eligibility', () => {
  it('renders a disclosure for an opt-in component', () => {
    render(<ApiReference componentId='button' />)

    expect(screen.getByRole('button', { name: /API reference/ })).toBeTruthy()
    expect(isApiReferenceEligible('button')).toBe(true)
  })

  it('renders nothing for a generated component outside the opt-in list', () => {
    const { container } = render(<ApiReference componentId='accordion' />)

    expect(container.innerHTML).toBe('')
    expect(isApiReferenceEligible('accordion')).toBe(false)
  })

  it('renders nothing for an unknown component id', () => {
    const { container } = render(<ApiReference componentId='not-a-component' />)

    expect(container.innerHTML).toBe('')
  })
})

describe('ApiReference disclosure', () => {
  it('keeps the table out of the DOM until the disclosure opens', async () => {
    const user = userEvent.setup()
    const { container } = render(<ApiReference componentId='button' />)

    expect(container.querySelector('table')).toBeNull()

    await user.click(screen.getByRole('button', { name: /API reference/ }))

    expect(await screen.findByRole('table')).toBeTruthy()
  })

  it('groups props by exported part for compound components', async () => {
    await openApi('dialog')

    expect(screen.getByText('DialogTrigger')).toBeTruthy()
    expect(screen.getByText('DialogPopup')).toBeTruthy()
    expect(screen.getByText('DialogHeader')).toBeTruthy()
    expect(screen.getAllByRole('table')).toHaveLength(1)
  })

  it('shows prop, type, default, required, and description for every own prop', async () => {
    await openApi('field')

    const orientation = screen.getByRole('row', { name: /orientation/ })

    expect(within(orientation).getByText('orientation')).toBeTruthy()
    expect(within(orientation).getByText('FieldOrientation')).toBeTruthy()
    expect(within(orientation).getByText('vertical')).toBeTruthy()
    expect(within(orientation).getByText('No')).toBeTruthy()
    expect(within(orientation).getByText(/stacks the label above the control/)).toBeTruthy()
  })

  it('shows required flags and null defaults without inferring values', async () => {
    await openApi('data-table')

    const columns = screen.getByRole('row', { name: /^columns/ })
    expect(within(columns).getByText('Yes')).toBeTruthy()
    expect(within(columns).getByText('Not documented')).toBeTruthy()

    const pageSize = screen.getByRole('row', { name: /^pageSize/ })
    expect(within(pageSize).getByText('No')).toBeTruthy()
    expect(within(pageSize).getByText('10')).toBeTruthy()
  })

  it('marks pass-through parts incomplete and links to Base UI', async () => {
    await openApi('button')

    const table = screen.getByRole('table')
    expect(within(table).getByText(/Base UI props not expanded/)).toBeTruthy()

    const link = screen.getByRole('link', { name: /Base UI documentation for Button/ })
    expect(link.getAttribute('href')).toBe('https://base-ui.com')
    expect(link.getAttribute('target')).toBe('_blank')
  })
})

describe('ApiReference long type signatures', () => {
  it('truncates a long type and expands it with an accessible toggle', async () => {
    const { user } = await openApi('button')
    const variant = screen.getByRole('row', { name: /^variant/ })

    expect(within(variant).getByText(/…$/)).toBeTruthy()
    expect(within(variant).queryByText(BUTTON_VARIANT_TYPE)).toBeNull()

    const toggle = screen.getByRole('button', { name: 'Show full type for variant' })
    expect(toggle.getAttribute('aria-expanded')).toBe('false')

    await user.click(toggle)

    expect(within(variant).getByText(BUTTON_VARIANT_TYPE)).toBeTruthy()
    const collapse = screen.getByRole('button', { name: 'Collapse full type for variant' })
    expect(collapse.getAttribute('aria-expanded')).toBe('true')
  })

  it('copies the full type with visible success feedback', async () => {
    const { user } = await openApi('button')
    const writeText = vi.fn(async () => {})
    stubClipboard(writeText)

    await user.click(screen.getByRole('button', { name: 'Copy type for variant' }))

    expect(writeText).toHaveBeenCalledWith(BUTTON_VARIANT_TYPE)
    expect(await screen.findByText('Copied')).toBeTruthy()
  })

  it('reports copy failure visibly', async () => {
    const { user } = await openApi('button')
    stubClipboard(
      vi.fn(async () => {
        throw new Error('Clipboard denied')
      })
    )

    await user.click(screen.getByRole('button', { name: 'Copy type for variant' }))

    expect(await screen.findByText('Copy unavailable')).toBeTruthy()
  })
})
