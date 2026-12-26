import * as React from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export type StatisticSize = 'sm' | 'default' | 'lg' | 'xl'
export type StatisticOrientation = 'vertical' | 'horizontal'
const StatisticSizeContext = React.createContext<StatisticSize>('default')
export type StatisticProps = React.ComponentProps<'dl'> & {
  size?: StatisticSize
  orientation?: StatisticOrientation
}
export type StatisticLabelProps = React.ComponentProps<'dt'> & {
  leading?: React.ReactNode
  trailing?: React.ReactNode
}
export type StatisticValueProps = Omit<React.ComponentProps<'dd'>, 'children'> & {
  value?: number | string | null
  children?: React.ReactNode
  locale?: string
  formatOptions?: Intl.NumberFormatOptions
  formatter?: (value: number | string) => React.ReactNode
  leading?: React.ReactNode
  trailing?: React.ReactNode
  description?: React.ReactNode
  loading?: boolean
  animated?: boolean
  /** Number interpolation duration in milliseconds. Zero disables interpolation. */
  duration?: number
}
export type StatisticCountdownProps = Omit<
  StatisticValueProps,
  'value' | 'children' | 'locale' | 'formatOptions' | 'formatter' | 'animated' | 'duration'
> & {
  /** Absolute target time, as epoch milliseconds or a Date. */
  target: number | Date
  format?: 'HH:mm:ss' | 'DD HH:mm:ss'
  onTick?: (remainingMilliseconds: number) => void
  onFinish?: () => void
}

export function Statistic({ size = 'default', orientation = 'vertical', className, ...props }: StatisticProps) {
  return (
    <StatisticSizeContext value={size}>
      <dl
        data-slot='statistic'
        data-size={size}
        data-orientation={orientation}
        className={cn(
          'group/statistic m-0 min-w-0',
          orientation === 'horizontal' ? 'flex flex-wrap items-baseline gap-x-4 gap-y-1' : 'flex flex-col gap-1',
          className
        )}
        {...props}
      />
    </StatisticSizeContext>
  )
}

function StatisticSlots({
  leading,
  trailing,
  children
}: {
  leading?: React.ReactNode
  trailing?: React.ReactNode
  children: React.ReactNode
}) {
  if (leading == null && trailing == null) return children
  return (
    <div data-slot='statistic-row' className='flex min-w-0 flex-wrap items-baseline gap-2'>
      {leading != null && (
        <div data-slot='statistic-leading' className='text-sm font-normal'>
          {leading}
        </div>
      )}
      <div data-slot='statistic-main' className='min-w-0 [overflow-wrap:anywhere]'>
        {children}
      </div>
      {trailing != null && (
        <div data-slot='statistic-trailing' className='text-sm font-normal'>
          {trailing}
        </div>
      )}
    </div>
  )
}

export function StatisticLabel({ leading, trailing, children, className, ...props }: StatisticLabelProps) {
  return (
    <dt
      data-slot='statistic-label'
      className={cn('m-0 min-w-0 text-[14px] text-muted-foreground [overflow-wrap:anywhere]', className)}
      {...props}
    >
      <StatisticSlots leading={leading} trailing={trailing}>
        {children}
      </StatisticSlots>
    </dt>
  )
}

function useAnimatedValue(value: number | string | null | undefined, enabled: boolean, duration: number) {
  const [display, setDisplay] = React.useState(value)
  const current = React.useRef<number | string | null | undefined>(0)

  React.useEffect(() => {
    if (!enabled || typeof value !== 'number' || !Number.isFinite(value)) {
      current.current = value
      return
    }
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const finish = () => {
      cancelAnimationFrame(frame)
      current.current = value
      setDisplay(value)
    }
    const onMotionChange = () => {
      if (media.matches) finish()
    }
    if (media.matches || !Number.isFinite(duration) || duration <= 0) {
      finish()
      return
    }
    const from = typeof current.current === 'number' && Number.isFinite(current.current) ? current.current : 0
    const start = performance.now()
    setDisplay(from)
    const step = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / duration))
      const next = from + (value - from) * (1 - (1 - progress) ** 3)
      current.current = progress === 1 ? value : next
      setDisplay(current.current)
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    media.addEventListener('change', onMotionChange)
    frame = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(frame)
      media.removeEventListener('change', onMotionChange)
    }
  }, [value, enabled, duration])

  return enabled && typeof value === 'number' && Number.isFinite(value) ? display : value
}

export function StatisticValue({
  value,
  children,
  locale = 'en-US',
  formatOptions,
  formatter,
  leading,
  trailing,
  description,
  loading = false,
  animated = false,
  duration = 800,
  className,
  ...props
}: StatisticValueProps) {
  const size = React.useContext(StatisticSizeContext)
  const display = useAnimatedValue(value, animated && !loading, duration)
  const missing = value == null || (typeof value === 'number' && !Number.isFinite(value))
  const options = animated && Number.isInteger(value) && !formatOptions ? { maximumFractionDigits: 0 } : formatOptions
  let content: React.ReactNode = children
  if (children === undefined) {
    content = missing
      ? '—'
      : formatter
        ? formatter(display ?? value!)
        : typeof display === 'number'
          ? new Intl.NumberFormat(locale, options).format(display)
          : display
  }
  return (
    <dd
      data-slot='statistic-value'
      aria-busy={loading || undefined}
      className={cn('m-0 min-w-0 text-foreground', className)}
      {...props}
    >
      <div
        data-slot='statistic-content'
        className={cn({ sm: 'h5', default: 'h4', lg: 'h3', xl: 'h2' }[size], 'tabular-nums [overflow-wrap:anywhere]')}
      >
        {loading ? (
          <>
            <Skeleton className='h-[1em] w-[4ch] motion-reduce:animate-none' />
            <span className='sr-only'>Loading</span>
          </>
        ) : (
          <StatisticSlots leading={leading} trailing={trailing}>
            {content}
          </StatisticSlots>
        )}
      </div>
      {description != null && (
        <div data-slot='statistic-description' className='mt-1 text-sm font-normal text-muted-foreground'>
          {description}
        </div>
      )}
    </dd>
  )
}

function countdownText(remaining: number, withDays: boolean) {
  const seconds = Math.ceil(remaining / 1000)
  const hours = Math.floor(seconds / 3600)
  const pad = (value: number) => String(value).padStart(2, '0')
  const clock = `${pad(withDays ? hours % 24 : hours)}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`
  return withDays ? `${pad(Math.floor(hours / 24))} ${clock}` : clock
}

export function StatisticCountdown({
  target,
  format = 'HH:mm:ss',
  onTick,
  onFinish,
  ...props
}: StatisticCountdownProps) {
  const timestamp = target instanceof Date ? target.getTime() : target
  const [clock, setClock] = React.useState<{ target: number; remaining: number } | null>(null)
  const callbacks = React.useRef({ onTick, onFinish })
  const completed = React.useRef<{ target: number; finished: boolean } | null>(null)
  React.useEffect(() => {
    callbacks.current = { onTick, onFinish }
  }, [onTick, onFinish])

  React.useEffect(() => {
    if (!Number.isFinite(timestamp)) return
    if (!completed.current || completed.current.target !== timestamp)
      completed.current = { target: timestamp, finished: false }
    let timer: ReturnType<typeof setTimeout>
    let active = true
    const tick = () => {
      if (!active) return
      const remaining = Math.max(0, timestamp - Date.now())
      setClock({ target: timestamp, remaining })
      callbacks.current.onTick?.(remaining)
      if (remaining === 0) {
        if (!completed.current!.finished) {
          completed.current!.finished = true
          callbacks.current.onFinish?.()
        }
        return
      }
      timer = setTimeout(tick, Math.min(1000, remaining % 1000 || 1000))
    }
    tick()
    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [timestamp])

  const remaining = clock?.target === timestamp && Number.isFinite(timestamp) ? clock.remaining : null
  return (
    <StatisticValue {...props}>
      <div data-slot='statistic-countdown' role='timer' aria-live='off'>
        {remaining == null ? '—' : countdownText(remaining, format === 'DD HH:mm:ss')}
      </div>
    </StatisticValue>
  )
}
