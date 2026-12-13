import { CheckIcon, InfoIcon, StarIcon, WarningCircleIcon, WarningIcon } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardHeading, CardTitle, CardToolbar } from '@/components/ui/card'
import { DataTable, type DataTableColumnDef } from '@/components/ui/data-table'

const DESIGNER_RANGES = [
  {
    mode: 'Light mode',
    surfaces: 'Alternates crisp White and soft Neutral steps from L0 canvas through L3 nested groups.',
    ink: 'Deep charcoal ink for primary reading; medium neutral for captions and labels.',
    guardrail: 'Avoid midtone gray fills behind cards or body copy.'
  },
  {
    mode: 'Dark mode',
    surfaces: 'Starts on deep charcoal canvas and steps one shade lighter with each nested container.',
    ink: 'Off-white ink for primary reading; soft light gray for secondary metadata.',
    guardrail: 'Do not place a darker container on top of a lighter container unless creating an inverse moment.'
  }
] as const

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

const DESIGNER_STATES = [
  {
    state: 'Hover',
    rule: 'Applies a soft foreground tint (7% in Light, 10% in Dark) so rows and buttons respond evenly on every surface level.'
  },
  {
    state: 'Pressed / Active',
    rule: 'Slightly deepens solid brand buttons or holds the highlighted row tint while pressed.'
  },
  {
    state: 'Selected',
    rule: 'Marks chosen list items with the accent fill and medium weight; promotes active tabs or toggles to Secondary or Primary.'
  },
  {
    state: 'Focus',
    rule: 'Keyboard focus shows a clear 2px outline (--ring) that meets >= 3:1 contrast against adjacent surfaces.'
  },
  {
    state: 'Disabled',
    rule: 'Fades control to 50% opacity and removes hover/focus. Add a tooltip when the reason is not obvious.'
  }
] as const

const DESIGNER_CONTRAST = [
  { ratio: '>= 4.5:1', target: 'Body & small text (< 24px)', tokens: '--foreground, --muted-foreground, status text' },
  { ratio: '>= 3.0:1', target: 'Large headings (>= 24px)', tokens: 'Display & section headings on canvas/card' },
  { ratio: '>= 3.0:1', target: 'Boundaries & focus', tokens: '--border-strong, --input, --ring' },
  { ratio: '>= 3.0:1', target: 'Charts & status cues', tokens: '--chart-1..10 + icon or text label' }
] as const

type PairingRow = { surface: string; ink: string; where: string }

const DESIGNER_PAIRINGS: PairingRow[] = [
  {
    surface: '--canvas / --background',
    ink: '--foreground / --muted-foreground',
    where: 'Page shell & main reading area'
  },
  { surface: '--card', ink: '--card-foreground / --muted-foreground', where: 'L1 & L3 containers' },
  { surface: '--card-nested', ink: '--foreground / --muted-foreground', where: 'L2 nested sub-panels inside cards' },
  { surface: '--popover', ink: '--popover-foreground', where: 'Menus, selects, popovers' },
  { surface: '--primary', ink: '--primary-foreground', where: 'Primary CTA buttons & active switches' },
  {
    surface: '--success | --warning | --destructive | --info',
    ink: '--foreground-inverse',
    where: 'Solid status badges'
  },
  {
    surface: '--*-subtle (status tint)',
    ink: '--success | --warning | --destructive | --info | --favorite',
    where: 'Soft status banners & chips'
  }
]

const PAIRING_COLUMNS: DataTableColumnDef<PairingRow>[] = [
  {
    accessorKey: 'surface',
    header: 'Surface token',
    meta: { wrap: true },
    cell: ({ row }) => <code className='font-mono text-xs text-foreground'>{row.original.surface}</code>
  },
  {
    accessorKey: 'ink',
    header: 'Paired text token',
    meta: { wrap: true },
    cell: ({ row }) => <code className='font-mono text-xs text-foreground'>{row.original.ink}</code>
  },
  {
    accessorKey: 'where',
    header: 'Where to use',
    meta: { wrap: true },
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.where}</span>
  }
]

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

      <div className='grid gap-4 lg:grid-cols-2'>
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
      </div>

      <div className='grid gap-4 lg:grid-cols-2'>
        {PALETTE_GROUPS.map((group) => (
          <div key={group.name} className='space-y-3 border border-border bg-card p-5'>
            <div>
              <div className='text-sm font-medium'>{group.name}</div>
              <p className='mt-1 text-xs text-muted-foreground'>{group.role}</p>
            </div>
            <div className='grid grid-cols-3 gap-2 sm:grid-cols-6'>
              {group.swatches.map((token) => (
                <div key={token} className='space-y-1'>
                  <div
                    className='h-8 w-full border border-border'
                    style={{ backgroundColor: `var(${token})` }}
                    aria-hidden='true'
                  />
                  <div className='truncate font-mono text-[11px] text-muted-foreground'>{token}</div>
                </div>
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

        <div className='divide-y divide-border border border-border bg-card'>
          {DESIGNER_STATES.map((item) => (
            <div key={item.state} className='grid gap-2 p-4 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-6'>
              <div className='text-sm font-medium'>{item.state}</div>
              <p className='text-sm text-muted-foreground'>{item.rule}</p>
            </div>
          ))}
        </div>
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

        <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {DESIGNER_CONTRAST.map((item) => (
            <div key={item.target} className='flex flex-col justify-between gap-2 border border-border bg-card p-4'>
              <div>
                <div className='text-2xl font-medium tracking-tight'>{item.ratio}</div>
                <div className='mt-1 text-sm font-medium'>{item.target}</div>
              </div>
              <div className='border-t border-border/60 pt-2 text-xs text-muted-foreground'>{item.tokens}</div>
            </div>
          ))}
        </div>

        <div className='flex flex-wrap items-center gap-3 border border-border bg-card p-4 text-xs'>
          <span className='inline-flex items-center gap-1.5 rounded-(--radius) border border-success/30 bg-success-subtle px-2.5 py-1 text-success'>
            <CheckIcon aria-hidden='true' className='size-3.5' />
            RTK Fixed
          </span>
          <span className='inline-flex items-center gap-1.5 rounded-(--radius) border border-warning/30 bg-warning-subtle px-2.5 py-1 text-warning'>
            <WarningIcon aria-hidden='true' className='size-3.5' />
            Battery &lt; 30%
          </span>
          <span className='inline-flex items-center gap-1.5 rounded-(--radius) border border-destructive/30 bg-destructive-subtle px-2.5 py-1 text-destructive'>
            <WarningCircleIcon aria-hidden='true' className='size-3.5' />
            Geofence breach
          </span>
          <span className='inline-flex items-center gap-1.5 rounded-(--radius) border border-info/30 bg-info-subtle px-2.5 py-1 text-info'>
            <InfoIcon aria-hidden='true' className='size-3.5' />
            Autonomous
          </span>
          <span className='inline-flex items-center gap-1.5 rounded-(--radius) border border-favorite/30 bg-favorite-subtle px-2.5 py-1 text-favorite'>
            <StarIcon aria-hidden='true' className='size-3.5' />
            Saved route
          </span>
        </div>

        <DataTable
          size='lg'
          data={DESIGNER_PAIRINGS}
          columns={PAIRING_COLUMNS}
          getRowId={(row) => row.surface}
          renderSearch={() => null}
          renderColumnVisibility={() => null}
          renderPagination={() => null}
          showRowCount={false}
          tableContainerClassName='[&_table]:table-fixed [&_table]:w-full'
        />
      </section>
    </>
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
