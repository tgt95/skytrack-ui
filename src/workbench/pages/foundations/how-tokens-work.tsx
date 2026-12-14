import { useLayoutEffect, useRef, useState } from 'react'
import { LockKeyIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardHeading, CardTitle } from '@/components/ui/card'
import { FieldLabel, FieldRoot } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { FlightCrewTokenExample } from './flight-crew-token-example'
import { LIGHT_PREVIEW_STYLE } from './tokens-shared'

type CalloutSpec = {
  id: string
  bucket: string
  tokens: readonly string[]
  side: 'left' | 'right'
  insetX?: number
  targetYRatio?: number
}

const CALLOUTS: CalloutSpec[] = [
  { id: 'surface', bucket: '1. Surface', tokens: ['--card'], side: 'right', insetX: 16, targetYRatio: 0.05 },
  {
    id: 'text',
    bucket: '2. Text & icons',
    tokens: ['--card-foreground', '--muted-foreground'],
    side: 'left',
    insetX: 2
  },
  {
    id: 'status',
    bucket: '3. Status',
    tokens: ['--destructive', '--destructive-subtle'],
    side: 'left',
    insetX: 6
  },
  { id: 'border', bucket: '4. Border & input', tokens: ['--border', '--input'], side: 'right' },
  {
    id: 'action',
    bucket: '5. Action & brand',
    tokens: ['--primary', '--primary-foreground'],
    side: 'right',
    insetX: 6
  }
]

type MeasuredCallout = {
  id: string
  anchorX: number
  anchorY: number
  elbowX: number
  elbowY: number
  labelY: number
  labelTop: number
  shelfX: number
  leftPos?: number
  rightPos?: number
}

function useFlexibleCallouts(
  containerRef: React.RefObject<HTMLDivElement | null>,
  depKey: string,
  specs: readonly CalloutSpec[] = CALLOUTS
) {
  const [measured, setMeasured] = useState<Record<string, MeasuredCallout>>({})

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return

    const measure = () => {
      const box = container.getBoundingClientRect()
      const cardEl = container.querySelector<HTMLElement>("[data-callout-to='surface']")
      if (box.width === 0 || !cardEl) return

      const card = cardEl.getBoundingClientRect()
      const originX = box.left + container.clientLeft
      const originY = box.top + container.clientTop
      const gap = Math.min(36, Math.max(18, container.clientWidth * 0.03))
      const labelGap = 8
      const sidePadding = 12
      const pending: Array<{
        spec: CalloutSpec
        anchorX: number
        y: number
        width: number
        height: number
        labelAnchorOffset: number
      }> = []

      for (const spec of specs) {
        const target = container.querySelector<HTMLElement>(`[data-callout-to='${spec.id}']`)
        const label = container.querySelector<HTMLElement>(`.absolute.z-10 [data-callout-label='${spec.id}']`)
        const labelAnchor = label?.querySelector<HTMLElement>('[data-callout-label-anchor]')
        if (!target || !label || !labelAnchor) continue

        const targetRect = target.getBoundingClientRect()
        const labelRect = label.getBoundingClientRect()
        const anchorRect = labelAnchor.getBoundingClientRect()
        const inset = spec.insetX ?? 0
        pending.push({
          spec,
          anchorX: (spec.side === 'left' ? targetRect.left + inset : targetRect.right - inset) - originX,
          y: targetRect.top + targetRect.height * (spec.targetYRatio ?? 0.5) - originY,
          width: labelRect.width,
          height: labelRect.height,
          labelAnchorOffset: anchorRect.top + anchorRect.height / 2 - labelRect.top
        })
      }

      const next: Record<string, MeasuredCallout> = {}

      for (const side of ['left', 'right'] as const) {
        const items = pending.filter((item) => item.spec.side === side).sort((a, b) => a.y - b.y)
        const maxLabelWidth = Math.max(0, ...items.map((item) => item.width))
        const shelfX =
          side === 'left'
            ? Math.max(card.left - originX - gap, maxLabelWidth + sidePadding)
            : Math.min(card.right - originX + gap, container.clientWidth - maxLabelWidth - sidePadding)
        let previousBottom = sidePadding
        const placed = items.map((item) => {
          const desiredTop = item.y - item.labelAnchorOffset
          const labelTop = Math.max(desiredTop, previousBottom + labelGap)
          previousBottom = labelTop + item.height
          return { ...item, labelTop }
        })

        const overflow = Math.max(0, previousBottom - (container.clientHeight - sidePadding))
        const topOverflow = Math.max(0, sidePadding - (placed[0]?.labelTop ?? sidePadding))
        const shift = topOverflow - overflow

        for (const item of placed) {
          const labelTop = item.labelTop + shift
          const labelY = labelTop + item.labelAnchorOffset
          const dy = labelY - item.y
          const sign = side === 'right' ? 1 : -1
          const diagonal = Math.min(Math.abs(dy), Math.max(8, Math.abs(shelfX - item.anchorX) - 10))
          const elbowX = item.anchorX + sign * diagonal
          const elbowY = item.y + Math.sign(dy) * diagonal
          const round = (value: number) => Math.round(value * 10) / 10
          next[item.spec.id] = {
            id: item.spec.id,
            anchorX: round(item.anchorX),
            anchorY: round(item.y),
            elbowX: round(elbowX),
            elbowY: round(elbowY),
            labelY: round(labelY),
            labelTop: round(labelTop),
            shelfX: round(shelfX),
            leftPos: side === 'right' ? round(shelfX) : undefined,
            rightPos: side === 'left' ? round(container.clientWidth - shelfX) : undefined
          }
        }
      }

      setMeasured((previous) => {
        const previousItems = Object.values(previous)
        const nextItems = Object.values(next)
        if (
          previousItems.length === nextItems.length &&
          nextItems.every((item) => {
            const old = previous[item.id]
            return (
              old &&
              old.anchorX === item.anchorX &&
              old.anchorY === item.anchorY &&
              old.elbowX === item.elbowX &&
              old.elbowY === item.elbowY &&
              old.labelY === item.labelY &&
              old.labelTop === item.labelTop &&
              old.shelfX === item.shelfX
            )
          })
        ) {
          return previous
        }
        return next
      })
    }

    measure()
    const rafId = requestAnimationFrame(measure)
    let cancelled = false
    void document.fonts?.ready.then(() => {
      if (!cancelled) requestAnimationFrame(measure)
    })

    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    observer?.observe(container)
    for (const spec of specs) {
      const target = container.querySelector<HTMLElement>(`[data-callout-to='${spec.id}']`)
      const label = container.querySelector<HTMLElement>(`.absolute.z-10 [data-callout-label='${spec.id}']`)
      if (target) observer?.observe(target)
      if (label) observer?.observe(label)
    }
    window.addEventListener('resize', measure)
    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [containerRef, depKey, specs])

  return measured
}

function CalloutLabel({ spec }: { spec: CalloutSpec }) {
  return (
    <div
      data-callout-label={spec.id}
      className={cn('space-y-1', spec.side === 'left' ? 'lg:text-right' : 'lg:text-left')}
    >
      <div className='whitespace-nowrap text-[10px] font-medium tracking-wider uppercase text-muted-foreground'>
        {spec.bucket}
      </div>
      <div
        data-callout-label-anchor
        className={cn('flex flex-wrap gap-1', spec.side === 'left' ? 'lg:justify-end' : 'lg:justify-start')}
      >
        {spec.tokens.map((token) => (
          <code
            key={token}
            className='whitespace-nowrap rounded-(--radius) border border-border bg-card px-2 py-0.5 font-mono text-[11px] leading-4 text-foreground shadow-xs'
          >
            {token}
          </code>
        ))}
      </div>
    </div>
  )
}

function AccountAccessThemeLayer({
  mode,
  comparisonOverlay = false
}: {
  mode: 'light' | 'dark'
  comparisonOverlay?: boolean
}) {
  const diagramRef = useRef<HTMLDivElement>(null)
  const measured = useFlexibleCallouts(diagramRef, mode)

  return (
    <div
      ref={diagramRef}
      className={cn(
        mode === 'dark' && 'dark',
        'relative w-full bg-canvas px-4 pt-14 pb-8 text-foreground sm:px-8 sm:pt-16 sm:pb-12',
        comparisonOverlay && 'lg:absolute lg:inset-0 lg:z-10 lg:[clip-path:inset(0_0_0_50%)]'
      )}
      style={{
        ...(mode === 'light' ? LIGHT_PREVIEW_STYLE : undefined),
        backgroundImage: 'radial-gradient(circle, var(--border) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
        colorScheme: mode
      }}
    >
      <svg className='pointer-events-none absolute inset-0 z-10 hidden size-full lg:block' aria-hidden='true'>
        {CALLOUTS.map((spec) => {
          const item = measured[spec.id]
          if (!item) return null
          return (
            <g key={spec.id}>
              <polyline
                points={`${item.anchorX},${item.anchorY} ${item.elbowX},${item.elbowY} ${item.shelfX},${item.labelY}`}
                fill='none'
                stroke='var(--border-strong)'
                strokeWidth='1'
              />
              <circle
                cx={item.anchorX}
                cy={item.anchorY}
                r='3'
                fill='var(--foreground)'
                stroke='var(--card)'
                strokeWidth='1.5'
              />
            </g>
          )
        })}
      </svg>

      <div className='hidden lg:block'>
        {CALLOUTS.map((spec) => {
          const item = measured[spec.id]
          return (
            <div
              key={spec.id}
              className='absolute z-10'
              style={{
                top: item?.labelTop,
                left: item?.leftPos,
                right: item?.rightPos,
                visibility: item ? 'visible' : 'hidden'
              }}
            >
              <CalloutLabel spec={spec} />
            </div>
          )
        })}
      </div>

      <div className='relative z-0 mx-auto w-full max-w-sm'>
        <Card size='lg' data-callout-to='surface'>
          <CardHeader>
            <CardHeading>
              <div data-callout-to='text' className='w-fit'>
                <CardTitle>Account Access</CardTitle>
              </div>
            </CardHeading>
            <CardDescription>Update your credentials or re-authenticate.</CardDescription>
          </CardHeader>
          <CardContent className='flex flex-col gap-6'>
            <div data-callout-to='status'>
              <Alert variant='destructive'>
                <WarningCircleIcon className='size-5 shrink-0' aria-hidden='true' />
                <div className='grid w-full gap-1'>
                  <AlertTitle>Danger Zone</AlertTitle>
                  <AlertDescription>Archive account and remove catalog</AlertDescription>
                </div>
              </Alert>
            </div>
            <FieldRoot>
              <FieldLabel>Email Address</FieldLabel>
              <div data-callout-to='border' className='w-full'>
                <Input type='email' defaultValue='artist@studio.inc' />
              </div>
            </FieldRoot>
            <FieldRoot>
              <FieldLabel className='flex w-full justify-between'>
                Current Password{' '}
                <a href='#forgot' className='text-primary hover:text-primary/80'>
                  Forgot?
                </a>
              </FieldLabel>
              <Input type='password' defaultValue='password123' />
            </FieldRoot>
            <div data-callout-to='action'>
              <Button className='w-full'>
                <LockKeyIcon aria-hidden='true' /> Update Security
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className='mt-6 grid gap-3 border-t border-border pt-4 sm:grid-cols-2 lg:hidden'>
        {CALLOUTS.map((spec) => (
          <CalloutLabel key={spec.id} spec={spec} />
        ))}
      </div>
    </div>
  )
}

function UnifiedRoleSystemDiagram() {
  return (
    <figure
      className='relative isolate overflow-hidden rounded-(--radius) border border-neutral-200 text-foreground'
      aria-label='Account Access specimen comparing Light and Dark modes'
      aria-hidden='true'
      inert
    >
      <AccountAccessThemeLayer mode='light' />
      <AccountAccessThemeLayer mode='dark' comparisonOverlay />
      <span
        aria-hidden='true'
        className='pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-px -translate-x-1/2 bg-neutral-400 lg:block'
      />
    </figure>
  )
}

export function HowTokensWork({
  onOpenColorPage,
  onOpenTokenPicker
}: {
  onOpenColorPage: () => void
  onOpenTokenPicker: () => void
}) {
  return (
    <section
      className='w-full space-y-10 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
      aria-labelledby='how-tokens-work-heading'
    >
      <header className='max-w-3xl space-y-2'>
        <h2 id='how-tokens-work-heading' className='h3'>
          How tokens work
        </h2>
        <p className='font-sans text-base leading-6 text-muted-foreground'>
          Name every surface, text color, border, and status by its job in the interface so one design adapts cleanly
          across Light and Dark themes.
        </p>
      </header>

      <div className='space-y-10'>
        <article className='space-y-4' aria-labelledby='tokens-roles-heading'>
          <header className='max-w-3xl space-y-2'>
            <h3 id='tokens-roles-heading' className='h4'>
              1. One role system across Light &amp; Dark
            </h3>
            <p className='font-sans text-base leading-6 text-muted-foreground'>
              Instead of fixed hex colors, every element maps to a role bucket: surfaces, text and icons, borders, or
              actions and status. Compare both halves to see the same roles adapt across Light and Dark.
            </p>
          </header>
          <UnifiedRoleSystemDiagram />
        </article>

        <article className='space-y-4' aria-labelledby='tokens-naming-heading'>
          <header className='max-w-3xl space-y-2'>
            <h3 id='tokens-naming-heading' className='h4'>
              2. How to read a token name
            </h3>
            <p className='font-sans text-base leading-6 text-muted-foreground'>
              On this flight crew card, token names describe the role each value plays: <code>--card</code> sets the
              main surface, <code>--foreground</code> colors primary text, and <code>--muted-foreground</code> colors
              supporting text. <code>--card-nested</code> marks the QR panel, <code>--primary</code> and{' '}
              <code>--primary-foreground</code> pair the badge background with its text, while <code>--border</code>{' '}
              draws the dividers and edges.
            </p>
          </header>
          <FlightCrewTokenExample />
        </article>
      </div>

      <p className='text-sm text-muted-foreground'>
        For layering depth, contrast ratios, and color guidelines, see{' '}
        <button
          type='button'
          onClick={onOpenColorPage}
          className='cursor-pointer font-medium text-foreground underline underline-offset-2'
        >
          Color
        </button>
        , or use the{' '}
        <button
          type='button'
          onClick={onOpenTokenPicker}
          className='cursor-pointer font-medium text-foreground underline underline-offset-2'
        >
          Token Picker
        </button>{' '}
        for guided selection.
      </p>
    </section>
  )
}
