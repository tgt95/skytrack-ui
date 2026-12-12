import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { ArrowCircleDownIcon } from '@phosphor-icons/react'
import packageJsonRaw from '@root/package.json?raw'
import { Button } from '@/components/ui/button'
import { createDroneBlueprintStage, type BlueprintThemeColors, type DroneBlueprintStage } from './drone-blueprint-scene'
import TechText from './TechText'
import type { ProjectedCallout } from './fpv-drone-blueprint-data'

const SKYTRACK_UI_VERSION = (() => {
  const parsed: unknown = JSON.parse(packageJsonRaw)
  if (parsed && typeof parsed === 'object' && 'version' in parsed && typeof parsed.version === 'string') {
    return `v${parsed.version}`
  }
  return ''
})()

export interface DroneBlueprintHeroProps {
  dark: boolean
  componentCount: number
  onBrowseCatalog: () => void
  onOpenShowcase: () => void
}

interface TechTextLayout {
  fontFamily: string
  fontSize: number
  fontWeight: number
  letterSpacing: number
  lineHeight: number
  lines: string[]
}

const EMPTY_TECH_TEXT_LAYOUT: TechTextLayout = {
  fontFamily: '',
  fontSize: 0,
  fontWeight: 600,
  letterSpacing: 0,
  lineHeight: 0,
  lines: []
}

function measureTechText(element: HTMLElement): TechTextLayout {
  const style = getComputedStyle(element)
  const fontSize = Number.parseFloat(style.fontSize)
  const lineHeight = Number.parseFloat(style.lineHeight) || fontSize * 1.2
  const lines = new Map<number, string>()
  const range = document.createRange()
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode()

  while (node) {
    const textNode = node as Text
    for (let offset = 0; offset < textNode.length;) {
      const codePoint = textNode.textContent?.codePointAt(offset)
      if (codePoint === undefined) break
      const character = String.fromCodePoint(codePoint)
      range.setStart(textNode, offset)
      range.setEnd(textNode, offset + character.length)
      const characterBounds = range.getBoundingClientRect()
      if (characterBounds.height > 0) {
        const top = Math.round(characterBounds.top * 10) / 10
        lines.set(top, `${lines.get(top) ?? ''}${character}`)
      }
      offset += character.length
    }
    node = walker.nextNode()
  }

  return {
    fontFamily: style.fontFamily,
    fontSize,
    fontWeight: Number.parseFloat(style.fontWeight) || 600,
    letterSpacing: style.letterSpacing === 'normal' ? 0 : Number.parseFloat(style.letterSpacing) / fontSize,
    lineHeight,
    lines: [...lines.values()].map((line) => line.trim()).filter(Boolean)
  }
}

function resolveSkytrackTheme(el: HTMLElement): BlueprintThemeColors {
  const styles = getComputedStyle(el)
  const bgRaw = styles.getPropertyValue('--canvas').trim() || styles.backgroundColor
  const borderRaw = styles.getPropertyValue('--muted-foreground').trim()

  const canvas = document.createElement('canvas')
  canvas.width = 1
  canvas.height = 1
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) {
    return { fillHex: bgRaw, strokeHex: borderRaw, guideHex: borderRaw }
  }

  const sampleRgb = (draw: () => void) => {
    ctx.clearRect(0, 0, 1, 1)
    draw()
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
    return `rgb(${r}, ${g}, ${b})`
  }

  const fillHex = sampleRgb(() => {
    ctx.fillStyle = bgRaw
    ctx.fillRect(0, 0, 1, 1)
  })
  const strokeHex = sampleRgb(() => {
    ctx.fillStyle = bgRaw
    ctx.fillRect(0, 0, 1, 1)
    ctx.fillStyle = borderRaw
    ctx.fillRect(0, 0, 1, 1)
  })

  return { fillHex, strokeHex, guideHex: strokeHex }
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

export function DroneBlueprintHero({ dark, componentCount, onBrowseCatalog, onOpenShowcase }: DroneBlueprintHeroProps) {
  const trackRef = useRef<HTMLElement>(null)
  const canvasHostRef = useRef<HTMLDivElement>(null)
  const crosshairSvgRef = useRef<SVGSVGElement>(null)
  const crosshairHorizontalRef = useRef<SVGPathElement>(null)
  const crosshairVerticalRef = useRef<SVGPathElement>(null)
  const crosshairBracketsRef = useRef<SVGPathElement>(null)
  const crosshairCenterRef = useRef<SVGCircleElement>(null)
  const crosshairCenterDotRef = useRef<SVGCircleElement>(null)
  const techTextRef = useRef<HTMLSpanElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<DroneBlueprintStage | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  const [ready, setReady] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [explodePct, setExplodePct] = useState(reducedMotion ? 55 : 0)
  const [callouts, setCallouts] = useState<ProjectedCallout[]>([])
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 })
  const [crosshairVisible, setCrosshairVisible] = useState(false)
  const [crosshairLocked, setCrosshairLocked] = useState(false)
  const [techTextHovered, setTechTextHovered] = useState(false)
  const [techTextLayout, setTechTextLayout] = useState(EMPTY_TECH_TEXT_LAYOUT)

  const targetExplodeRef = useRef(reducedMotion ? 0.55 : 0)
  const currentExplodeRef = useRef(reducedMotion ? 0.55 : 0)
  const darkRef = useRef(dark)
  darkRef.current = dark

  useEffect(() => {
    const element = techTextRef.current
    if (!element) return

    let frame = 0
    const measure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setTechTextLayout(measureTechText(element)))
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    measure()
    void document.fonts?.ready.then(measure)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const host = canvasHostRef.current
    if (!host) return

    const controller = new AbortController()
    let rafId = 0
    let disposed = false
    let needsRender = true
    let inView = true
    let lastPct = -1
    let lastCalloutSig = ''

    const computeScrollTarget = () => {
      if (reducedMotion) return 0.55
      const track = trackRef.current
      if (!track) return 0
      const rect = track.getBoundingClientRect()
      const headerHeight = 56
      const scrollable = Math.max(1, track.offsetHeight - (window.innerHeight - headerHeight))
      const progressed = headerHeight - rect.top
      return Math.min(1, Math.max(0, progressed / scrollable))
    }

    let lastFrameTime = performance.now()

    const tick = (now: number) => {
      rafId = 0
      const stage = stageRef.current
      if (disposed || !stage || !inView) return

      const dt = Math.min(0.1, Math.max(0.001, (now - lastFrameTime) / 1000))
      lastFrameTime = now
      const alpha = 1 - Math.exp(-8.5 * dt)

      const target = targetExplodeRef.current
      const prev = currentExplodeRef.current
      const diff = target - prev
      const next = Math.abs(diff) < 0.0005 ? target : prev + diff * alpha

      if (needsRender || Math.abs(next - prev) > 0.0001) {
        currentExplodeRef.current = next
        stage.setExplodeFactor(next)
        stage.render(0)
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${next})`
        }

        const pct = Math.round(next * 100)
        if (pct !== lastPct) {
          lastPct = pct
          setExplodePct(pct)
        }

        const w = host.clientWidth
        const h = host.clientHeight
        const nextCallouts = next > 0.1 ? stage.computeCallouts(w, h) : []
        const sig = nextCallouts.map((c) => `${c.id}:${Math.round(c.anchorX)}:${Math.round(c.labelY)}`).join('|')
        if (sig !== lastCalloutSig) {
          lastCalloutSig = sig
          setViewportSize((v) => (v.width === w && v.height === h ? v : { width: w, height: h }))
          setCallouts(nextCallouts)
        }
        needsRender = false
      }

      if (Math.abs(target - currentExplodeRef.current) >= 0.0005) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const scheduleTick = () => {
      if (!disposed && !rafId && stageRef.current && inView) {
        lastFrameTime = performance.now()
        rafId = requestAnimationFrame(tick)
      }
    }

    const onScroll = () => {
      targetExplodeRef.current = computeScrollTarget()
      needsRender = true
      scheduleTick()
    }

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry || !stageRef.current) return
      const { width, height } = entry.contentRect
      if (width < 4 || height < 4) return
      stageRef.current.resize(width, height)
      setViewportSize({ width: Math.round(width), height: Math.round(height) })
      needsRender = true
      scheduleTick()
    })
    resizeObserver.observe(host)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true
        if (inView) {
          needsRender = true
          scheduleTick()
        }
      },
      { threshold: 0.01 }
    )
    if (trackRef.current) intersectionObserver.observe(trackRef.current)

    window.addEventListener('scroll', onScroll, { passive: true })

    const themeHost = trackRef.current ?? host
    createDroneBlueprintStage(host, resolveSkytrackTheme(themeHost), controller.signal)
      .then((stage) => {
        if (disposed) {
          stage.dispose()
          return
        }
        stageRef.current = stage
        targetExplodeRef.current = computeScrollTarget()
        currentExplodeRef.current = targetExplodeRef.current
        setExplodePct(Math.round(targetExplodeRef.current * 100))
        setReady(true)
        needsRender = true
        scheduleTick()
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setErrorMsg(err instanceof Error ? err.message : 'Unable to load 3D blueprint')
      })

    return () => {
      disposed = true
      controller.abort()
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      stageRef.current?.dispose()
      stageRef.current = null
    }
  }, [reducedMotion])

  useEffect(() => {
    const syncTheme = () => {
      const stage = stageRef.current
      const host = trackRef.current ?? canvasHostRef.current
      if (!stage || !host) return
      stage.setTheme(resolveSkytrackTheme(host))
      stage.render(0)
    }
    const frame = requestAnimationFrame(syncTheme)
    const observer = new MutationObserver(syncTheme)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [dark, ready])

  const calloutOpacity = Math.min(1, Math.max(0, (explodePct - 10) / 25))

  const handleCrosshairMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return

    const rect = event.currentTarget.getBoundingClientRect()
    const actionTarget = event.target instanceof Element ? event.target.closest('button, a, [role="button"]') : null
    const isLocked = Boolean(actionTarget)
    const actionRect = actionTarget?.getBoundingClientRect()
    const bracketPadding = 6
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const bracketOuter = 24
    const bracketArm = 9
    const left = actionRect ? actionRect.left - rect.left - bracketPadding : x - bracketOuter
    const right = actionRect ? actionRect.right - rect.left + bracketPadding : x + bracketOuter
    const top = actionRect ? actionRect.top - rect.top - bracketPadding : y - bracketOuter
    const bottom = actionRect ? actionRect.bottom - rect.top + bracketPadding : y + bracketOuter
    const axisLeft = actionRect ? left : x - 10
    const axisRight = actionRect ? right : x + 10
    const axisTop = actionRect ? top : y - 10
    const axisBottom = actionRect ? bottom : y + 10
    const horizontalGapStart = Math.max(0, axisLeft)
    const horizontalGapEnd = Math.min(rect.width, axisRight)
    const verticalGapStart = Math.max(0, axisTop)
    const verticalGapEnd = Math.min(rect.height, axisBottom)
    const bracketPath = [
      `M ${left} ${top + bracketArm} V ${top} H ${left + bracketArm}`,
      `M ${right - bracketArm} ${top} H ${right} V ${top + bracketArm}`,
      `M ${right} ${bottom - bracketArm} V ${bottom} H ${right - bracketArm}`,
      `M ${left + bracketArm} ${bottom} H ${left} V ${bottom - bracketArm}`
    ].join(' ')
    const horizontalTicks = Array.from({ length: Math.floor(rect.width / 32) }, (_, index) => {
      const tickX = (index + 1) * 32
      if (tickX >= axisLeft && tickX <= axisRight) return ''
      const tickHalfHeight = (index + 1) % 3 === 0 ? 6 : 3
      return `M ${tickX} ${y - tickHalfHeight} V ${y + tickHalfHeight}`
    }).join(' ')
    const verticalTicks = Array.from({ length: Math.floor(rect.height / 32) }, (_, index) => {
      const tickY = (index + 1) * 32
      if (tickY >= axisTop && tickY <= axisBottom) return ''
      const tickHalfWidth = (index + 1) % 3 === 0 ? 6 : 3
      return `M ${x - tickHalfWidth} ${tickY} H ${x + tickHalfWidth}`
    }).join(' ')

    crosshairSvgRef.current?.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`)
    crosshairHorizontalRef.current?.setAttribute(
      'd',
      `M 0 ${y} H ${horizontalGapStart} M ${horizontalGapEnd} ${y} H ${rect.width} ${horizontalTicks}`
    )
    crosshairVerticalRef.current?.setAttribute(
      'd',
      `M ${x} 0 V ${verticalGapStart} M ${x} ${verticalGapEnd} V ${rect.height} ${verticalTicks}`
    )
    crosshairBracketsRef.current?.setAttribute('d', bracketPath)
    crosshairCenterRef.current?.setAttribute('cx', String(x))
    crosshairCenterRef.current?.setAttribute('cy', String(y))
    crosshairCenterDotRef.current?.setAttribute('cx', String(x))
    crosshairCenterDotRef.current?.setAttribute('cy', String(y))
    setCrosshairVisible(true)
    setCrosshairLocked(isLocked)
  }

  const handleCrosshairLeave = () => {
    setCrosshairVisible(false)
    setCrosshairLocked(false)
  }

  return (
    <section
      ref={trackRef}
      aria-label='SkyTrack UI Interactive Blueprint Hero'
      className={reducedMotion ? 'relative w-full min-h-[540px]' : 'relative w-full h-[220vh]'}
    >
      <div
        className='sticky top-14 grid h-[calc(100vh-3.5rem)] min-h-[560px] w-full grid-cols-1 cursor-none overflow-hidden border-b border-border [&_*]:cursor-none lg:grid-cols-[minmax(360px,48%)_1fr]'
        onPointerMove={handleCrosshairMove}
        onPointerLeave={handleCrosshairLeave}
      >
        <div
          aria-hidden='true'
          className={`pointer-events-none absolute inset-0 z-30 overflow-hidden ${reducedMotion ? '' : 'transition-opacity duration-150'} ${crosshairVisible ? 'opacity-100' : 'opacity-0'}`}
        >
          <svg ref={crosshairSvgRef} className='absolute size-full' viewBox='0 0 1 1' preserveAspectRatio='none'>
            <g
              fill='none'
              stroke='var(--foreground)'
              strokeOpacity='0.5'
              strokeWidth='0.75'
              vectorEffect='non-scaling-stroke'
            >
              <path ref={crosshairHorizontalRef} />
              <path ref={crosshairVerticalRef} />
            </g>
            <g
              fill='none'
              stroke='var(--foreground)'
              strokeOpacity='0.88'
              strokeWidth='1.25'
              style={{
                opacity: crosshairLocked ? 1 : 0,
                transform: crosshairLocked ? 'scale(1)' : 'scale(1.22)',
                transformBox: 'fill-box',
                transformOrigin: 'center',
                transition: reducedMotion
                  ? 'none'
                  : 'opacity 180ms ease-out, transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1)'
              }}
            >
              <path ref={crosshairBracketsRef} />
            </g>
            <g
              fill='none'
              stroke='var(--foreground)'
              strokeOpacity='0.5'
              strokeWidth='0.75'
              style={{
                opacity: crosshairLocked || techTextHovered ? 0 : 1,
                transition: reducedMotion ? 'none' : 'opacity 140ms ease-out'
              }}
            >
              <circle ref={crosshairCenterRef} r='9' />
              <circle ref={crosshairCenterDotRef} r='1.5' fill='var(--foreground)' />
            </g>
          </svg>
        </div>

        <div className='relative z-20 flex flex-col justify-between overflow-visible border-b border-border bg-background p-8 sm:pl-16 sm:p-12 lg:border-r lg:border-b-0'>
          <div
            aria-hidden='true'
            className='pointer-events-none absolute top-0 -right-px hidden h-10 w-10 border-b border-l border-border bg-canvas lg:block'
          >
            <span className='absolute -bottom-0.5 -left-0.5 size-1 bg-foreground' />
          </div>
          <div
            aria-hidden='true'
            className='pointer-events-none absolute -right-px bottom-0 hidden h-10 w-10 border-t border-l border-border bg-canvas lg:block'
          >
            <span className='absolute -top-0.5 -left-0.5 size-1 bg-foreground' />
          </div>

          <div className='flex items-center justify-between gap-4 lg:pr-8'>
            <div className='text-xs sub-heading'>{SKYTRACK_UI_VERSION}</div>
            <span className='text-xs sub-heading'>{componentCount} COMPONENTS</span>
          </div>

          <div className='my-auto space-y-8 py-6'>
            <div className='relative min-h-16 select-none sm:min-h-20'>
              {/* <div className='h3 leading-tight relative z-1'>Design system</div> */}
              <div
                aria-hidden='true'
                className='pointer-events-none absolute inset-y-0 -right-10 left-0 hidden opacity-60 lg:block'
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, var(--border) 0, var(--border) 1px, transparent 1px, transparent 6px)'
                }}
              />
            </div>
            <div
              className='relative'
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setTechTextHovered(true)
              }}
              onPointerLeave={() => setTechTextHovered(false)}
            >
              <h1 className='h1 leading-tight'>
                <span
                  ref={techTextRef}
                  className='block'
                  style={{ color: techTextLayout.lines.length > 0 ? 'transparent' : undefined }}
                >
                  Design system for <br /> autonomous flight telemetry <br /> and mission control
                </span>
              </h1>
              {techTextLayout.lines.length > 0 ? (
                <div aria-hidden='true' className='pointer-events-auto absolute inset-0 flex flex-col'>
                  {techTextLayout.lines.map((line, index) => (
                    <TechText
                      key={`${index}-${line}`}
                      text={line}
                      className='w-full'
                      style={{ height: techTextLayout.lineHeight, flex: 'none' }}
                      fontFamily={techTextLayout.fontFamily}
                      fontWeight={techTextLayout.fontWeight}
                      fontSize={techTextLayout.fontSize}
                      fitToContainer={false}
                      letterSpacing={techTextLayout.letterSpacing}
                      color='currentColor'
                      accentColor='currentColor'
                      align='left'
                      reveal={reducedMotion ? 'off' : 'letter'}
                      specks={0}
                      selection={false}
                      labels={false}
                      draggable={false}
                      sweep={false}
                      clickKick={false}
                      intro='none'
                      guides={false}
                    />
                  ))}
                </div>
              ) : null}
            </div>
            <div className='flex flex-wrap items-center gap-3'>
              <Button size='lg' onClick={onBrowseCatalog}>
                <ArrowCircleDownIcon />
                Browse components
              </Button>
              <Button size='lg' variant='outline' onClick={onOpenShowcase}>
                Showcase
              </Button>
            </div>
          </div>

          <div className='space-y-2'>
            <div className='text-xs sub-heading'>
              {errorMsg
                ? errorMsg
                : !ready
                  ? 'LOADING...'
                  : reducedMotion
                    ? 'STATIC VIEW'
                    : explodePct === 0
                      ? 'SCROLL TO EXPLODE'
                      : `EXPLODE ${explodePct}%`}
            </div>
            <div className='space-y-3'>
              <div className='h-0.5 w-full overflow-hidden bg-border'>
                <div
                  ref={progressBarRef}
                  className='h-full w-full origin-left bg-primary will-change-transform'
                  style={{ transform: `scaleX(${reducedMotion ? 0.55 : 0})` }}
                />
              </div>
              <div
                aria-hidden='true'
                className='h-20 w-28 opacity-80'
                style={{
                  backgroundImage: 'radial-gradient(circle, var(--border) 1px, transparent 1px)',
                  backgroundSize: '8px 8px'
                }}
              />
            </div>
          </div>
        </div>

        <div
          className='relative z-10 flex h-full min-h-[380px] flex-col justify-end overflow-hidden bg-canvas'
          style={{
            backgroundImage: 'radial-gradient(circle, var(--border) 1px, transparent 1px)',
            backgroundSize: '18px 18px'
          }}
        >
          <div ref={canvasHostRef} className='absolute inset-0' aria-hidden='true' />

          {viewportSize.width > 0 && callouts.length > 0 && calloutOpacity > 0.01 && (
            <svg
              aria-hidden='true'
              className='pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ease-out'
              style={{ opacity: calloutOpacity }}
              viewBox={`0 0 ${viewportSize.width} ${viewportSize.height}`}
            >
              {callouts.map((c) => {
                const textAnchor = c.side === 'right' ? 'start' : 'end'
                const labelX = c.side === 'right' ? c.shelfX + 8 : c.shelfX - 8
                return (
                  <g key={c.id}>
                    <circle cx={c.anchorX} cy={c.anchorY} r={2.5} fill='var(--border)' />
                    <polyline
                      points={`${c.anchorX},${c.anchorY} ${c.elbowX},${c.elbowY} ${c.shelfX},${c.labelY}`}
                      fill='none'
                      stroke='var(--border)'
                      strokeWidth={0.75}
                    />
                    <text
                      x={labelX}
                      y={c.labelY + 3.5}
                      textAnchor={textAnchor}
                      fill='var(--muted-foreground)'
                      className='font-mono text-[10px] font-medium tracking-wider'
                    >
                      {c.label}
                    </text>
                  </g>
                )
              })}
            </svg>
          )}

          {/* <div className='pointer-events-none relative z-10 flex items-center justify-center px-6 pb-4'>
            <div className='rounded-(--radius) border border-border/70 bg-background/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-muted-foreground backdrop-blur-sm tabular-nums'>
              {errorMsg
                ? errorMsg
                : !ready
                  ? 'LOADING...'
                  : reducedMotion
                    ? 'STATIC VIEW'
                    : explodePct < 4
                      ? 'SCROLL TO EXPLODE'
                      : `EXPLODE ${explodePct}%`}
            </div>
          </div> */}
        </div>
      </div>
    </section>
  )
}
