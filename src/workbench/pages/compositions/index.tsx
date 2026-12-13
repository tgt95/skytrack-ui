import * as React from 'react'
import { DesktopIcon, DeviceMobileIcon, DeviceTabletIcon } from '@phosphor-icons/react'
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle
} from '@/components/ui/code-block'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress, ProgressIndicator, ProgressTrack } from '@/components/ui/progress'
import { Tabs, TabsList, TabsTab } from '@/components/ui/tabs'

type Viewport = 'desktop' | 'tablet' | 'mobile'

const viewportWidths: Record<Viewport, string> = {
  desktop: 'w-full max-w-[58rem]',
  tablet: 'w-full max-w-[42rem]',
  mobile: 'w-full max-w-[24rem]'
}

const sampleCode = {
  repeated: `const vehicles = [\n  { name: 'Atlas 04', status: 'Active', battery: 84 },\n  { name: 'Atlas 12', status: 'Charging', battery: 62 },\n  { name: 'Atlas 18', status: 'Active', battery: 91 },\n]\n\n<section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">\n  {vehicles.map((vehicle) => (\n    <VehicleCard key={vehicle.name} vehicle={vehicle} />\n  ))}\n</section>`,
  mixed: `<main className="grid gap-4 lg:grid-cols-3">\n  <FleetSummary className="lg:col-span-2" />\n  <MissionStatus />\n  <ActivityFeed className="lg:col-span-2" />\n  <WeatherConditions />\n</main>`,
  nested: `<Card>\n  <CardHeader>Mission readiness</CardHeader>\n  <CardContent>\n    <div className="rounded-lg bg-card-nested p-4">\n      <Checklist />\n    </div>\n  </CardContent>\n</Card>`
}

function VehicleCard ({ name, status, battery }: { name: string; status: string; battery: number }) {
  return (
    <Card size='sm' className='gap-3'>
      <CardHeader className='gap-2'>
        <div className='flex items-center justify-between gap-2'>
          <CardTitle size='h3'>{name}</CardTitle>
          <Badge variant='subtle' status={status === 'Active' ? 'success' : 'info'}>
            {status}
          </Badge>
        </div>
        <CardDescription>Survey drone · North sector</CardDescription>
      </CardHeader>
      <CardContent className='flex items-center justify-between text-sm'>
        <span className='text-muted-foreground'>Battery</span>
        <span className='font-medium tabular-nums'>{battery}%</span>
      </CardContent>
    </Card>
  )
}

function RepeatedCardsPreview ({ viewport }: { viewport: Viewport }) {
  const columns = viewport === 'desktop' ? 'grid-cols-3' : viewport === 'tablet' ? 'grid-cols-2' : 'grid-cols-1'
  return (
    <div className={`grid ${columns} gap-4`}>
      <VehicleCard name='Atlas 04' status='Active' battery={84} />
      <VehicleCard name='Atlas 12' status='Charging' battery={62} />
      <VehicleCard name='Atlas 18' status='Active' battery={91} />
    </div>
  )
}

function MetricCard ({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <Card size='sm' className='gap-2'>
      <CardHeader>
        <CardDescription>{label}</CardDescription>
        <CardTitle size='h3'>{value}</CardTitle>
      </CardHeader>
      <p className='m-0 text-xs text-muted-foreground'>{detail}</p>
    </Card>
  )
}

function MixedModulesPreview ({ viewport }: { viewport: Viewport }) {
  const columns = viewport === 'desktop' ? 'grid-cols-3' : 'grid-cols-1'
  const spanTwo = viewport === 'desktop' ? 'col-span-2' : ''
  return (
    <div className={`grid ${columns} gap-4`}>
      <Card size='sm' className={`${spanTwo} gap-4`}>
        <CardHeader>
          <CardTitle size='h3'>Fleet overview</CardTitle>
          <CardDescription>Live operational summary</CardDescription>
        </CardHeader>
        <div className={`grid ${viewport === 'desktop' ? 'grid-cols-3' : 'grid-cols-1 sm:grid-cols-3'} gap-3`}>
          <MetricCard label='In flight' value='08' detail='Across 3 missions' />
          <MetricCard label='Ready' value='12' detail='Available vehicles' />
          <MetricCard label='Needs review' value='02' detail='Before next launch' />
        </div>
      </Card>
      <Card size='sm'>
        <CardHeader>
          <CardTitle size='h3'>Mission status</CardTitle>
          <CardDescription>North sector · Updated now</CardDescription>
        </CardHeader>
        <div className='flex flex-col gap-2'>
          <div className='flex items-center justify-between text-sm'>
            <span>Perimeter scan</span>
            <Badge variant='subtle' status='processing'>
              In progress
            </Badge>
          </div>
          <Progress value={68} aria-label='Mission progress'>
            <ProgressTrack>
              <ProgressIndicator />
            </ProgressTrack>
          </Progress>
          <p className='m-0 text-xs text-muted-foreground'>68% complete · 14 min remaining</p>
        </div>
      </Card>
      <Card size='sm' className={`${spanTwo} gap-3`}>
        <CardHeader>
          <CardTitle size='h3'>Recent activity</CardTitle>
          <CardDescription>Updates from your fleet</CardDescription>
        </CardHeader>
        <div className='flex items-center justify-between border-t border-border pt-3 text-sm'>
          <span>Atlas 04 completed waypoint 18</span>
          <span className='text-muted-foreground'>2 min</span>
        </div>
        <div className='flex items-center justify-between border-t border-border pt-3 text-sm'>
          <span>Atlas 12 returned to charging dock</span>
          <span className='text-muted-foreground'>8 min</span>
        </div>
      </Card>
      <Card size='sm'>
        <CardHeader>
          <CardTitle size='h3'>Conditions</CardTitle>
          <CardDescription>North sector</CardDescription>
        </CardHeader>
        <div className='flex items-baseline gap-2'>
          <span className='h2'>18°</span>
          <span className='text-sm text-muted-foreground'>Clear · Wind 6 km/h</span>
        </div>
      </Card>
    </div>
  )
}

function NestedSurfacesPreview () {
  return (
    <Card className='max-w-2xl'>
      <CardHeader>
        <CardTitle size='h3'>Mission readiness</CardTitle>
        <CardDescription>Complete checks before dispatch</CardDescription>
      </CardHeader>
      <CardContent className='space-y-3'>
        <div className='rounded-(--radius) bg-card-nested p-4 text-foreground'>
          <div className='flex flex-col gap-1'>
            <div className='flex items-center justify-between gap-3'>
              <p className='text-lg font-medium'>Pre-flight checklist</p>
              <Badge variant='default' status='success'>
                3 of 4 complete
              </Badge>
            </div>
            <p className='text-sm text-muted-foreground'>Vehicle Atlas 04</p>
          </div>
          <div className='mt-4 text-sm'>
            <div className='flex items-center justify-between rounded-(--radius) bg-card px-3 py-2 border border-border not-last:border-b-0'>
              Battery health
              <Badge variant='subtle' status='success'>
                Ready
              </Badge>
            </div>
            <div className='flex items-center justify-between rounded-(--radius) bg-card px-3 py-2 border border-border not-last:border-b-0'>
              Propulsion system
              <Badge variant='subtle' status='warning'>
                Warning
              </Badge>
            </div>
            <div className='flex items-center justify-between rounded-(--radius) bg-card px-3 py-2 border border-border not-last:border-b-0'>
              Navigation lock
              <Badge variant='subtle' status='success'>
                Ready
              </Badge>
            </div>
          </div>
        </div>
        <div className='flex justify-end'>
          <Button>Review mission</Button>
        </div>
      </CardContent>
    </Card>
  )
}

function CompositionBlock ({
  id,
  title,
  description,
  code,
  children
}: {
  id: string
  title: string
  description: string
  code: string
  children: (viewport: Viewport) => React.ReactNode
}) {
  const [mode, setMode] = React.useState('preview')
  const [viewport, setViewport] = React.useState<Viewport>('desktop')
  return (
    <section aria-labelledby={`${id}-title`} className='overflow-hidden rounded-xl border border-border bg-background'>
      <div className='flex flex-wrap items-center gap-4 border-b border-border px-4 py-3 sm:px-5'>
        <Tabs value={mode} onValueChange={setMode} className='w-fit'>
          <TabsList variant='filled' size='sm' showIndicator={false} aria-label={`${title} view`}>
            <TabsTab value='preview'>Preview</TabsTab>
            <TabsTab value='code'>Code</TabsTab>
          </TabsList>
        </Tabs>
        <div className='min-w-0 flex-1 border-s border-border ps-4'>
          <h2 id={`${id}-title`} className='m-0 truncate text-sm font-medium'>
            {title}
          </h2>
          <p className='m-0 mt-0.5 truncate text-xs text-muted-foreground'>{description}</p>
        </div>
        {mode === 'preview' && (
          <div
            className='flex items-center gap-1 rounded-(--radius) border border-border p-1'
            aria-label='Preview width'
          >
            {(
              [
                ['desktop', DesktopIcon, 'Desktop'],
                ['tablet', DeviceTabletIcon, 'Tablet'],
                ['mobile', DeviceMobileIcon, 'Mobile']
              ] as const
            ).map(([size, Icon, label]) => (
              <Button
                key={size}
                type='button'
                size='icon-xs'
                variant={viewport === size ? 'secondary' : 'ghost'}
                aria-label={label}
                aria-pressed={viewport === size}
                onClick={() => setViewport(size)}
              >
                <Icon aria-hidden size={16} />
              </Button>
            ))}
          </div>
        )}
      </div>
      {mode === 'preview' ? (
        <div className='min-h-72 bg-canvas p-4 sm:p-6'>
          <div className={`mx-auto transition-[max-width] duration-200 ${viewportWidths[viewport]}`}>
            {children(viewport)}
          </div>
        </div>
      ) : (
        <div className='bg-canvas p-4 sm:p-6'>
          <CodeBlock className='mx-auto w-full max-w-4xl'>
            <CodeBlockHeader>
              <CodeBlockTitle>{id}.tsx</CodeBlockTitle>
              <CodeBlockActions>
                <CodeBlockCopyButton value={code} />
              </CodeBlockActions>
            </CodeBlockHeader>
            <CodeBlockContent language='tsx'>{code}</CodeBlockContent>
          </CodeBlock>
        </div>
      )}
    </section>
  )
}

export function PageCompositions () {
  return (
    <div className='mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pt-6 sm:px-6 lg:px-8'>
      <div className='flex flex-col gap-6'>
        <CompositionBlock
          id='repeated-cards'
          title='Repeated cards'
          description='Same-kind sibling cards on a shared page canvas'
          code={sampleCode.repeated}
        >
          {(viewport) => <RepeatedCardsPreview viewport={viewport} />}
        </CompositionBlock>
        <CompositionBlock
          id='mixed-modules'
          title='Mixed page modules'
          description='Distinct modules with consistent top-level surface depth'
          code={sampleCode.mixed}
        >
          {(viewport) => <MixedModulesPreview viewport={viewport} />}
        </CompositionBlock>
        <CompositionBlock
          id='nested-surfaces'
          title='Nested surfaces'
          description='A grouped surface inside a primary card'
          code={sampleCode.nested}
        >
          {() => <NestedSurfacesPreview />}
        </CompositionBlock>
      </div>
    </div>
  )
}
