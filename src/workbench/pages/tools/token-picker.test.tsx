import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { TokenPicker } from './token-picker'
import { installBrowserStubs } from '@/workbench/testing/demo-harness'

beforeAll(installBrowserStubs)
afterEach(cleanup)

describe('TokenPicker', () => {
  it('walks the decision path and recommends subtle surface and status tokens', async () => {
    const user = userEvent.setup()
    render(<TokenPicker />)

    expect(screen.getByText('What is the token used for?')).toBeTruthy()

    await user.click(screen.getByRole('button', { name: /Background or surface/i }))
    await user.click(screen.getByRole('button', { name: /Page canvas, card, or nested container/i }))

    expect(screen.getByText('L2 · Nested group inside a Card')).toBeTruthy()
    expect(screen.getByRole('button', { name: /Copy Tailwind: bg-card-nested/i })).toBeTruthy()

    await user.click(screen.getByRole('button', { name: /Reset/i }))
    expect(screen.getByText('What is the token used for?')).toBeTruthy()

    await user.click(screen.getByRole('button', { name: /Background or surface/i }))
    await user.click(screen.getByRole('button', { name: /Semantic status fill/i }))
    expect(screen.getByText('Subtle status banner / tag surfaces')).toBeTruthy()
  })
})
