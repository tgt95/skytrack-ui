import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

type GridFrameProps = {
  children: ReactNode
  showGrid?: boolean
  showRulers?: boolean
}

const RULER_STEP = 50

function GutterRuler({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left'
  const rulerRef = useRef<HTMLDivElement>(null)
  const [markCount, setMarkCount] = useState(1)

  useLayoutEffect(() => {
    const ruler = rulerRef.current
    if (!ruler) return

    const measure = () => setMarkCount(Math.max(1, Math.ceil(ruler.clientHeight / RULER_STEP) + 2))
    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(ruler)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={rulerRef}
      aria-hidden='true'
      className={`pointer-events-none absolute inset-y-0 z-10 hidden flex-col overflow-hidden border-border bg-background text-[10px] leading-none text-muted-foreground/70 lg:flex ${
        isLeft ? 'right-0 border-r' : 'left-0 border-l'
      }`}
    >
      {Array.from({ length: markCount }, (_, index) => {
        const mark = index * RULER_STEP

        return (
          <div key={mark} className='relative h-[50px] w-9 shrink-0'>
            <div
              className={`absolute top-0 flex ${index === 0 ? 'items-start' : 'items-center -translate-y-1/2'} ${
                isLeft ? 'right-0' : 'left-0'
              }`}
            >
              {isLeft ? (
                <>
                  <span className='px-1 py-0.5 [writing-mode:vertical-rl] rotate-180'>{mark}</span>
                  <span className='h-px w-2 shrink-0 bg-border-strong/70' />
                </>
              ) : (
                <>
                  <span className='h-px w-2 shrink-0 bg-border-strong/70' />
                  <span className='px-1 py-0.5 [writing-mode:vertical-rl]'>{mark}</span>
                </>
              )}
            </div>
          </div>
        )
      })}
      <div className='pointer-events-none absolute inset-x-0 bottom-0 z-20 h-48 bg-gradient-to-b from-transparent to-background' />
    </div>
  )
}

export function GridFrame({ children, showGrid = true, showRulers = false }: GridFrameProps) {
  return (
    <div className='flex min-h-0 min-w-0 flex-1'>
      <div
        className={`${showGrid ? 'showcase-grid-pattern' : ''} relative hidden min-w-0 flex-1 border-r border-border opacity-75 lg:block`}
        aria-hidden='true'
      >
        {showRulers && <GutterRuler side='left' />}
      </div>
      <div className='flex w-full min-h-0 min-w-0 flex-none lg:max-w-7xl'>{children}</div>
      <div
        className={`${showGrid ? 'showcase-grid-pattern' : ''} relative hidden min-w-0 flex-1 border-l border-border opacity-75 lg:block`}
        aria-hidden='true'
      >
        {showRulers && <GutterRuler side='right' />}
      </div>
    </div>
  )
}
