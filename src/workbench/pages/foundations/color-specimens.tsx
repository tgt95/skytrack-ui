import { useRef, useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const INTRODUCTION_SCREENSHOTS = [
  {
    src: `${import.meta.env.BASE_URL}images/ui-demos/skytrack-ai-models-dark.png`,
    alt: 'AI models page in dark theme'
  },
  {
    src: `${import.meta.env.BASE_URL}images/ui-demos/skytrack-ai-models-light.png`,
    alt: 'AI models page in light theme'
  },
  {
    src: `${import.meta.env.BASE_URL}images/ui-demos/skytrack-mission-insights-dark.png`,
    alt: 'Mission Insights page in dark theme'
  },
  {
    src: `${import.meta.env.BASE_URL}images/ui-demos/skytrack-mission-insights-light.png`,
    alt: 'Mission Insights page in light theme'
  }
] as const

export type SurfaceView = 'flat' | '3d'

type SurfaceLayer = {
  label: string
  token: string
  className: string
  child?: SurfaceLayer
}

const SURFACE_LAYERS: SurfaceLayer = {
  label: 'L0 Canvas',
  token: 'bg-canvas / bg-background',
  className: 'bg-canvas text-foreground',
  child: {
    label: 'L1 Card',
    token: 'bg-card',
    className: 'bg-card text-card-foreground',
    child: {
      label: 'L2 Nested group',
      token: 'bg-card-nested',
      className: 'bg-card-nested text-foreground',
      child: {
        label: 'L3 Deep group',
        token: 'bg-card',
        className: 'bg-card text-card-foreground'
      }
    }
  }
}

function SurfaceLayerBox({ layer, view }: { layer: SurfaceLayer; view: SurfaceView }) {
  return (
    <div
      className={cn(
        'border border-border shadow-xs',
        view === '3d' ? 'translate-x-[-2%] translate-y-[5%] pt-6' : 'p-10',
        layer.className
      )}
    >
      <div className={cn('flex items-center justify-between gap-3', view === '3d' && 'px-6')}>
        <span className='font-medium'>{layer.label}</span>
        <code className='shrink-0 font-mono text-xs opacity-75'>{layer.token}</code>
      </div>
      {layer.child ? (
        <div className='mt-6'>
          <SurfaceLayerBox layer={layer.child} view={view} />
        </div>
      ) : (
        <div className='min-h-20' aria-hidden='true' />
      )}
    </div>
  )
}

export function SurfaceLayerPreview({ view }: { view: SurfaceView }) {
  return (
    <div
      className={cn(
        view === '3d' && 'border border-border bg-canvas p-6 px-20',
        'relative isolate grid min-h-[32rem] place-items-center overflow-hidden transition-all sm:min-h-[36rem]'
      )}
    >
      <div
        className='w-full transform-3d transition-transform duration-300'
        style={{
          transform: view === '3d' ? 'translateX(8%) rotateX(60deg) rotateZ(45deg) scale(1.2)' : 'none'
        }}
      >
        <SurfaceLayerBox layer={SURFACE_LAYERS} view={view} />
      </div>
    </div>
  )
}

function BrowserChrome() {
  return (
    <header
      className='z-1 flex items-center justify-between rounded-t-[11px] border-b border-border bg-card/40 px-3 py-1.5 backdrop-blur-md'
      aria-hidden='true'
    >
      <div className='flex grow basis-0 items-center'>
        <span className='mr-1.5 block h-2.5 w-2.5 rounded-full bg-muted-foreground/30' />
        <span className='mr-1.5 block h-2.5 w-2.5 rounded-full bg-muted-foreground/30' />
        <span className='mr-1.5 block h-2.5 w-2.5 rounded-full bg-muted-foreground/30' />
      </div>
      <div className='inline-block min-h-5 w-[80%] justify-self-center rounded-md bg-canvas px-4 py-0.5 text-center text-xs text-muted-foreground md:w-1/2' />
      <div className='flex grow basis-0 items-center justify-end gap-2 justify-self-end text-muted-foreground/50'>
        <svg
          className='hidden opacity-60 md:inline-block'
          height='1em'
          width='1em'
          stroke='currentColor'
          fill='none'
          strokeWidth='2'
          viewBox='0 0 24 24'
          strokeLinecap='round'
          strokeLinejoin='round'
          xmlns='http://www.w3.org/2000/svg'
        >
          <rect x='3' y='3' width='7' height='7' />
          <rect x='14' y='3' width='7' height='7' />
          <rect x='14' y='14' width='7' height='7' />
          <rect x='3' y='14' width='7' height='7' />
        </svg>
        <svg
          className='hidden opacity-60 md:inline-block'
          height='1em'
          width='1em'
          stroke='currentColor'
          fill='none'
          strokeWidth='2'
          viewBox='0 0 24 24'
          strokeLinecap='round'
          strokeLinejoin='round'
          xmlns='http://www.w3.org/2000/svg'
        >
          <line x1='12' y1='5' x2='12' y2='19' />
          <line x1='5' y1='12' x2='19' y2='12' />
        </svg>
      </div>
    </header>
  )
}

export function ScreenshotCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const scrollToSlide = (index: number) => {
    const viewport = viewportRef.current
    const slides = viewport?.querySelectorAll<HTMLElement>('[data-screenshot-slide]')
    const slide = slides?.[index]

    if (!viewport || !slide) return

    const viewportLeft = viewport.getBoundingClientRect().left
    const slideLeft = slide.getBoundingClientRect().left
    const slideCenter = slideLeft + slide.clientWidth / 2
    const viewportCenter = viewportLeft + viewport.clientWidth / 2
    viewport.scrollTo({ left: viewport.scrollLeft + slideCenter - viewportCenter, behavior: 'smooth' })
    setActiveIndex(index)
  }

  const handleScroll = () => {
    const viewport = viewportRef.current
    if (!viewport) return

    const slides = Array.from(viewport.querySelectorAll<HTMLElement>('[data-screenshot-slide]'))
    const viewportLeft = viewport.getBoundingClientRect().left
    const viewportCenter = viewportLeft + viewport.clientWidth / 2
    const index = slides.reduce((closestIndex, slide, slideIndex) => {
      const slideCenter = slide.getBoundingClientRect().left + slide.clientWidth / 2
      const closestSlide = slides[closestIndex]
      const closestCenter = closestSlide.getBoundingClientRect().left + closestSlide.clientWidth / 2
      const distance = Math.abs(slideCenter - viewportCenter)
      const closestDistance = Math.abs(closestCenter - viewportCenter)
      return distance < closestDistance ? slideIndex : closestIndex
    }, 0)
    setActiveIndex(index)
  }

  return (
    <div
      className='space-y-4'
      role='region'
      aria-roledescription='carousel'
      aria-label='SkyTrack interface screenshots'
    >
      <div
        ref={viewportRef}
        className='foundation-carousel-viewport snap-x snap-mandatory overflow-x-auto'
        onScroll={handleScroll}
        tabIndex={0}
        aria-label='Screenshots'
      >
        <div className='flex w-max gap-4 pr-4'>
          {INTRODUCTION_SCREENSHOTS.map((screenshot, index) => (
            <figure
              key={screenshot.src}
              data-screenshot-slide
              className='w-[min(78vw,48rem)] shrink-0 snap-center overflow-hidden rounded-(--radius) border border-border bg-card shadow-md'
              role='group'
              aria-roledescription='slide'
              aria-label={`${index + 1} of ${INTRODUCTION_SCREENSHOTS.length}: ${screenshot.alt}`}
            >
              <BrowserChrome />
              <img
                src={screenshot.src}
                alt={screenshot.alt}
                className='block h-auto w-full'
                draggable={false}
                loading='lazy'
              />
            </figure>
          ))}
        </div>
      </div>

      <div className='flex items-center justify-between gap-4'>
        <span className='text-xs sub-heading' aria-live='polite'>
          {activeIndex + 1} / {INTRODUCTION_SCREENSHOTS.length}
        </span>
        <div className='flex items-center gap-2' role='group' aria-label='Choose screenshot'>
          {INTRODUCTION_SCREENSHOTS.map((screenshot, index) => (
            <button
              key={screenshot.src}
              type='button'
              aria-label={`Go to screenshot ${index + 1}`}
              aria-current={activeIndex === index ? 'step' : undefined}
              onClick={() => scrollToSlide(index)}
              className={cn('size-2 cursor-pointer', activeIndex === index ? 'bg-primary' : 'bg-muted-foreground/30')}
            />
          ))}
        </div>
        <div className='flex items-center gap-2'>
          <Button
            type='button'
            variant='ghost'
            size='icon-sm'
            aria-label='Previous screenshot'
            disabled={activeIndex === 0}
            onClick={() => scrollToSlide(activeIndex - 1)}
          >
            <ArrowLeftIcon aria-hidden='true' />
          </Button>
          <Button
            type='button'
            variant='ghost'
            size='icon-sm'
            aria-label='Next screenshot'
            disabled={activeIndex === INTRODUCTION_SCREENSHOTS.length - 1}
            onClick={() => scrollToSlide(activeIndex + 1)}
          >
            <ArrowRightIcon aria-hidden='true' />
          </Button>
        </div>
      </div>
    </div>
  )
}
