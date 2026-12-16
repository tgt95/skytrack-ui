import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardHeading, CardTitle, CardToolbar } from '@/components/ui/card'
import { CheckCircleIcon, InfoIcon, OctagonIcon, WarningIcon } from '@phosphor-icons/react'
import { CSSProperties, type ReactNode } from 'react'
import { ColorPairingDiagram } from './color-pairing-diagram'
import { InteractionStatesDiagram } from './interaction-states-diagram'

const PALETTE_GROUPS = [
  {
    name: 'Neutral structure',
    role: 'Drives canvas, cards, nested groups, borders, and readable text across Light and Dark.',
    swatches: ['--canvas', '--background', '--card', '--card-nested', '--muted', '--border', '--border-strong']
  },
  {
    name: 'Brand & Status',
    role: 'Brand violet marks primary actions. Five semantic hues stay reserved for system state and saved items.',
    swatches: ['--primary', '--success', '--warning', '--destructive', '--info', '--favorite']
  }
] as const

const DESIGNER_CONTRAST = [
  { ratio: '>= 4.5:1', target: 'Body & small text (< 24px)', tokens: '--foreground, --muted-foreground, status text' },
  { ratio: '>= 3.0:1', target: 'Large headings (>= 24px)', tokens: 'Display & section headings on canvas/card' },
  { ratio: '>= 3.0:1', target: 'Boundaries & focus', tokens: '--border-strong, --input, --ring' },
  { ratio: '>= 3.0:1', target: 'Charts & status cues', tokens: '--chart-1..10 + icon or text label' }
] as const

const ELEVATION_STEPS = [
  { level: 'Resting (L0–L3)', treatment: 'Surface step + 1px --border', where: 'Canvas, Card, nested groups, tables' },
  { level: 'Subtle lift', treatment: 'Subtle shadow + --card', where: 'Primary cards needing gentle separation' },
  {
    level: 'Floating overlay',
    treatment: 'Medium shadow + --popover',
    where: 'Dropdowns, menus, popovers, command palettes'
  },
  { level: 'Modal layer', treatment: 'Strong shadow + --card', where: 'Dialogs, confirmation sheets, drawers' }
] as const

const DESIGNER_MISTAKES = [
  {
    dont: 'Place secondary pills directly on muted tracks in Dark mode',
    why: 'Both share the same dark gray tone and blend together. Place chips inside --card or --card-nested.'
  },
  {
    dont: 'Use raw hex colors or custom opacity for status',
    why: 'Hardcoded colors will not adapt contrast when switching between Light and Dark themes.'
  },
  {
    dont: 'Communicate status with color alone',
    why: 'Always pair status color with an icon, shape, or concise label for color-blind users and bright screens.'
  },
  {
    dont: 'Embed solid light/dark boxes inside illustrations',
    why: 'Use transparent SVG/PNG assets or provide separate Light and Dark illustration variants.'
  }
] as const

type TelemetryStatusLevel = {
  level: string
  token: string
  shape: string
  examples: string
  icon: ReactNode
  note?: string
}

const TELEMETRY_STATUS_LEVELS: readonly TelemetryStatusLevel[] = [
  {
    level: 'Success',
    token: '--success',
    shape: 'Circle + check',
    examples: 'RTK Fixed, GPS 3D Lock, battery > 60%',
    icon: <CheckCircleIcon className='size-5' />
  },
  {
    level: 'Info',
    token: '--info',
    shape: 'Circle + "i"',
    examples: 'Autonomous flight mode, loading waypoints',
    icon: <InfoIcon className='size-5' />
  },
  {
    level: 'Warning',
    token: '--warning',
    shape: 'Triangle',
    examples: 'Strong wind, battery < 30%',
    icon: <WarningIcon className='size-5' />
  },
  {
    level: 'Error / Alert',
    token: '--destructive',
    shape: 'Filled circle',
    examples: 'RTK float, geofence breach, battery < 15%',
    icon: <span className='block size-5 rounded-full bg-current' />
  },
  {
    level: 'Fatal / Emergency',
    token: '--destructive',
    shape: 'Octagon',
    examples: 'Motor overheat, failsafe, lost C2 link',
    icon: <OctagonIcon className='size-5' weight='fill' />,
    note: 'Intentionally reuses --destructive: a distinct red hue is not part of the current token set, so the octagon shape carries the escalation.'
  }
]

export function TokenSwatchTile({ token }: { token: string }) {
  return (
    <div className='relative [--swatch-cut-corner:16px]'>
      <div className='flex flex-col justify-between gap-8 space-y-1 border border-border bg-card p-2 [clip-path:polygon(0_0,100%_0,100%_calc(100%-var(--swatch-cut-corner)),calc(100%-var(--swatch-cut-corner))_100%,0_100%)]'>
        <div
          className='h-12 w-full border border-border-strong/20'
          style={{ backgroundColor: `var(${token})` }}
          aria-hidden='true'
        />
        <div className='truncate font-mono text-xs'>{token}</div>
      </div>
      <svg
        aria-hidden='true'
        className='pointer-events-none absolute right-0 bottom-0 h-(--swatch-cut-corner) w-(--swatch-cut-corner)'
        focusable='false'
        viewBox='0 0 8 8'
      >
        <path
          d='M0.5 7.5 7.5 0.5'
          fill='none'
          stroke='var(--border)'
          strokeWidth='1'
          vectorEffect='non-scaling-stroke'
        />
      </svg>
    </div>
  )
}

export function DesignerColorAnatomy() {
  return (
    <section
      className='w-full space-y-6 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
      aria-labelledby='color-anatomy-heading'
    >
      <header className='max-w-3xl space-y-2'>
        <h2 id='color-anatomy-heading' className='h3'>
          Color anatomy
        </h2>
        <p className='text-base leading-6 text-muted-foreground'>
          Neutral tones organize content depth, brand violet highlights primary actions, and semantic hues stay reserved
          for status and data series.
        </p>
      </header>

      {/* <div className='grid gap-4 lg:grid-cols-2'>
        {DESIGNER_RANGES.map((item) => (
          <div key={item.mode} className='space-y-2 border border-border bg-card p-5'>
            <div className='text-sm font-medium'>{item.mode}</div>
            <p className='text-xs text-muted-foreground'>
              <strong className='text-foreground'>Surfaces:</strong> {item.surfaces}
            </p>
            <p className='text-xs text-muted-foreground'>
              <strong className='text-foreground'>Text &amp; icons:</strong> {item.ink}
            </p>
            <p className='text-xs text-muted-foreground'>
              <strong className='text-foreground'>Rule:</strong> {item.guardrail}
            </p>
          </div>
        ))}
      </div> */}

      <div className='grid gap-10 lg:grid-cols-1'>
        {PALETTE_GROUPS.map((group) => (
          <div key={group.name} className='space-y-3'>
            <div>
              <div className='h4'>{group.name}</div>
              <p className='mt-1 text-muted-foreground'>{group.role}</p>
            </div>
            <div
              style={
                {
                  '--swatches-length': `repeat(${
                    group.swatches.length < 8 ? group.swatches.length : '7'
                  }, minmax(0, 1fr))`
                } as CSSProperties
              }
              className={`grid grid-cols-3 gap-2 sm:grid-cols-(--swatches-length)`}
            >
              {group.swatches.map((token) => (
                <TokenSwatchTile key={token} token={token} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function DesignerStatesAndContrast() {
  return (
    <>
      <section
        className='w-full space-y-6 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
        aria-labelledby='color-states-heading'
      >
        <header className='max-w-3xl space-y-2'>
          <h2 id='color-states-heading' className='h3'>
            Interaction states
          </h2>
          <p className='text-base leading-6 text-muted-foreground'>
            Hover and selection use subtle translucent overlays instead of fixed gray shades so controls remain clear on
            every surface level.
          </p>
        </header>

        <InteractionStatesDiagram />
      </section>

      <section
        className='w-full space-y-6 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
        aria-labelledby='color-contrast-heading'
      >
        <header className='max-w-3xl space-y-2'>
          <h2 id='color-contrast-heading' className='h3'>
            Accessibility &amp; surface pairing
          </h2>
          <p className='text-base leading-6 text-muted-foreground'>
            Every color pair meets WCAG 2.1 AA contrast. Always combine status hues with an icon or label.
          </p>
        </header>

        <div className='flex flex-col'>
          <div className='grid sm:grid-cols-2 lg:grid-cols-4'>
            {DESIGNER_CONTRAST.map((item) => (
              <div
                key={item.target}
                className='flex aspect-2/1 flex-col justify-between gap-6 bg-card-nested not-last:border-r border-border p-4'
              >
                <span className='h3 tabular-nums text-foreground'>{item.ratio}</span>
                <div className='space-y-1'>
                  <div className='text-sm font-medium text-foreground'>{item.target}</div>
                  <div className='text-xs text-muted-foreground'>{item.tokens}</div>
                </div>
              </div>
            ))}
          </div>

          <ColorPairingDiagram />
        </div>
      </section>
    </>
  )
}

export function DesignerTelemetryStatusMatrix() {
  return (
    <section
      className='w-full space-y-6 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
      aria-labelledby='color-telemetry-heading'
    >
      <header className='max-w-3xl space-y-2'>
        <h2 id='color-telemetry-heading' className='h3'>
          Telemetry &amp; status indicators
        </h2>
        <p className='text-base leading-6 text-muted-foreground'>
          Flight and telemetry states follow a five-level severity matrix. Shape carries the escalation step, while
          color maps to the existing semantic status tokens.
        </p>
      </header>

      <p className='max-w-3xl border border-border bg-card-nested px-4 py-3 text-xs leading-5 text-muted-foreground'>
        Always pair status color with an icon, shape, or concise label for color-blind users and bright screens.
      </p>

      <div className='grid gap-3 md:grid-cols-2 xl:grid-cols-5'>
        {TELEMETRY_STATUS_LEVELS.map((item) => (
          <div key={item.level} className='flex flex-col gap-3 border border-border bg-card p-4'>
            <div className='flex items-center gap-2.5'>
              <span className='flex shrink-0 items-center justify-center' style={{ color: `var(${item.token})` }}>
                {item.icon}
              </span>
              <div className='min-w-0 space-y-0.5'>
                <div className='text-sm font-medium'>{item.level}</div>
                <div className='text-xs text-muted-foreground'>{item.shape}</div>
              </div>
            </div>
            <TokenSwatchTile token={item.token} />
            <div className='space-y-1.5'>
              <p className='text-xs text-muted-foreground'>{item.examples}</p>
              {item.note && (
                <p className='text-xs leading-5 text-muted-foreground'>
                  <strong className='font-medium text-foreground'>Note:</strong> {item.note}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function DesignerColorGuidelinesTab() {
  return (
    <div className='w-full'>
      <section
        className='w-full space-y-6 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
        aria-labelledby='color-elevation-heading'
      >
        <header className='max-w-3xl space-y-2'>
          <h2 id='color-elevation-heading' className='h3'>
            Layering &amp; elevation rules
          </h2>
          <p className='text-base leading-6 text-muted-foreground'>
            Use surface steps (L0–L3) and 1px borders to build hierarchy before adding shadows. Reserve shadows for
            floating menus and modal dialogs.
          </p>
        </header>

        <div className='grid gap-4 lg:grid-cols-2'>
          <Card as='article' aria-labelledby='color-elevation-card' className='relative h-full'>
            <CardHeader className='border-b border-border pb-3'>
              <p className='text-xs sub-heading'>Depth order</p>
              <CardHeading>
                <CardTitle size='h4' role='heading' aria-level={3} id='color-elevation-card'>
                  Elevation hierarchy
                </CardTitle>
                <CardToolbar aria-label='Surface rule'>
                  <Badge variant='outline' count='SURFACES FIRST' />
                </CardToolbar>
              </CardHeading>
            </CardHeader>
            <CardContent className='divide-y divide-border'>
              {ELEVATION_STEPS.map((step) => (
                <div key={step.level} className='space-y-1 py-3 first:pt-0 last:pb-0'>
                  <div className='flex flex-wrap items-baseline justify-between gap-2'>
                    <span className='text-sm font-medium'>{step.level}</span>
                    <span className='text-xs text-muted-foreground'>{step.treatment}</span>
                  </div>
                  <p className='text-xs text-muted-foreground'>{step.where}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card as='article' aria-labelledby='color-high-contrast-card' className='relative h-full'>
            <CardHeader className='border-b border-border pb-3'>
              <p className='text-xs sub-heading'>Contrast scoping</p>
              <CardHeading>
                <CardTitle size='h4' role='heading' aria-level={3} id='color-high-contrast-card'>
                  High-contrast moments
                </CardTitle>
                <CardToolbar aria-label='Contrast scoping'>
                  <Badge status='processing' count='INLINE DARK' />
                </CardToolbar>
              </CardHeading>
            </CardHeader>
            <CardContent className='space-y-3 text-sm text-muted-foreground'>
              <p>
                Use an inline dark panel only for major contrast shifts — such as a dark telemetry rail or 3D map HUD
                inside a light workspace.
              </p>
              <p>
                Use <code>--foreground-inverse</code> for text on solid status fills, and{' '}
                <code>--foreground-static</code> only when ink sits over fixed photos or map tiles.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section
        className='w-full space-y-6 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
        aria-labelledby='color-mistakes-heading'
      >
        <header className='max-w-3xl space-y-2'>
          <h2 id='color-mistakes-heading' className='h3'>
            Common mistakes to avoid
          </h2>
          <p className='text-base leading-6 text-muted-foreground'>
            Check specs against these rules before handing off Light and Dark screen designs.
          </p>
        </header>

        <div className='grid gap-3 md:grid-cols-2'>
          {DESIGNER_MISTAKES.map((item) => (
            <div key={item.dont} className='space-y-1.5 border border-border bg-card p-5'>
              <div className='text-sm font-medium text-destructive'>{item.dont}</div>
              <p className='text-xs leading-5 text-muted-foreground'>{item.why}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
