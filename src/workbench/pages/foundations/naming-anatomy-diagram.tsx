import { useLayoutEffect, useRef, useState } from 'react'
import { MoonIcon, PaperPlaneTiltIcon, SunIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import { LIGHT_PREVIEW_STYLE } from './tokens-shared'

type LayerCallout = {
  id: string
  label: string
  tokens: readonly string[]
  side: 'left' | 'right'
}

const LAYER_CALLOUTS: LayerCallout[] = [
  { id: 'icon', label: 'Icon & label (-foreground)', tokens: ['--primary-foreground'], side: 'left' },
  { id: 'card', label: 'Parent surface', tokens: ['--card'], side: 'left' },
  { id: 'surface', label: 'Button surface (base)', tokens: ['--primary'], side: 'right' },
  { id: 'focus', label: 'Focus ring (state)', tokens: ['--ring'], side: 'right' }
]

type MeasuredLine = { id: string; y: number; leftPos?: number; rightPos?: number; x1: number; x2: number }

function useLayerLines(containerRef: React.RefObject<HTMLDivElement | null>, depKey: string) {
  const [measured, setMeasured] = useState<Record<string, MeasuredLine>>({})

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return

    const measure = () => {
      const box = container.getBoundingClientRect()
      const stageEl = container.querySelector<HTMLElement>("[data-anatomy-stage='true']")
      if (box.width === 0 || !stageEl) return

      const stage = stageEl.getBoundingClientRect()
      const originX = box.left + container.clientLeft
      const originY = box.top + container.clientTop
      const gap = 36
      const next: Record<string, MeasuredLine> = {}

      for (const spec of LAYER_CALLOUTS) {
        const toEl = container.querySelector<HTMLElement>(`[data-layer-to='${spec.id}']`)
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

    const stageEl = container.querySelector<HTMLElement>("[data-anatomy-stage='true']")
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

function LayerTag({ spec }: { spec: LayerCallout }) {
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

export function NamingAnatomyDiagram() {
  const [previewMode, setPreviewMode] = useState<'light' | 'dark'>('light')
  const diagramRef = useRef<HTMLDivElement>(null)
  const measured = useLayerLines(diagramRef, previewMode)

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
      aria-label='3D exploded Button anatomy showing token naming layers'
    >
      <div className='absolute top-3 right-3 z-20'>
        <ToggleGroup
          variant='segmented'
          multiple={false}
          aria-label='Preview button anatomy theme'
          className='shadow-xs'
          size='icon'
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
        {LAYER_CALLOUTS.map((spec) => {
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
        {LAYER_CALLOUTS.map((spec) => {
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
              <LayerTag spec={spec} />
            </div>
          )
        })}
      </div>

      {/* Center 3D exploded Button stack */}
      <div className='relative z-0 mx-auto flex min-h-80 w-full max-w-sm items-center justify-center'>
        <div
          data-anatomy-stage='true'
          className='relative h-80 w-72 transform-3d'
          style={{ transform: 'rotateX(52deg) rotateZ(-24deg)' }}
        >
          {/* Bottom layer: Parent card surface (--card) */}
          <div className='absolute -inset-x-2 bottom-0 h-82 rounded-(--radius) border border-border bg-card shadow-sm'>
            <span
              data-layer-to='card'
              className='pointer-events-none absolute top-1/2 left-4 size-1 -translate-y-1/2'
            />
          </div>

          {/* Middle layer: Real Button (--primary + --primary-foreground) */}
          <div className='pointer-events-none absolute inset-x-4 bottom-48 flex h-12 items-center justify-center'>
            <Button size='lg' tabIndex={-1} className='relative h-12 w-full shadow-lg'>
              <span data-layer-to='icon' className='inline-flex items-center'>
                <PaperPlaneTiltIcon aria-hidden='true' />
              </span>
              <span>Launch mission</span>
              <span
                data-layer-to='surface'
                className='pointer-events-none absolute top-1/2 right-4 size-1 -translate-y-1/2'
              />
            </Button>
          </div>

          {/* Top layer: Focus ring outline (--ring) */}
          <div className='absolute inset-x-3 bottom-47 h-14 rounded-(--radius) border-2 border-ring shadow-xs'>
            <span
              data-layer-to='focus'
              className='pointer-events-none absolute top-1/2 right-0 size-1 -translate-y-1/2'
            />
          </div>
        </div>
      </div>

      <div className='mt-6 grid gap-3 border-t border-border pt-4 sm:grid-cols-2 lg:hidden'>
        {LAYER_CALLOUTS.map((spec) => (
          <LayerTag key={spec.id} spec={spec} />
        ))}
      </div>
    </figure>
  )
}
