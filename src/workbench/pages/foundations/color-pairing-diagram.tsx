import { useLayoutEffect, useRef, useState } from 'react'
import { MoonIcon, SunIcon } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardHeading, CardTitle, CardToolbar } from '@/components/ui/card'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import { LIGHT_PREVIEW_STYLE } from './tokens-shared'

type PairCallout = {
  id: string
  label: string
  tokens: readonly string[]
  side: 'left' | 'right'
}

const PAIR_CALLOUTS: PairCallout[] = [
  { id: 'large-heading', label: 'Large text (>= 3:1)', tokens: ['--card-foreground', '--card'], side: 'left' },
  { id: 'brand-pair', label: 'Brand pair (>= 4.5:1)', tokens: ['--primary-foreground', '--primary'], side: 'left' },
  { id: 'surface-border', label: 'Surface & border (>= 3:1)', tokens: ['--border-strong', '--card'], side: 'left' },
  { id: 'badge-pair', label: 'Subtle badge (>= 4.5:1)', tokens: ['--primary', '--primary/10'], side: 'right' },
  { id: 'graphic-grid', label: 'Graphic & UI (>= 3:1)', tokens: ['--primary', '--card'], side: 'right' },
  { id: 'small-text', label: 'Small text (>= 4.5:1)', tokens: ['--muted-foreground', '--card'], side: 'right' }
]

type MeasuredLine = { id: string; y: number; leftPos?: number; rightPos?: number; x1: number; x2: number }

function usePairingLines(containerRef: React.RefObject<HTMLDivElement | null>, depKey: string) {
  const [measured, setMeasured] = useState<Record<string, MeasuredLine>>({})

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return

    const measure = () => {
      const box = container.getBoundingClientRect()
      const stageEl = container.querySelector<HTMLElement>("[data-pairing-stage='true']")
      if (box.width === 0 || !stageEl) return

      const stage = stageEl.getBoundingClientRect()
      const originX = box.left + container.clientLeft
      const originY = box.top + container.clientTop
      const gap = 28
      const next: Record<string, MeasuredLine> = {}

      for (const spec of PAIR_CALLOUTS) {
        const toEl = container.querySelector<HTMLElement>(`[data-pair-to='${spec.id}']`)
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

    const stageEl = container.querySelector<HTMLElement>("[data-pairing-stage='true']")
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

function PairTag({ spec }: { spec: PairCallout }) {
  return (
    <div className={cn('space-y-1', spec.side === 'left' ? 'lg:text-right' : 'lg:text-left')}>
      <div className='whitespace-nowrap text-[10px] font-medium tracking-wider uppercase text-muted-foreground'>
        {spec.label}
      </div>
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

export function ColorPairingDiagram() {
  const [previewMode, setPreviewMode] = useState<'light' | 'dark'>('dark')
  const diagramRef = useRef<HTMLDivElement>(null)
  const measured = usePairingLines(diagramRef, previewMode)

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
      aria-label='3D showcase card annotated with WCAG contrast pairings'
    >
      <div className='absolute top-3 right-3 z-20'>
        <ToggleGroup
          variant='segmented'
          multiple={false}
          size='icon'
          aria-label='Preview color pairing theme'
          className='shadow-xs'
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
        {PAIR_CALLOUTS.map((spec) => {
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
        {PAIR_CALLOUTS.map((spec) => {
          const item = measured[spec.id]
          if (!item) return null
          return (
            <div
              key={spec.id}
              className='absolute z-10 -translate-y-[calc(100%-11px)]'
              style={{
                top: item.y,
                left: item.leftPos,
                right: item.rightPos
              }}
            >
              <PairTag spec={spec} />
            </div>
          )
        })}
      </div>

      <div className='relative z-0 mx-auto flex min-h-88 w-full max-w-2xl items-center justify-center py-6'>
        <div
          data-pairing-stage='true'
          className='w-full max-w-xl transform-3d'
          style={{ transform: 'rotateX(28deg) rotateZ(-14deg)' }}
        >
          <Card as='div' className='relative gap-0! p-0! shadow-lg'>
            <CardHeader className='p-5 sm:p-6'>
              <p className='text-xs sub-heading'>Mission studio</p>
              <CardHeading>
                <CardTitle size='h2' className='line-clamp-none'>
                  <span data-pair-to='large-heading'>Plan with clarity</span>
                </CardTitle>
                <CardToolbar aria-label='Design principle'>
                  <span data-pair-to='badge-pair' className='inline-flex'>
                    <Badge status='processing' count='Design Principle' />
                  </span>
                </CardToolbar>
              </CardHeading>
            </CardHeader>
            <CardContent className='p-0!'>
              <div className='grid grid-cols-1 sm:grid-cols-3'>
                <div className='relative flex flex-col justify-between gap-6 bg-primary p-5 text-primary-foreground [clip-path:polygon(0_0,100%_0,100%_calc(100%-8px),calc(100%-8px)_100%,0_100%)]'>
                  <span data-pair-to='brand-pair' className='pointer-events-none absolute top-11 left-3 size-1' />
                  <div className='flex flex-col gap-3'>
                    <span className='text-xs sub-heading text-primary-foreground'>01. Grid</span>
                    <p className='text-6xl heading tabular-nums'>03</p>
                  </div>
                  <span className='mt-auto text-xs leading-5'>
                    A clear route, <br /> at a glance.
                  </span>
                </div>
                <div className='relative flex flex-col justify-between gap-6 border-border p-5 sm:border-t'>
                  <span data-pair-to='surface-border' className='pointer-events-none absolute bottom-0 left-0 size-1' />
                  <div className='flex flex-col gap-3'>
                    <span className='text-xs sub-heading text-muted-foreground'>02. Type</span>
                    <p className='h4'>Form follows function.</p>
                  </div>
                  <p className='mt-auto text-xs leading-5 text-muted-foreground'>
                    Every label <br /> gives the crew one useful signal.
                  </p>
                </div>
                <div className='relative flex flex-col justify-between gap-6 border-border p-5 sm:border-t sm:border-l'>
                  <div className='flex flex-col gap-3'>
                    <span className='text-xs sub-heading text-muted-foreground'>03. Accuracy</span>
                    <div data-pair-to='graphic-grid' className='grid w-fit grid-cols-7 gap-1.5' aria-hidden='true'>
                      {Array.from({ length: 35 }, (_, index) => (
                        <span key={index} className={index % 4 === 0 ? 'size-1.5 bg-primary' : 'size-1.5 bg-border'} />
                      ))}
                    </div>
                  </div>
                  <p data-pair-to='small-text' className='mt-auto text-xs leading-5 text-muted-foreground'>
                    A precise grid <br /> keeps decisions legible.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className='mt-6 grid gap-3 sm:grid-cols-2 lg:hidden'>
        {PAIR_CALLOUTS.map((spec) => (
          <div key={spec.id} className='rounded-(--radius) border border-border bg-card p-3'>
            <PairTag spec={spec} />
          </div>
        ))}
      </div>
    </figure>
  )
}
