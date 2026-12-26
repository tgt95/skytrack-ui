import * as React from 'react'
import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Statistic, StatisticLabel, StatisticValue, StatisticCountdown } from '@/components/ui/statistic'

let reduced = false
let motionChange: (() => void) | undefined
beforeEach(() => {
  reduced = false
  vi.stubGlobal('matchMedia', () => ({
    get matches() {
      return reduced
    },
    addEventListener: (_type: string, listener: () => void) => {
      motionChange = listener
    },
    removeEventListener: () => {
      motionChange = undefined
    }
  }))
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('Statistic', () => {
  it('formats numeric values, preserves zero/strings and supports missing/custom JSX values', () => {
    const { rerender } = render(
      <Statistic>
        <StatisticLabel>Balance</StatisticLabel>
        <StatisticValue value={1234.5} locale='de-DE' formatOptions={{ minimumFractionDigits: 2 }} />
      </Statistic>
    )
    expect(screen.getByText('1.234,50')).toBeTruthy()
    rerender(<StatisticValue value={0} />)
    expect(screen.getByText('0')).toBeTruthy()
    rerender(<StatisticValue value='00012345678901234567890' />)
    expect(screen.getByText('00012345678901234567890')).toBeTruthy()
    rerender(<StatisticValue value={NaN} />)
    expect(screen.getByText('—')).toBeTruthy()
    rerender(<StatisticValue value={12} formatter={(n) => <strong>{n} records</strong>} />)
    expect(screen.getByText('12 records').tagName).toBe('STRONG')
  })

  it('preserves semantic elements, native refs, arbitrary block slots and description order', () => {
    const ref = React.createRef<HTMLElement>()
    const { container } = render(
      <Statistic dir='rtl'>
        <StatisticLabel leading={<div>leading label</div>} trailing={<p>trailing label</p>}>
          Users
        </StatisticLabel>
        <StatisticValue ref={ref} leading={<div>prefix</div>} trailing={<p>suffix</p>} description={<div>Details</div>}>
          <section>Value</section>
        </StatisticValue>
      </Statistic>
    )
    expect(container.querySelector('dl')?.dir).toBe('rtl')
    expect(ref.current?.tagName).toBe('DD')
    expect(ref.current?.lastElementChild?.getAttribute('data-slot')).toBe('statistic-description')
    expect(screen.getByText('Value').tagName).toBe('SECTION')
    expect(container.querySelector('dd')?.hasAttribute('leading')).toBe(false)
  })

  it('uses actual heading classes for four sizes without adding heading semantics', () => {
    for (const [size, heading] of [
      ['sm', 'h5'],
      ['default', 'h4'],
      ['lg', 'h3'],
      ['xl', 'h2']
    ] as const) {
      const { container, unmount } = render(
        <Statistic size={size}>
          <StatisticLabel>Total</StatisticLabel>
          <StatisticValue value={14} />
        </Statistic>
      )
      expect(container.querySelector('[data-slot="statistic-content"]')?.classList.contains(heading)).toBe(true)
      expect(container.querySelector('h2,h3,h4,h5')).toBeNull()
      expect(container.querySelector('dt')?.className).toContain('text-[14px]')
      unmount()
    }
  })

  it('conceals stale values while loading and keeps the label', () => {
    const { container } = render(
      <Statistic>
        <StatisticLabel>Users</StatisticLabel>
        <StatisticValue loading value={42} />
      </Statistic>
    )
    expect(screen.queryByText('42')).toBeNull()
    expect(screen.getByText('Users')).toBeTruthy()
    expect(container.querySelector('dd')?.getAttribute('aria-busy')).toBe('true')
    expect(container.querySelector('[data-slot="skeleton"]')).toBeTruthy()
  })

  it('animates from zero, retargets from the current value and cancels on unmount', () => {
    vi.useFakeTimers()
    const frames = new Map<number, FrameRequestCallback>()
    let id = 0
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      frames.set(++id, cb)
      return id
    })
    vi.stubGlobal('cancelAnimationFrame', (key: number) => frames.delete(key))
    const frame = (now: number) =>
      act(() => {
        const pending = [...frames.values()]
        frames.clear()
        pending.forEach((cb) => cb(now))
      })
    vi.spyOn(performance, 'now').mockReturnValue(0)
    const { rerender, unmount } = render(<StatisticValue value={100} animated duration={1000} />)
    expect(screen.getByText('0')).toBeTruthy()
    frame(500)
    expect(screen.queryByText('100')).toBeNull()
    rerender(<StatisticValue value={200} animated duration={1000} />)
    frame(1000)
    expect(screen.getByText('200')).toBeTruthy()
    rerender(<StatisticValue value={300} animated />)
    unmount()
    expect(frames.size).toBe(0)
    vi.restoreAllMocks()
  })

  it('skips animation for reduced motion, and settles a running animation when preference changes', () => {
    reduced = true
    const { rerender } = render(<StatisticValue value={20} animated />)
    expect(screen.getByText('20')).toBeTruthy()
    rerender(
      <StatisticValue
        value={20}
        animated
        formatOptions={{ style: 'currency', currency: 'USD', minimumFractionDigits: 2 }}
      />
    )
    expect(screen.getByText('$20.00')).toBeTruthy()
    reduced = false
    rerender(<StatisticValue value={40} animated />)
    act(() => {
      reduced = true
      motionChange?.()
    })
    expect(screen.getByText('40')).toBeTruthy()
  })
})

describe('StatisticCountdown', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(100_000)
  })

  it('counts down from wall clock, stops at zero, finishes once in StrictMode and cleans up', () => {
    const finish = vi.fn()
    const tick = vi.fn()
    const { unmount } = render(
      <React.StrictMode>
        <StatisticCountdown target={102_000} onFinish={finish} onTick={tick} />
      </React.StrictMode>
    )
    expect(screen.getByRole('timer').textContent).toBe('00:00:02')
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.getByRole('timer').textContent).toBe('00:00:01')
    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(screen.getByRole('timer').textContent).toBe('00:00:00')
    expect(finish).toHaveBeenCalledTimes(1)
    expect(tick).toHaveBeenLastCalledWith(0)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('handles dates/day format, retargets and responds to wall-clock jumps without interval drift', () => {
    const finish = vi.fn()
    const { rerender, unmount } = render(
      <StatisticCountdown target={new Date(100_000 + 90_061_000)} format='DD HH:mm:ss' onFinish={finish} />
    )
    expect(screen.getByRole('timer').textContent).toBe('01 01:01:01')
    rerender(<StatisticCountdown target={105_000} onFinish={finish} />)
    expect(screen.getByRole('timer').textContent).toBe('00:00:05')
    act(() => {
      vi.setSystemTime(200_000)
      vi.advanceTimersByTime(1000)
    })
    expect(screen.getByRole('timer').textContent).toBe('00:00:00')
    expect(finish).toHaveBeenCalledTimes(1)
    rerender(<StatisticCountdown target={202_000} onFinish={finish} />)
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(finish).toHaveBeenCalledTimes(2)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('shows missing targets without callbacks and finishes past targets once', () => {
    const finish = vi.fn()
    const { rerender } = render(<StatisticCountdown target={new Date('invalid')} onFinish={finish} />)
    expect(screen.getByRole('timer').textContent).toBe('—')
    expect(finish).not.toHaveBeenCalled()
    rerender(<StatisticCountdown target={99_000} onFinish={finish} />)
    expect(screen.getByRole('timer').textContent).toBe('00:00:00')
    expect(finish).toHaveBeenCalledTimes(1)
    rerender(<StatisticCountdown target={99_000} onFinish={finish} />)
    expect(finish).toHaveBeenCalledTimes(1)
  })
})
