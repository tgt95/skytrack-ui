import { useRef, useState, type CSSProperties } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@/components/ui/sidebar'
import { ShowcaseGridFrame } from './app/showcase-grid-frame'
import { PageHeader } from './app/page-header'

const ROLE_TOKENS = [
  { name: 'primary', label: 'Primary action', className: 'bg-primary' },
  { name: 'success', label: 'Success', className: 'bg-(--success)' },
  { name: 'warning', label: 'Warning', className: 'bg-(--warning)' },
  { name: 'destructive', label: 'Destructive', className: 'bg-destructive' },
  { name: 'info', label: 'Information', className: 'bg-(--info)' }
]

const CHART_TOKENS = Array.from({ length: 10 }, (_, index) => `chart-${index + 1}`)
const INTRODUCTION_SCREENSHOTS = [
  {
    src: '/images/ui-demos/skytrack-ai-models-dark.png',
    alt: 'AI models page in dark theme'
  },
  {
    src: '/images/ui-demos/skytrack-ai-models-light.png',
    alt: 'AI models page in light theme'
  },
  {
    src: '/images/ui-demos/skytrack-mission-insights-dark.png',
    alt: 'Mission Insights page in dark theme'
  },
  {
    src: '/images/ui-demos/skytrack-mission-insights-light.png',
    alt: 'Mission Insights page in light theme'
  }
] as const
const FOUNDATION_PAGES = [{ id: 'color', label: 'Color' }] as const
type FoundationPageId = (typeof FOUNDATION_PAGES)[number]['id']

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
      className: 'bg-card-nested text-card-nested-foreground',
      child: {
        label: 'L3 Deep group',
        token: 'bg-card',
        className: 'bg-card text-card-foreground'
      }
    }
  }
}

const LIGHT_THEME_STYLE = {
  '--background': 'var(--color-white)',
  '--canvas': 'var(--color-neutral-100)',
  '--foreground': 'var(--color-neutral-950)',
  '--card': 'var(--color-white)',
  '--card-foreground': 'var(--color-neutral-950)',
  '--card-nested': 'var(--color-neutral-50)',
  '--card-nested-foreground': 'var(--color-neutral-950)',
  '--muted': 'var(--color-neutral-100)',
  '--muted-foreground': 'var(--color-neutral-500)',
  '--border': 'var(--color-neutral-200)'
} as CSSProperties

function SurfaceLayerBox({ layer }: { layer: SurfaceLayer }) {
  return (
    <div
      className={`shadow-xs p-10 ${
        layer.token === 'bg-card-nested' || layer.token === 'bg-card'
          ? 'border border-border' + ' ' + layer.className
          : layer.className
      }`}
    >
      <div className='flex items-center justify-between gap-3'>
        <span className='font-medium'>{layer.label}</span>
        <code className='shrink-0 font-mono text-xs opacity-75'>{layer.token}</code>
      </div>
      {layer.child ? (
        <div className='mt-6'>
          <SurfaceLayerBox layer={layer.child} />
        </div>
      ) : (
        <div className='min-h-20' aria-hidden='true' />
      )}
    </div>
  )
}

function SectionHeading({ id, title, children }: { id: string; title: string; children: string }) {
  return (
    <header className='max-w-3xl space-y-2'>
      <h2 id={id} className='h3'>
        {title}
      </h2>
      <p className='font-sans text-base leading-6 text-muted-foreground'>{children}</p>
    </header>
  )
}

function BrowserChrome() {
  return (
    <header
      className='bg-card/40 z-1 flex items-center justify-between rounded-t-[11px] border-b border-border px-3 py-1.5 backdrop-blur-md'
      aria-hidden='true'
    >
      <div className='flex grow basis-0 items-center'>
        <span className='bg-muted-foreground/30 mr-1.5 block h-2.5 w-2.5 rounded-full' />
        <span className='bg-muted-foreground/30 mr-1.5 block h-2.5 w-2.5 rounded-full' />
        <span className='bg-muted-foreground/30 mr-1.5 block h-2.5 w-2.5 rounded-full' />
      </div>
      <div className='bg-canvas text-muted-foreground inline-block min-h-5 w-[80%] justify-self-center rounded-md px-4 py-0.5 text-center text-xs md:w-1/2' />
      <div className='text-muted-foreground/50 flex grow basis-0 items-center justify-end gap-2 justify-self-end'>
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

function ScreenshotCarousel() {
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
        className='foundation-carousel-viewport overflow-x-auto snap-x snap-mandatory'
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
              className={`size-2 cursor-pointer ${activeIndex === index ? 'bg-primary' : 'bg-muted-foreground/30'}`}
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

function ColorFoundationPage() {
  return (
    <div className='font-sans'>
      <PageHeader
        title='Color'
        description='SkyTrack uses semantic color tokens to organize surfaces, guide interaction, and communicate state. Token values adapt with the active theme, so components can share one color language across light and dark modes.'
      />

      <ShowcaseGridFrame>
        <div className='w-full'>
          <section
            className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
            aria-labelledby='introduction-heading'
          >
            <header className='max-w-3xl space-y-2'>
              <h2 id='introduction-heading' className='h3'>
                Introduction
              </h2>
              <p className='font-sans text-base leading-6 text-muted-foreground'>
                A shared color palette gives SkyTrack interfaces a consistent visual language. Semantic tokens adapt
                across light and dark themes while keeping surfaces, interactions, and status clear.
              </p>
            </header>

            <ScreenshotCarousel />
          </section>

          <section
            className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
            aria-labelledby='layering-heading'
          >
            <SectionHeading id='layering-heading' title='Build depth with neutral layers'>
              Use surface roles to separate page, card, and nested content. Keep the layer order consistent so hierarchy
              comes from value and placement, not extra decoration.
            </SectionHeading>
            <div className='space-y-4'>
              <div className='grid lg:grid-cols-2'>
                <section className='space-y-3' aria-label='Light theme surface layers' style={LIGHT_THEME_STYLE}>
                  <div className='h4'>Light theme</div>
                  <SurfaceLayerBox layer={SURFACE_LAYERS} />
                </section>
                <section className='space-y-3' aria-label='Dark theme surface layers'>
                  <div className='h4'>Dark theme</div>
                  <div className='dark'>
                    <SurfaceLayerBox layer={SURFACE_LAYERS} />
                  </div>
                </section>
              </div>
            </div>
          </section>

          <section
            className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
            aria-labelledby='roles-heading'
          >
            <SectionHeading id='roles-heading' title='Choose color by meaning'>
              Apply role tokens to interface elements. Keep brand actions distinct from status colors, and pair status
              color with a clear label or icon.
            </SectionHeading>
            <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-5' aria-labelledby='roles-heading'>
              {ROLE_TOKENS.map((token) => (
                <div key={token.name} className='border border-border bg-card p-4'>
                  <div className={`mb-4 h-12 border border-border ${token.className}`} aria-hidden='true' />
                  <p className='font-medium'>{token.label}</p>
                  <code className='text-xs text-muted-foreground'>--{token.name}</code>
                </div>
              ))}
            </div>
          </section>

          <section
            className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
            aria-labelledby='data-colors-heading'
          >
            <SectionHeading id='data-colors-heading' title='Keep data colors categorical'>
              Chart tokens form a separate series palette. Use them to distinguish categories in data views; do not use
              the series palette to signal success, warning, or failure.
            </SectionHeading>
            <div className='grid grid-cols-2 gap-3 sm:grid-cols-5' aria-labelledby='data-colors-heading'>
              {CHART_TOKENS.map((token) => (
                <div key={token} className='flex items-center gap-3 border border-border bg-card p-3'>
                  <span
                    className='size-6 shrink-0 border border-border'
                    style={{ backgroundColor: `var(--${token})` }}
                    aria-hidden='true'
                  />
                  <code className='text-xs text-muted-foreground'>--{token}</code>
                </div>
              ))}
            </div>
          </section>
        </div>
      </ShowcaseGridFrame>
    </div>
  )
}

export function FoundationsPage() {
  const [activePage, setActivePage] = useState<FoundationPageId>('color')

  return (
    <div className='flex min-h-0 min-w-0 flex-1'>
      <Sidebar
        data-showcase-sidebar
        collapsible='offcanvas'
        className='bg-card'
        gapClassName='h-[calc(100svh-3.5rem)]'
        containerClassName='top-14 h-[calc(100svh-3.5rem)]'
      >
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel size='default'>Foundations</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {FOUNDATION_PAGES.map((page) => (
                  <SidebarMenuItem key={page.id}>
                    <SidebarMenuButton
                      size='default'
                      isActive={activePage === page.id}
                      onClick={() => setActivePage(page.id)}
                    >
                      {page.label}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      <main className='min-w-0 flex-1 overflow-y-auto'>{activePage === 'color' && <ColorFoundationPage />}</main>
    </div>
  )
}
