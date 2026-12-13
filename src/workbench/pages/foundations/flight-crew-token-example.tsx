import { useLayoutEffect, useRef, useState } from 'react'
import { FlightCrewProfileCard } from '@/workbench/shared/flight-crew-profile-card'

type CrewCallout = {
  id: string
  bucket: string
  tokens: readonly string[]
  side: 'left' | 'right'
}

const CREW_CALLOUTS: readonly CrewCallout[] = [
  { id: 'surface', bucket: 'Surface', tokens: ['--card'], side: 'right' },
  { id: 'foreground', bucket: 'Foreground', tokens: ['--foreground'], side: 'left' },
  { id: 'secondary', bucket: 'Supporting text', tokens: ['--muted-foreground'], side: 'left' },
  { id: 'nested', bucket: 'Nested surface', tokens: ['--card-nested'], side: 'right' },
  { id: 'badge', bucket: 'Badge text · background', tokens: ['--primary-foreground', '--primary'], side: 'right' },
  { id: 'border', bucket: 'Border', tokens: ['--border'], side: 'left' }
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

function useCrewCallouts(containerRef: React.RefObject<HTMLDivElement | null>) {
  const [measured, setMeasured] = useState<Record<string, MeasuredCallout>>({})

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return

    let frameId = 0
    let cancelled = false

    const measureNow = () => {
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
        spec: CrewCallout
        anchorX: number
        y: number
        width: number
        height: number
        labelAnchorOffset: number
      }> = []

      for (const spec of CREW_CALLOUTS) {
        const toEl = container.querySelector<HTMLElement>(`[data-callout-to='${spec.id}']`)
        if (!toEl) continue
        const marker = container.querySelector<HTMLElement>(`[data-callout-marker='${spec.id}']`)
        const label = container.querySelector<HTMLElement>(`[data-callout-label='${spec.id}']`)
        const labelAnchor = label?.querySelector<HTMLElement>('[data-callout-label-anchor]')
        if (!label || !labelAnchor) continue

        const target = (marker ?? toEl).getBoundingClientRect()
        const labelRect = label.getBoundingClientRect()
        const anchorRect = labelAnchor.getBoundingClientRect()
        pending.push({
          spec,
          anchorX: target.left + target.width / 2 - originX,
          y: target.top + target.height / 2 - originY,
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
              old.shelfX === item.shelfX &&
              old.anchorX === item.anchorX
            )
          })
        ) {
          return previous
        }
        return next
      })
    }

    const measure = () => {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        frameId = 0
        if (!cancelled) measureNow()
      })
    }

    measureNow()
    void document.fonts?.ready.then(() => {
      if (!cancelled) measure()
    })

    const cardEl = container.querySelector<HTMLElement>("[data-callout-to='surface']")
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    observer?.observe(container)
    if (cardEl) observer?.observe(cardEl)
    for (const spec of CREW_CALLOUTS) {
      const target = container.querySelector<HTMLElement>(`[data-callout-marker='${spec.id}']`)
      const label = container.querySelector<HTMLElement>(`[data-callout-label='${spec.id}']`)
      if (target) observer?.observe(target)
      if (label) observer?.observe(label)
    }
    window.addEventListener('resize', measure)
    return () => {
      cancelled = true
      if (frameId) cancelAnimationFrame(frameId)
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [containerRef])

  return measured
}

function CrewCalloutLabel({ spec }: { spec: CrewCallout }) {
  return (
    <div data-callout-label={spec.id} className={spec.side === 'left' ? 'space-y-1 text-right' : 'space-y-1 text-left'}>
      <div className='whitespace-nowrap text-[10px] font-medium tracking-wider uppercase text-muted-foreground'>
        {spec.bucket}
      </div>
      <div
        data-callout-label-anchor
        className={
          spec.side === 'left'
            ? 'flex flex-wrap justify-end gap-1 2xl:flex-nowrap'
            : 'flex flex-wrap justify-start gap-1 2xl:flex-nowrap'
        }
      >
        {spec.tokens.map((token) => (
          <code
            key={token}
            className='whitespace-nowrap rounded-(--radius) border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] leading-4 text-foreground shadow-xs'
          >
            {token}
          </code>
        ))}
      </div>
    </div>
  )
}

export function FlightCrewTokenExample() {
  const exampleRef = useRef<HTMLDivElement>(null)
  const measured = useCrewCallouts(exampleRef)

  return (
    <figure
      ref={exampleRef}
      className='relative overflow-hidden rounded-(--radius) border border-border bg-canvas px-4 pt-14 pb-8 text-foreground sm:px-8 sm:pt-16 sm:pb-12'
      style={{
        backgroundImage: 'radial-gradient(circle, var(--border) 1px, transparent 1px)',
        backgroundSize: '18px 18px'
      }}
      aria-label='Flight crew profile token anatomy'
    >
      <svg className='pointer-events-none absolute inset-0 z-10 hidden size-full 2xl:block' aria-hidden='true'>
        {CREW_CALLOUTS.map((spec) => {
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

      <div className='hidden 2xl:block'>
        {CREW_CALLOUTS.map((spec) => {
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
              <CrewCalloutLabel spec={spec} />
            </div>
          )
        })}
      </div>

      <div className='relative z-0 mx-auto flex min-h-[36rem] w-full max-w-6xl items-center justify-center'>
        <div className='w-full max-w-md transform-3d' style={{ transform: 'rotateX(52deg) rotateZ(-24deg)' }}>
          <FlightCrewProfileCard />
        </div>
      </div>

      <div className='mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2 2xl:hidden'>
        {CREW_CALLOUTS.map((spec) => (
          <CrewCalloutLabel key={spec.id} spec={spec} />
        ))}
      </div>
    </figure>
  )
}
