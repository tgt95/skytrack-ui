import { ArrowRightIcon, CheckIcon } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
  CardToolbar
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const TIERS = [
  {
    step: 'TIER 01',
    title: 'Palette primitives',
    source: 'Raw color scale',
    role: 'Base neutral, brand, status, and chart ramps (--color-neutral-*, --color-blue-*, --color-green-*, --color-orange-*, --color-red-*, --color-amber-*, #7357ff). Value source only — do not apply directly in UI.',
    sample: '--color-neutral-900 · --color-blue-600 · #7357ff'
  },
  {
    step: 'TIER 02',
    title: 'Semantic tokens',
    source: ':root & .dark',
    role: 'Theme-aware surface, ink, border, focus ring, status, chart, and sidebar tokens that carry UI intent and swap values between Light and Dark.',
    sample: '--canvas · --card-nested · --success-subtle · --chart-1'
  }
] as const

const CONCEPT_TERMS = [
  { term: 'Theme', value: ':root / .dark', note: 'Global or inline token scope.' },
  { term: 'Token', value: '--card-nested', note: 'Role-named CSS custom property.' },
  { term: 'Role', value: 'Fixed intent', note: 'Surface, ink, action, or status.' },
  { term: 'Naming', value: '--<role>[-subtle]', note: 'Ink pairs add -foreground.' }
] as const

const ELEVATION_RULES = [
  { level: 'Resting (L0–L3)', token: '1px border-border + surface step', use: 'Canvas, Card, nested groups, Table' },
  { level: 'Subtle lift', token: 'shadow-xs', use: 'Primary Card containers when extra separation helps' },
  { level: 'Floating surface', token: 'shadow-md + bg-popover', use: 'Popover, Menu, Select, Combobox, Command' },
  { level: 'Modal layer', token: 'shadow-lg + bg-card / bg-background', use: 'Dialog, AlertDialog, Drawer' }
] as const
const PITFALLS = [
  {
    avoid: 'bg-secondary on bg-muted in Dark mode',
    instead: 'Use bg-card-nested for L2 panels',
    reason: 'Both --secondary and --muted resolve to #404040 in .dark and disappear into each other.'
  },
  {
    avoid: 'bg-accent/50 or stacked opacity on hover',
    instead: 'Use hover:bg-accent or bg-accent directly',
    reason: '--accent is already a 7% (Light) / 10% (Dark) foreground alpha mix.'
  },
  {
    avoid: 'Raw palette classes (text-amber-600, bg-red-100)',
    instead: 'Use semantic tokens (text-warning, bg-destructive-subtle)',
    reason: 'Raw palette shades do not adapt between Light and Dark themes.'
  },
  {
    avoid: 'Searching for --icon-* tokens',
    instead: 'Apply text-foreground, text-muted-foreground, or text-<status>',
    reason: 'Icons inherit text color tokens directly so strokes and labels stay paired.'
  }
] as const

export function TokenPhilosophySection({
  onOpenColorPage,
  onOpenAllTokens,
  onOpenTokenPicker
}: {
  onOpenColorPage: () => void
  onOpenAllTokens: () => void
  onOpenTokenPicker: () => void
}) {
  return (
    <section
      className='w-full space-y-6 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
      aria-labelledby='token-philosophy-heading'
    >
      <div className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
        <div className='max-w-3xl space-y-2'>
          <h2 id='token-philosophy-heading' className='h3'>
            Token philosophy
          </h2>
          <p className='text-base leading-6 text-muted-foreground'>
            SkyTrack binds components to semantic roles instead of raw hex values, so Light and Dark themes swap
            appearances without changing JSX.
          </p>
        </div>
        <div className='flex flex-wrap gap-2'>
          <Button size='sm' variant='outline' onClick={onOpenColorPage}>
            Color foundations
          </Button>
          <Button size='sm' variant='outline' onClick={onOpenAllTokens}>
            Browse all tokens
          </Button>
          <Button size='sm' variant='secondary' onClick={onOpenTokenPicker}>
            Token picker
          </Button>
        </div>
      </div>

      <div className='grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3'>
        {/* Principle 01 */}
        <Card as='article' aria-labelledby='principle-role-title' className='relative h-full'>
          <CardHeader className='border-b border-border pb-3'>
            <CardHeading>
              <CardTitle size='h5' id='principle-role-title' className='sub-heading text-foreground'>
                01 · Role over value
              </CardTitle>
              <CardToolbar aria-label='Principle 01 tag'>
                <Badge status='processing' count='SEMANTIC' />
              </CardToolbar>
            </CardHeading>
          </CardHeader>
          <CardContent className='flex flex-1 flex-col justify-between gap-4'>
            <div className='space-y-3'>
              <p className='text-sm leading-6 text-muted-foreground'>
                Components target intent (<code>--primary</code>, <code>--card</code>) while <code>:root</code> and{' '}
                <code>.dark</code> supply theme values.
              </p>
              <div className='space-y-2 bg-card-nested p-3 text-foreground'>
                <div className='flex items-center justify-between gap-2 text-xs'>
                  <span className='sub-heading'>Theme swap</span>
                  <code className='font-mono text-muted-foreground'>bg-primary</code>
                </div>
                <div className='flex flex-wrap items-center gap-2'>
                  <span className='inline-flex items-center rounded-(--radius) bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground'>
                    Primary action
                  </span>
                  <span className='inline-flex items-center rounded-(--radius) border border-border bg-card px-2.5 py-1 text-xs text-card-foreground'>
                    Card surface
                  </span>
                </div>
              </div>
            </div>
            <div className='grid grid-cols-2 divide-x divide-border border-t border-border pt-3'>
              <div className='pr-4'>
                <p className='text-xs sub-heading'>Light :root</p>
                <p className='mt-1 font-mono text-sm font-medium tabular-nums'>#7357ff</p>
              </div>
              <div className='pl-4'>
                <p className='text-xs sub-heading'>Dark .dark</p>
                <p className='mt-1 font-mono text-sm font-medium tabular-nums'>#ac9cff</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Principle 02: Paired contrast */}
        <Card as='article' aria-labelledby='principle-contrast-title' className='relative h-full'>
          <CardHeader className='border-b border-border pb-3'>
            <CardHeading>
              <CardTitle size='h5' id='principle-contrast-title' className='sub-heading text-foreground'>
                02 · Paired contrast
              </CardTitle>
              <CardToolbar aria-label='Principle 02 tag'>
                <Badge status='success' variant='subtle' count='WCAG AA' />
              </CardToolbar>
            </CardHeading>
          </CardHeader>
          <CardContent className='flex flex-1 flex-col justify-between gap-4'>
            <div className='space-y-3'>
              <p className='text-sm leading-6 text-muted-foreground'>
                Every surface pairs with matching ink (<code>-foreground</code> or <code>-subtle</code> + status ink)
                and never relies on color alone.
              </p>
              <div className='space-y-2 bg-card-nested p-3 text-foreground'>
                <div className='flex items-center justify-between gap-2 text-xs'>
                  <span className='sub-heading'>Status pairs</span>
                  <code className='font-mono text-muted-foreground'>solid + subtle</code>
                </div>
                <div className='flex flex-wrap items-center gap-2'>
                  <Badge status='success' count='READY' />
                  <Badge status='warning' variant='subtle' count='WIND' />
                  <Badge status='error' variant='subtle' count='FAULT' />
                  <Badge status='info' variant='subtle' count='AUTO' />
                </div>
              </div>
            </div>
            <div className='grid grid-cols-2 divide-x divide-border border-t border-border pt-3'>
              <div className='pr-4'>
                <p className='text-xs sub-heading'>Body text</p>
                <p className='h4 mt-1 tabular-nums'>&gt;= 4.5:1</p>
              </div>
              <div className='pl-4'>
                <p className='text-xs sub-heading'>Borders &amp; ring</p>
                <p className='h4 mt-1 tabular-nums'>&gt;= 3.0:1</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Principle 03: Alternating depth & alpha interaction */}
        <Card
          as='article'
          aria-labelledby='principle-depth-title'
          className='relative h-full lg:col-span-2 xl:col-span-1'
        >
          <CardHeader className='border-b border-border pb-3'>
            <CardHeading>
              <CardTitle size='h5' id='principle-depth-title' className='sub-heading text-foreground'>
                03 · Depth &amp; alpha
              </CardTitle>
              <CardToolbar aria-label='Principle 03 tag'>
                <Badge variant='outline' count='L0–L3' />
              </CardToolbar>
            </CardHeading>
          </CardHeader>
          <CardContent className='flex flex-1 flex-col justify-between gap-4'>
            <div className='space-y-3'>
              <p className='text-sm leading-6 text-muted-foreground'>
                Alternating neutral steps separate layers before shadows; <code>--accent</code> alpha overlays stay
                legible on every layer.
              </p>
              <div className='space-y-1.5 border border-border bg-canvas p-2.5 text-xs'>
                <div className='flex items-center justify-between text-muted-foreground'>
                  <span>L0 Canvas</span>
                  <code className='font-mono'>bg-canvas</code>
                </div>
                <div className='space-y-1.5 border border-border bg-card p-2'>
                  <div className='flex items-center justify-between text-card-foreground'>
                    <span>L1 Card</span>
                    <code className='font-mono text-muted-foreground'>bg-card</code>
                  </div>
                  <div className='flex items-center justify-between rounded-(--radius) bg-accent px-2 py-1 text-accent-foreground'>
                    <span className='font-medium'>Hover / Selected row</span>
                    <CheckIcon aria-hidden='true' className='size-3.5 text-primary' />
                  </div>
                </div>
              </div>
            </div>
            <div className='grid grid-cols-2 divide-x divide-border border-t border-border pt-3'>
              <div className='pr-4'>
                <p className='text-xs sub-heading'>Light --accent</p>
                <p className='h4 mt-1 tabular-nums'>7% ink</p>
              </div>
              <div className='pl-4'>
                <p className='text-xs sub-heading'>Dark --accent</p>
                <p className='h4 mt-1 tabular-nums'>10% ink</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Full-width Showcase Card: Two-tier token model + Concept glossary */}
        <Card
          as='article'
          aria-labelledby='pipeline-card-title'
          className='relative h-full lg:col-span-2 xl:col-span-3'
        >
          <CardHeader className='border-b border-border pb-4'>
            <CardHeading>
              <CardTitle size='h5' id='pipeline-card-title' className='heading'>
                Two-tier token model
              </CardTitle>
              <CardToolbar aria-label='Token model scope'>
                <Badge variant='outline' count='PRIMITIVE -> SEMANTIC' />
              </CardToolbar>
            </CardHeading>
            <CardDescription className='line-clamp-none'>
              Raw palette scales supply color values; semantic tokens bind those values to UI roles across Light and
              Dark themes.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-5'>
            <div className='grid items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]'>
              {TIERS.map((tier, index) => (
                <div key={tier.step} className='contents'>
                  <div className='flex flex-col justify-between gap-3 border border-border bg-card-nested p-4'>
                    <div className='space-y-1.5'>
                      <div className='flex items-center justify-between gap-2'>
                        <span className='text-xs sub-heading'>{tier.step}</span>
                        <code className='font-mono text-xs text-muted-foreground'>{tier.source}</code>
                      </div>
                      <div className='text-sm font-medium text-foreground'>{tier.title}</div>
                      <p className='text-xs leading-5 text-muted-foreground'>{tier.role}</p>
                    </div>
                    <code className='border-t border-border/60 pt-2 font-mono text-xs text-foreground'>
                      {tier.sample}
                    </code>
                  </div>
                  {index < TIERS.length - 1 && (
                    <div className='hidden items-center justify-center lg:flex' aria-hidden='true'>
                      <ArrowRightIcon className='size-4 text-muted-foreground' />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <Separator />

            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border'>
              {CONCEPT_TERMS.map((entry, index) => (
                <div key={entry.term} className={index > 0 ? 'lg:pl-4' : undefined}>
                  <p className='text-xs sub-heading'>{entry.term}</p>
                  <p className='mt-1 font-mono text-sm font-medium text-foreground'>{entry.value}</p>
                  <p className='mt-1 text-xs text-muted-foreground'>{entry.note}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export function TokenPitfallsSection() {
  return (
    <section
      className='w-full space-y-6 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
      aria-labelledby='elevation-pitfalls-heading'
    >
      <div className='max-w-3xl space-y-2'>
        <h2 id='elevation-pitfalls-heading' className='h3'>
          Elevation &amp; usage guardrails
        </h2>
        <p className='text-base leading-6 text-muted-foreground'>
          Rely on surface steps and hairline borders before shadows, and avoid token combinations that collapse contrast
          in Dark mode.
        </p>
      </div>

      <div className='grid gap-4 lg:grid-cols-2'>
        <Card as='article' aria-labelledby='elevation-scale-title' className='relative h-full'>
          <CardHeader className='border-b border-border pb-3'>
            <CardHeading>
              <CardTitle size='h5' id='elevation-scale-title' className='sub-heading text-foreground'>
                Elevation scale
              </CardTitle>
              <CardToolbar aria-label='Elevation rule'>
                <Badge variant='outline' count='SURFACES FIRST' />
              </CardToolbar>
            </CardHeading>
          </CardHeader>
          <CardContent className='divide-y divide-border'>
            {ELEVATION_RULES.map((rule) => (
              <div
                key={rule.level}
                className='flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between'
              >
                <div>
                  <div className='text-sm font-medium'>{rule.level}</div>
                  <div className='text-xs text-muted-foreground'>{rule.use}</div>
                </div>
                <code className='font-mono text-xs text-foreground'>{rule.token}</code>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card as='article' aria-labelledby='common-pitfalls-title' className='relative h-full'>
          <CardHeader className='border-b border-border pb-3'>
            <CardHeading>
              <CardTitle size='h5' id='common-pitfalls-title' className='sub-heading text-foreground'>
                Common pitfalls
              </CardTitle>
              <CardToolbar aria-label='Pitfall rule'>
                <Badge status='warning' variant='subtle' count='AVOID' />
              </CardToolbar>
            </CardHeading>
          </CardHeader>
          <CardContent className='divide-y divide-border'>
            {PITFALLS.map((pitfall) => (
              <div key={pitfall.avoid} className='space-y-1 py-3 first:pt-0 last:pb-0'>
                <div className='flex flex-wrap items-center gap-2 text-xs'>
                  <span className='font-mono text-destructive line-through'>{pitfall.avoid}</span>
                  <span className='text-muted-foreground'>-&gt;</span>
                  <span className='font-mono text-success'>{pitfall.instead}</span>
                </div>
                <p className='text-xs text-muted-foreground'>{pitfall.reason}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
