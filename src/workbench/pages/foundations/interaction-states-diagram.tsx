import { useLayoutEffect, useRef, useState } from 'react'
import { MoonIcon, PaperPlaneTiltIcon, SunIcon } from '@phosphor-icons/react'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import { LIGHT_PREVIEW_STYLE } from './tokens-shared'

type StateCallout = {
  id: string
  state: string
  rule: string
  tokens: readonly string[]
  side: 'left' | 'right'
}

const STATE_CALLOUTS: StateCallout[] = [
  {
    id: 'disabled',
    state: 'Disabled',
    rule: 'Fades control to 50% opacity',
    tokens: ['opacity-50'],
    side: 'left'
  },
  {
    id: 'pressed',
    state: 'Pressed / Active',
    rule: 'Deepened tint or active brand fill',
    tokens: ['--primary', '--foreground/15'],
    side: 'right'
  },
  {
    id: 'focus',
    state: 'Focus ring',
    rule: '2px outline >= 3:1 contrast',
    tokens: ['--ring'],
    side: 'left'
  },
  {
    id: 'hover',
    state: 'Hover overlay',
    rule: '7% Light / 10% Dark translucent tint',
    tokens: ['--accent'],
    side: 'right'
  },
  {
    id: 'base',
    state: 'Base button',
    rule: 'Surface, 1px border & content',
    tokens: ['--card', '--border', '--foreground'],
    side: 'left'
  }
]

type MeasuredLine = { id: string; y: number; leftPos?: number; rightPos?: number; x1: number; x2: number }

function useStateLines(containerRef: React.RefObject<HTMLDivElement | null>, depKey: string) {
  const [measured, setMeasured] = useState<Record<string, MeasuredLine>>({})

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return

    const measure = () => {
      const box = container.getBoundingClientRect()
      const stageEl = container.querySelector<HTMLElement>("[data-states-stage='true']")
      if (box.width === 0 || !stageEl) return

      const stage = stageEl.getBoundingClientRect()
      const originX = box.left + container.clientLeft
      const originY = box.top + container.clientTop
      const gap = 28
      const next: Record<string, MeasuredLine> = {}

      for (const spec of STATE_CALLOUTS) {
        const toEl = container.querySelector<HTMLElement>(`[data-state-to='${spec.id}']`)
        if (!toEl) continue
        const to = toEl.getBoundingClientRect()
        const y = to.top + to.height / 2 - originY
        const targetX = to.left + to.width / 2 - originX

        if (spec.side === 'left') {
          const anchorRight = stage.left - originX - gap
          next[spec.id] = {
            id: spec.id,
            y,
            rightPos: container.clientWidth - anchorRight,
            x1: anchorRight,
            x2: targetX
          }
        } else {
          const anchorLeft = stage.right - originX + gap
          next[spec.id] = {
            id: spec.id,
            y,
            leftPos: anchorLeft,
            x1: anchorLeft,
            x2: targetX
          }
        }
      }
      setMeasured(next)
    }

    measure()
    const rafId = requestAnimationFrame(measure)
    let cancelled = false
    void document.fonts?.ready.then(() => {
      if (!cancelled) requestAnimationFrame(measure)
    })

    const stageEl = container.querySelector<HTMLElement>("[data-states-stage='true']")
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    observer?.observe(container)
    if (stageEl) observer?.observe(stageEl)
    window.addEventListener('resize', measure)
    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [containerRef, depKey])

  return measured
}

function StateTag({ spec }: { spec: StateCallout }) {
  return (
    <div className={cn('space-y-1', spec.side === 'left' ? 'lg:text-right' : 'lg:text-left')}>
      <div className='whitespace-nowrap text-[10px] font-medium tracking-wider uppercase text-foreground'>
        {spec.state}
      </div>
      <div className='whitespace-nowrap text-[11px] text-muted-foreground'>{spec.rule}</div>
      <div className={cn('flex flex-wrap gap-1', spec.side === 'left' ? 'lg:justify-end' : 'lg:justify-start')}>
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

const PLATE_TRANSFORM = { transform: 'perspective(900px) rotateX(55deg) rotateZ(-20deg)' } as const

export function InteractionStatesDiagram() {
  const [previewMode, setPreviewMode] = useState<'light' | 'dark'>('dark')
  const diagramRef = useRef<HTMLDivElement>(null)
  const measured = useStateLines(diagramRef, previewMode)

  return (
    <figure
      ref={diagramRef}
      className={cn(
        previewMode === 'dark' && 'dark',
        'relative overflow-hidden rounded-(--radius) border border-border bg-canvas px-4 pt-14 pb-10 text-foreground sm:px-8 sm:pt-16 sm:pb-14'
      )}
      style={{
        ...(previewMode === 'light' ? LIGHT_PREVIEW_STYLE : undefined),
        backgroundImage: 'radial-gradient(circle, var(--border) 1px, transparent 1px)',
        backgroundSize: '18px 18px'
      }}
      aria-label='Exploded 3D layers of a single Button illustrating interaction states'
    >
      <div className='absolute top-3 right-3 z-20'>
        <ToggleGroup
          variant='segmented'
          size='sm'
          multiple={false}
          aria-label='Preview interaction states theme'
          className='bg-card shadow-xs'
          value={[previewMode]}
          onValueChange={(values) => {
            const next = values[0] as 'light' | 'dark' | undefined
            if (next) setPreviewMode(next)
          }}
        >
          <Toggle value='light' aria-label='Light mode'>
            <SunIcon aria-hidden='true' />
          </Toggle>
          <Toggle value='dark' aria-label='Dark mode'>
            <MoonIcon aria-hidden='true' />
          </Toggle>
        </ToggleGroup>
      </div>

      <svg className='pointer-events-none absolute inset-0 z-10 hidden size-full lg:block' aria-hidden='true'>
        {STATE_CALLOUTS.map((spec) => {
          const item = measured[spec.id]
          if (!item) return null
          return (
            <g key={spec.id}>
              <line x1={item.x1} y1={item.y} x2={item.x2} y2={item.y} stroke='var(--border-strong)' strokeWidth='1' />
              <circle cx={item.x2} cy={item.y} r='3' fill='var(--foreground)' stroke='var(--card)' strokeWidth='1.5' />
            </g>
          )
        })}
      </svg>

      <div className='hidden lg:block'>
        {STATE_CALLOUTS.map((spec) => {
          const item = measured[spec.id]
          if (!item) return null
          return (
            <div
              key={spec.id}
              className='absolute z-10 -translate-y-1/2'
              style={{
                top: item.y,
                left: item.leftPos,
                right: item.rightPos
              }}
            >
              <StateTag spec={spec} />
            </div>
          )
        })}
      </div>

      {/* Straight vertical exploded stack of 1 Button (Bottom -> Top: Base Button, Hover, Pressed, Focus, Disabled) */}
      <div className='relative z-0 mx-auto flex w-full max-w-sm items-center justify-center py-4'>
        <div data-states-stage='true' className='relative flex w-64 flex-col items-center gap-8 py-2'>
          {/* Vertical dashed alignment guides */}
          <span
            aria-hidden='true'
            className='pointer-events-none absolute top-6 bottom-6 left-6 border-l border-dashed border-border-strong/50'
          />
          <span
            aria-hidden='true'
            className='pointer-events-none absolute top-6 right-6 bottom-6 border-r border-dashed border-border-strong/50'
          />

          {/* 1 (Top): Disabled modifier (50% opacity) */}
          <div className='relative flex h-12 w-56 items-center justify-center'>
            <div
              style={PLATE_TRANSFORM}
              className='relative flex h-12 w-full items-center justify-center gap-2 rounded-(--radius) border border-dashed border-border-strong bg-card/60 px-4 text-sm font-medium text-foreground opacity-50'
            >
              <span data-state-to='disabled' className='pointer-events-none absolute top-1/2 left-3 size-1' />
              <PaperPlaneTiltIcon aria-hidden='true' />
              <span>Launch mission</span>
            </div>
          </div>

          {/* 2: Pressed / Active */}
          <div className='relative flex h-12 w-56 items-center justify-center'>
            <div
              style={PLATE_TRANSFORM}
              className='relative h-12 w-full rounded-(--radius) border border-primary/50 bg-primary/25 shadow-sm'
            >
              <span data-state-to='pressed' className='pointer-events-none absolute top-1/2 right-3 size-1' />
            </div>
          </div>

          {/* 3: Focus ring outline (above Hover) */}
          <div className='relative flex h-12 w-56 items-center justify-center'>
            <div
              style={PLATE_TRANSFORM}
              className='relative h-13 w-[calc(100%+8px)] rounded-(--radius) border-2 border-ring'
            >
              <span data-state-to='focus' className='pointer-events-none absolute top-1/2 left-0 size-1' />
            </div>
          </div>

          {/* 4: Hover overlay */}
          <div className='relative flex h-12 w-56 items-center justify-center'>
            <div
              style={PLATE_TRANSFORM}
              className='relative h-12 w-full rounded-(--radius) border border-dashed border-border-strong/70 bg-accent shadow-xs'
            >
              <span data-state-to='hover' className='pointer-events-none absolute top-1/2 right-3 size-1' />
            </div>
          </div>

          {/* 5 (Bottom): Base Button (leading icon + Launch mission) */}
          <div className='relative flex h-12 w-56 items-center justify-center'>
            <div
              style={PLATE_TRANSFORM}
              className='relative flex h-12 w-full items-center justify-center gap-2 rounded-(--radius) border border-border bg-card px-4 text-sm font-medium text-foreground shadow-sm'
            >
              <span data-state-to='base' className='pointer-events-none absolute top-1/2 left-3 size-1' />
              <PaperPlaneTiltIcon aria-hidden='true' />
              <span>Launch mission</span>
            </div>
          </div>
        </div>
      </div>

      <div className='mt-6 grid gap-3 sm:grid-cols-2 lg:hidden'>
        {STATE_CALLOUTS.map((spec) => (
          <div key={spec.id} className='rounded-(--radius) border border-border bg-card p-3'>
            <StateTag spec={spec} />
          </div>
        ))}
      </div>
    </figure>
  )
}
