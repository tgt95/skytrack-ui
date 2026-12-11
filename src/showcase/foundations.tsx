import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup } from '@/components/ui/toggle-group'
import {
  PreviewCard,
  PreviewCardArrow,
  PreviewCardPortal,
  PreviewCardPositioner,
  PreviewCardPopup,
  PreviewCardTrigger
} from '@/components/ui/preview-card'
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
import { FoundationsTokensPage } from './foundations-tokens'
import type { FoundationPage, FoundationTokensTab } from './app/registry'

const ROLE_TOKENS = [
  { name: 'primary', label: 'Primary action', className: 'bg-primary' },
  { name: 'success', label: 'Success', className: 'bg-(--success)' },
  { name: 'warning', label: 'Warning', className: 'bg-(--warning)' },
  { name: 'destructive', label: 'Destructive', className: 'bg-destructive' },
  { name: 'info', label: 'Information', className: 'bg-(--info)' }
]

const SEMANTIC_RAMP_STEPS = [
  '50',
  '100',
  '150',
  '200',
  '250',
  '300',
  '400',
  '500',
  '600',
  '700',
  '750',
  '800',
  '850',
  '900',
  '950'
] as const
const SEMANTIC_COLOR_RAMPS = [
  {
    label: 'Primary',
    token: '--primary',
    family: 'brand',
    lightStep: '500',
    darkStep: '300',
    components: [
      'Button · primary',
      'Badge · processing',
      'Checkbox · checked',
      'Radio · checked',
      'Switch · checked',
      'Progress · indicator',
      'Tabs · active indicator'
    ]
  },
  {
    label: 'Success',
    token: '--success',
    family: 'green',
    lightStep: '700',
    darkStep: '400',
    components: ['Alert · success', 'Badge · success', 'Toast · success', 'CodeBlock · added']
  },
  {
    label: 'Warning',
    token: '--warning',
    family: 'orange',
    lightStep: '700',
    darkStep: '300',
    components: ['Alert · warning', 'Badge · warning', 'Toast · warning']
  },
  {
    label: 'Destructive',
    token: '--destructive',
    family: 'red',
    lightStep: '700',
    darkStep: '400',
    components: [
      'Button · destructive',
      'Alert · destructive',
      'Badge · error',
      'Field · validation error',
      'CodeBlock · removed'
    ]
  },
  {
    label: 'Information',
    token: '--info',
    family: 'blue',
    lightStep: '600',
    darkStep: '400',
    components: ['Alert · info', 'Badge · info']
  }
] as const

const CHART_TOKENS = Array.from({ length: 10 }, (_, index) => `chart-${index + 1}`)
type InteractionNeutral = {
  label: string
  token: string
  color: string
  direction: 'lighten' | 'darken'
  aliases: { light: string[]; dark: string[] }
  components: string[]
}

const INTERACTION_NEUTRALS: InteractionNeutral[] = [
  {
    label: 'Black',
    token: 'black',
    color: 'black',
    direction: 'lighten',
    aliases: { light: [], dark: [] },
    components: []
  },
  {
    label: '950',
    token: 'neutral-950',
    color: 'var(--color-neutral-950)',
    direction: 'lighten',
    aliases: {
      light: [
        '--foreground',
        '--card-foreground',
        '--popover-foreground',
        '--foreground-static',
        '--sidebar-foreground'
      ],
      dark: ['--primary-foreground', '--foreground-static', '--foreground-inverse']
    },
    components: [
      'Input · text',
      'Popover · text',
      'CodeBlock · card text',
      'Attachment · card text',
      'Button · primary label (dark)'
    ]
  },
  {
    label: '900',
    token: 'neutral-900',
    color: 'var(--color-neutral-900)',
    direction: 'lighten',
    aliases: {
      light: ['--secondary-foreground', '--accent-foreground', '--sidebar-accent-foreground'],
      dark: ['--background', '--sidebar']
    },
    components: [
      'Button · secondary label',
      'Button · ghost hover label',
      'Sidebar · surface (dark)',
      'Page canvas (dark)'
    ]
  },
  {
    label: '800',
    token: 'neutral-800',
    color: 'var(--color-neutral-800)',
    direction: 'lighten',
    aliases: { light: [], dark: ['--card', '--popover'] },
    components: ['Card · surface (dark)', 'Popover · surface (dark)', 'PreviewCard · surface (dark)']
  },
  {
    label: '700',
    token: 'neutral-700',
    color: 'var(--color-neutral-700)',
    direction: 'lighten',
    aliases: { light: [], dark: ['--secondary', '--muted'] },
    components: ['Button · secondary surface (dark)', 'Badge · background (dark)', 'Meter · track (dark)']
  },
  {
    label: '600',
    token: 'neutral-600',
    color: 'var(--color-neutral-600)',
    direction: 'darken',
    aliases: { light: [], dark: [] },
    components: []
  },
  {
    label: '500',
    token: 'neutral-500',
    color: 'var(--color-neutral-500)',
    direction: 'darken',
    aliases: {
      light: ['--muted-foreground', '--border-strong'],
      dark: ['--border-strong', '--ring', '--sidebar-ring']
    },
    components: [
      'Alert · border',
      'Field · description (light)',
      'Input · placeholder (light)',
      'Input · focus ring (dark)',
      'Sidebar · focus ring (dark)'
    ]
  },
  {
    label: '400',
    token: 'neutral-400',
    color: 'var(--color-neutral-400)',
    direction: 'darken',
    aliases: { light: ['--ring', '--sidebar-ring'], dark: [] },
    components: ['Input · focus ring (light)', 'Sidebar · focus ring (light)']
  },
  {
    label: '300',
    token: 'neutral-300',
    color: 'var(--color-neutral-300)',
    direction: 'darken',
    aliases: { light: [], dark: ['--muted-foreground'] },
    components: ['Field · description (dark)', 'Card · description (dark)']
  },
  {
    label: '200',
    token: 'neutral-200',
    color: 'var(--color-neutral-200)',
    direction: 'darken',
    aliases: { light: ['--secondary', '--border', '--input', '--sidebar-border'], dark: [] },
    components: ['Button · secondary surface (light)', 'Input · border', 'Sidebar · divider (light)']
  },
  {
    label: '100',
    token: 'neutral-100',
    color: 'var(--color-neutral-100)',
    direction: 'darken',
    aliases: { light: ['--muted', '--canvas'], dark: [] },
    components: ['Page canvas (light)', 'Badge · background (light)', 'Muted surfaces (light)']
  },
  {
    label: '50',
    token: 'neutral-50',
    color: 'var(--color-neutral-50)',
    direction: 'darken',
    aliases: {
      light: ['--sidebar'],
      dark: [
        '--foreground',
        '--card-foreground',
        '--popover-foreground',
        '--secondary-foreground',
        '--accent-foreground',
        '--sidebar-foreground',
        '--foreground-inverse-static'
      ]
    },
    components: [
      'Sidebar · surface (light)',
      'CodeBlock · card text (dark)',
      'Attachment · card text (dark)',
      'Button · secondary label (dark)'
    ]
  },
  {
    label: 'White',
    token: 'white',
    color: 'white',
    direction: 'darken',
    aliases: {
      light: ['--background', '--card', '--popover', '--foreground-inverse', '--foreground-inverse-static'],
      dark: []
    },
    components: [
      'Button · outline background (light)',
      'Input · background (light)',
      'Card · surface (light)',
      'Popover · surface (light)'
    ]
  }
]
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
const FOUNDATION_PAGES = [
  { id: 'tokens', label: 'Tokens' },
  { id: 'color', label: 'Color' }
] as const

type SurfaceLayer = {
  label: string
  token: string
  className: string
  child?: SurfaceLayer
}
type SurfaceView = 'flat' | '3d'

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
        layer.token === 'bg-canvas / bg-background' || layer.token === 'bg-card-nested' || layer.token === 'bg-card'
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

function SurfaceLayerPreview({ view }: { view: SurfaceView }) {
  return (
    <div
      className={`${view === '3d' && 'border border-border bg-canvas p-6'} transition-all overflow-hidden relative isolate grid min-h-[32rem] place-items-center sm:min-h-[36rem]`}
    >
      <div
        className='w-full transform-3d transition-transform duration-300'
        style={{
          transform: view === '3d' ? 'translateX(-25%) rotateX(60deg) rotateZ(45deg) scale(1.2)' : 'none'
        }}
      >
        <SurfaceLayerBox layer={SURFACE_LAYERS} />
      </div>
    </div>
  )
}

function SectionHeading({ id, title, children }: { id: string; title: string; children: ReactNode }) {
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

function NeutralShadeSwatch({
  shade,
  state,
  compact = false
}: {
  shade: InteractionNeutral
  state: 'base' | 'hover'
  compact?: boolean
}) {
  const isHover = state === 'hover'
  const backgroundColor = isHover
    ? shade.direction === 'lighten'
      ? `color-mix(in srgb, ${shade.color} 88%, white)`
      : `color-mix(in srgb, ${shade.color} 88%, black)`
    : shade.color
  const textColor = shade.direction === 'lighten' ? 'white' : 'var(--color-neutral-950)'

  return (
    <PreviewCard>
      <PreviewCardTrigger
        href='#interaction-states-heading'
        className={
          compact
            ? 'flex min-h-12 w-full items-center gap-2 p-1 text-left text-xs focus-visible:z-10 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/70'
            : 'flex h-20 flex-col justify-between p-2 text-left text-xs focus-visible:z-10 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/70 sm:p-3'
        }
        style={compact ? { color: 'var(--foreground)' } : { backgroundColor, color: textColor }}
        aria-label={`${shade.token} ${isHover ? 'hover' : 'base'} color, preview aliases and component usage`}
      >
        {compact ? (
          <>
            <span className='size-7 shrink-0 border border-border' style={{ backgroundColor }} />
            <span>{isHover ? 'Hover' : 'Base'}</span>
          </>
        ) : (
          <>
            <span className='font-medium'>{shade.label}</span>
            {isHover ? (
              <span className='opacity-75'>{shade.direction === 'lighten' ? '+12% white' : '+12% black'}</span>
            ) : (
              <code className='font-mono text-[10px] leading-4 whitespace-nowrap opacity-75'>{shade.token}</code>
            )}
          </>
        )}
      </PreviewCardTrigger>
      <PreviewCardPortal>
        <PreviewCardPositioner side='bottom' align='start' sideOffset={8}>
          <PreviewCardPopup className='w-72 p-4'>
            <PreviewCardArrow />
            <div className='space-y-3'>
              <header className='flex items-center gap-2'>
                <span className='size-6 shrink-0 border border-border' style={{ backgroundColor }} />
                <div>
                  <p className='text-sm font-medium'>{shade.token}</p>
                  <p className='text-xs text-muted-foreground'>{isHover ? 'Hover shade' : 'Base shade'}</p>
                </div>
              </header>

              <div>
                <p className='mb-1.5 text-xs font-medium text-muted-foreground'>Aliases</p>
                <div className='space-y-2'>
                  {(['light', 'dark'] as const).map((theme) => (
                    <div key={theme}>
                      <p className='mb-1 text-xs capitalize'>{theme}</p>
                      {shade.aliases[theme].length > 0 ? (
                        <ul className='flex flex-wrap gap-1'>
                          {shade.aliases[theme].map((alias) => (
                            <li key={alias}>
                              <code className='inline-block bg-muted px-1 py-0.5 text-[10px] whitespace-nowrap'>
                                {alias}
                              </code>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className='text-xs text-muted-foreground'>No theme alias</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className='mb-1.5 text-xs font-medium text-muted-foreground'>Used by</p>
                {shade.components.length > 0 ? (
                  <ul className='flex flex-wrap gap-1'>
                    {shade.components.map((component) => (
                      <li key={component} className='border border-border px-1.5 py-0.5 text-xs'>
                        {component}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className='text-xs text-muted-foreground'>No component is mapped to this shade.</span>
                )}
              </div>
            </div>
          </PreviewCardPopup>
        </PreviewCardPositioner>
      </PreviewCardPortal>
    </PreviewCard>
  )
}

function NeutralShadeComparisonCard({ shade }: { shade: InteractionNeutral }) {
  return (
    <article className='border border-border bg-card'>
      <header className='flex items-baseline justify-between gap-2 border-b border-border px-3 py-2'>
        <span className='text-sm font-medium'>{shade.label}</span>
        <code className='text-xs text-muted-foreground'>{shade.token}</code>
      </header>
      <div className='grid grid-cols-2 divide-x divide-border'>
        <div className='p-2'>
          <NeutralShadeSwatch shade={shade} state='base' compact />
        </div>
        <div className='p-2'>
          <NeutralShadeSwatch shade={shade} state='hover' compact />
        </div>
      </div>
    </article>
  )
}

function SemanticRampSwatch({
  ramp,
  step
}: {
  ramp: (typeof SEMANTIC_COLOR_RAMPS)[number]
  step: (typeof SEMANTIC_RAMP_STEPS)[number]
}) {
  const light = step === ramp.lightStep
  const dark = step === ramp.darkStep
  const token = `--${ramp.family}-${step}`
  const color = `var(${token})`

  return (
    <span role='cell'>
      <PreviewCard>
        <PreviewCardTrigger
          href='#interaction-states-heading'
          className='relative block h-9 w-full border border-border/40 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/70'
          style={{ backgroundColor: color }}
          aria-label={`${ramp.label} shade ${step}, preview theme aliases and component usage`}
        >
          <span
            className='absolute left-1 top-1 text-[10px] leading-3'
            style={{ color: Number(step) >= 700 ? 'white' : 'var(--color-neutral-950)' }}
          >
            {step}
          </span>
        </PreviewCardTrigger>
        <PreviewCardPortal>
          <PreviewCardPositioner side='bottom' align='start' sideOffset={8}>
            <PreviewCardPopup className='w-72 p-4'>
              <PreviewCardArrow />
              <div className='space-y-3'>
                <header className='flex items-center gap-2'>
                  <span className='size-6 shrink-0 border border-border' style={{ backgroundColor: color }} />
                  <div>
                    <p className='text-sm font-medium'>{token}</p>
                    <p className='text-xs text-muted-foreground'>
                      {ramp.label} ramp · shade {step}
                    </p>
                  </div>
                </header>

                <div>
                  <p className='mb-1.5 text-xs font-medium text-muted-foreground'>Aliases</p>
                  <div className='space-y-2'>
                    {(['light', 'dark'] as const).map((theme) => {
                      const mapped = theme === 'light' ? light : dark
                      return (
                        <div key={theme}>
                          <p className='mb-1 text-xs capitalize'>{theme}</p>
                          {mapped ? (
                            <code className='inline-block bg-muted px-1 py-0.5 text-[10px] whitespace-nowrap'>
                              {ramp.token}
                            </code>
                          ) : (
                            <span className='text-xs text-muted-foreground'>No alias maps to this shade</span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <p className='mb-1.5 text-xs font-medium text-muted-foreground'>Used by</p>
                  {light || dark ? (
                    <ul className='flex flex-wrap gap-1'>
                      {ramp.components.map((component) => (
                        <li key={component} className='border border-border px-1.5 py-0.5 text-xs'>
                          {component}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className='text-xs text-muted-foreground'>
                      No component uses this exact shade through a theme alias.
                    </span>
                  )}
                </div>
              </div>
            </PreviewCardPopup>
          </PreviewCardPositioner>
        </PreviewCardPortal>
      </PreviewCard>
    </span>
  )
}

function SemanticColorRamp() {
  return (
    <figure className='border border-border bg-card p-4 sm:p-6' aria-label='Semantic color ramp'>
      <div className='overflow-x-auto'>
        <div role='table' aria-label='Semantic color ramps' className='min-w-[58rem] space-y-1'>
          {SEMANTIC_COLOR_RAMPS.map((ramp) => (
            <div
              key={ramp.token}
              role='row'
              className='grid grid-cols-[8rem_repeat(15,minmax(3rem,1fr))] items-center gap-1'
            >
              <span role='rowheader' className='flex min-w-0 flex-col pr-2'>
                <span className='truncate text-xs font-medium'>{ramp.label}</span>
                <code className='text-[10px] text-muted-foreground'>{ramp.token}</code>
              </span>
              {SEMANTIC_RAMP_STEPS.map((step) => {
                return <SemanticRampSwatch key={step} ramp={ramp} step={step} />
              })}
            </div>
          ))}
        </div>
      </div>
    </figure>
  )
}

function ColorFoundationPage() {
  const [surfaceView, setSurfaceView] = useState<SurfaceView>('flat')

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
            <SectionHeading id='layering-heading' title='Surface hierarchy'>
              Use surface roles to distinguish the page canvas, cards, and nested content. Keep their order consistent
              so contrast and placement establish hierarchy.
            </SectionHeading>
            <div className='space-y-4'>
              <ToggleGroup
                variant='segmented'
                multiple={false}
                aria-label='Surface hierarchy view'
                className='w-fit'
                value={[surfaceView]}
                onValueChange={(values) => {
                  const next = values[0] as SurfaceView | undefined
                  if (next) setSurfaceView(next)
                }}
              >
                <Toggle value='flat'>Flat</Toggle>
                <Toggle value='3d'>3D</Toggle>
              </ToggleGroup>
              <div className='grid lg:grid-cols-2'>
                <section className='space-y-3' aria-label='Light theme surface layers' style={LIGHT_THEME_STYLE}>
                  <div className='h4'>Light theme</div>
                  <SurfaceLayerPreview view={surfaceView} />
                </section>
                <section className='space-y-3' aria-label='Dark theme surface layers'>
                  <div className='h4'>Dark theme</div>
                  <div className='dark'>
                    <SurfaceLayerPreview view={surfaceView} />
                  </div>
                </section>
              </div>
            </div>
          </section>

          <section
            className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
            aria-labelledby='roles-heading'
          >
            <SectionHeading id='roles-heading' title='Color roles'>
              Use <code>primary</code> for main actions. Use <code>success</code>, <code>warning</code>,{' '}
              <code>destructive</code>, and <code>info</code> to communicate status. Pair each status color with a clear
              label or icon.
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

          {/* <section
            className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
            aria-labelledby='interaction-states-heading'
          >
            <SectionHeading id='interaction-states-heading' title='Interaction states'>
              The lower row previews hover from the base shade directly above: 88% base color mixed with 12% white for
              dark neutrals, or 12% black for light neutrals. Components use semantic hover tokens such as{' '}
              <code>hover:bg-accent</code>.
            </SectionHeading>

            <h3 className='text-sm font-medium text-muted-foreground'>Version 1 · Ramp</h3>
            <figure className='border border-border bg-card p-4 sm:p-6' aria-label='Neutral interaction ramp'>
              <div className='overflow-x-auto'>
                <div className='min-w-[68rem] space-y-px'>
                  <div className='grid grid-cols-[repeat(13,minmax(5rem,1fr))] gap-px'>
                    {INTERACTION_NEUTRALS.map((shade) => (
                      <NeutralShadeSwatch key={shade.token} shade={shade} state='base' />
                    ))}
                  </div>
                  <div className='grid grid-cols-[repeat(13,minmax(5rem,1fr))] gap-px'>
                    {INTERACTION_NEUTRALS.map((shade) => (
                      <NeutralShadeSwatch key={`${shade.token}-hover`} shade={shade} state='hover' />
                    ))}
                  </div>
                  <div className='grid grid-cols-[5fr_8fr] pt-3 text-sm text-muted-foreground'>
                    <div className='flex items-center gap-2 pr-4'>
                      <ArrowLeftIcon aria-hidden='true' />
                      <span>Lighten</span>
                      <span className='h-px flex-1 bg-border' aria-hidden='true' />
                    </div>
                    <div className='flex items-center gap-2 border-l border-dashed border-border pl-4'>
                      <span className='h-px flex-1 bg-border' aria-hidden='true' />
                      <span>Darken</span>
                      <ArrowRightIcon aria-hidden='true' />
                    </div>
                  </div>
                </div>
              </div>
            </figure>

            <section aria-labelledby='paired-ramp-heading' className='space-y-3'>
              <header>
                <h3 id='paired-ramp-heading' className='text-sm font-medium text-muted-foreground'>
                  Version 2 · Paired shades
                </h3>
                <p className='mt-1 text-sm text-muted-foreground'>
                  Base and hover samples sit side by side for each token.
                </p>
              </header>
              <div className='grid gap-3 md:grid-cols-3 xl:grid-cols-4'>
                {INTERACTION_NEUTRALS.map((shade) => (
                  <NeutralShadeComparisonCard key={`paired-${shade.token}`} shade={shade} />
                ))}
              </div>
            </section>
            <SemanticColorRamp />
          </section> */}

          <section
            className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
            aria-labelledby='data-colors-heading'
          >
            <SectionHeading id='data-colors-heading' title='Data colors'>
              Use chart tokens to distinguish data series. Use semantic status tokens for success, warning, errors, and
              information.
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

export function FoundationsPage({
  activePage,
  activeTokensTab,
  onSelectPage,
  onSelectTokensTab,
  onOpenTokenPicker
}: {
  activePage: FoundationPage
  activeTokensTab: FoundationTokensTab
  onSelectPage: (page: FoundationPage) => void
  onSelectTokensTab: (tab: FoundationTokensTab) => void
  onOpenTokenPicker: () => void
}) {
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
                      onClick={() => onSelectPage(page.id)}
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

      <main className='min-w-0 flex-1 overflow-y-auto'>
        {activePage === 'tokens' && (
          <FoundationsTokensPage
            activeTab={activeTokensTab}
            onSelectTab={onSelectTokensTab}
            onOpenTokenPicker={onOpenTokenPicker}
          />
        )}
        {activePage === 'color' && <ColorFoundationPage />}
      </main>
    </div>
  )
}
