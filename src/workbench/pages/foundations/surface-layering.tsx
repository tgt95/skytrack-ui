import { useId, useState } from 'react'
import { CheckIcon, CompassIcon, FolderOpenIcon, GearIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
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
import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxValue
} from '@/components/ui/combobox'
import { FieldDescription, FieldLabel, FieldRoot } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup } from '@/components/ui/toggle-group'

type PreviewMode = 'split' | 'light' | 'dark'

type LayerTag = { id: string; value: string }

const LAYER_TAGS: LayerTag[] = [
  { id: 'bvlos', value: 'BVLOS' },
  { id: 'telemetry', value: 'Telemetry' },
  { id: 'preflight', value: 'Preflight' },
  { id: 'thermal', value: 'Thermal' }
]

const NAV_ITEMS = [
  { id: 'routes', label: 'Mission templates', icon: CompassIcon },
  { id: 'logs', label: 'Log analysis', icon: FolderOpenIcon },
  { id: 'prefs', label: 'Airframe limits', icon: GearIcon }
] as const

function LayerStackSpecimen({ theme }: { theme: 'light' | 'dark' }) {
  const inputId = useId()
  const comboboxInputId = useId()
  const [selectedNav, setSelectedNav] = useState<string>('logs')
  const [selectedTags, setSelectedTags] = useState<LayerTag[]>(LAYER_TAGS.slice(0, 3))
  const [waypoint, setWaypoint] = useState('Waypoint Alpha')

  return (
    <div
      className={cn(
        theme === 'dark' && 'dark',
        'rounded-(--radius) border border-border bg-canvas p-4 text-foreground'
      )}
    >
      <div className='mb-3 flex items-center justify-between gap-2'>
        <span className='text-xs sub-heading'>{theme === 'light' ? 'Light' : 'Dark'} · L0 Canvas</span>
        <code className='font-mono text-xs text-muted-foreground'>bg-canvas</code>
      </div>

      {/* Level 1: Primary module card */}
      <Card size='sm'>
        <CardHeader>
          <CardHeading>
            <CardTitle size='h3'>L1 Card</CardTitle>
            <CardToolbar>
              <Button size='sm' variant='secondary'>
                Reset
              </Button>
            </CardToolbar>
          </CardHeading>
          <CardDescription>bg-card · sits directly above canvas</CardDescription>
        </CardHeader>

        <CardContent className='flex flex-col gap-3'>
          {/* Level 2: Dedicated nested card token */}
          <div className='flex flex-col gap-3 rounded-(--radius) border border-border bg-card-nested p-3.5 text-card-nested-foreground'>
            <div className='flex flex-wrap items-center justify-between gap-2'>
              <span className='text-sm font-medium'>L2 Nested group</span>
              <Badge variant='subtle'>bg-card-nested</Badge>
            </div>

            <div className='flex flex-wrap items-center gap-2'>
              <Button size='sm' variant='secondary'>
                Secondary action
              </Button>
              <div className='min-w-48 flex-1'>
                <Combobox<LayerTag, true>
                  items={LAYER_TAGS}
                  multiple
                  value={selectedTags}
                  onValueChange={(value) => setSelectedTags(value)}
                >
                  <ComboboxInputGroup size='sm' shape='chips'>
                    <ComboboxValue>
                      {(value: LayerTag[]) => (
                        <ComboboxChips aria-label='Selected mission tags'>
                          {value.map((tag) => (
                            <ComboboxChip key={tag.id} aria-label={tag.value}>
                              {tag.value}
                              <ComboboxChipRemove aria-label={`Remove ${tag.value}`} />
                            </ComboboxChip>
                          ))}
                          <ComboboxInput id={comboboxInputId} aria-label='Add mission tag' placeholder='' />
                        </ComboboxChips>
                      )}
                    </ComboboxValue>
                  </ComboboxInputGroup>
                </Combobox>
              </div>
            </div>

            <Separator />

            {/* Alpha overlay list items stay legible on any surface level */}
            <div className='flex flex-col gap-1' role='listbox' aria-label='Nested surface menu'>
              {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
                const active = selectedNav === id
                return (
                  <button
                    key={id}
                    type='button'
                    role='option'
                    aria-selected={active}
                    onClick={() => setSelectedNav(id)}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between rounded-(--radius) px-2.5 py-1.5 text-left text-sm transition-colors',
                      'hover:bg-accent hover:text-accent-foreground',
                      active && 'bg-accent font-medium text-accent-foreground'
                    )}
                  >
                    <span className='flex items-center gap-2'>
                      <Icon aria-hidden='true' className='size-4 text-muted-foreground' />
                      <span>{label}</span>
                    </span>
                    {active && <CheckIcon aria-hidden='true' className='size-3.5 text-primary' />}
                  </button>
                )
              })}
            </div>

            {/* Level 3: Flip back to bg-card (Carbon alternating pattern) */}
            <div className='rounded-(--radius) border border-border bg-card p-3'>
              <FieldRoot>
                <FieldLabel htmlFor={inputId}>L3 Deep group · bg-card</FieldLabel>
                <Input
                  id={inputId}
                  size='sm'
                  value={waypoint}
                  onChange={(event) => setWaypoint(event.target.value)}
                  className='bg-card-nested'
                />
                <FieldDescription>
                  Alternating back to card separates L3 from L2 without a fourth surface token.
                </FieldDescription>
              </FieldRoot>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

/**
 * Reference specimen in Sheet showing how SkyTrack UI nests up to four surface levels
 * cleanly on the Shadcn base across light and dark themes.
 */
export function SurfaceLayering() {
  const [mode, setMode] = useState<PreviewMode>('split')

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <div className='flex flex-wrap items-center gap-2 text-xs text-muted-foreground'>
          <span>L0</span>
          <code>bg-canvas</code>
          <span>→ L1</span>
          <code>bg-card</code>
          <span>→ L2</span>
          <code>bg-card-nested</code>
          <span>→ L3</span>
          <code>bg-card</code>
        </div>

        <ToggleGroup
          variant='segmented'
          size='sm'
          multiple={false}
          aria-label='Surface layering theme preview'
          value={[mode]}
          onValueChange={(values) => {
            const next = values[0] as PreviewMode | undefined
            if (next) setMode(next)
          }}
        >
          <Toggle value='split'>Light + Dark</Toggle>
          <Toggle value='light'>Light</Toggle>
          <Toggle value='dark'>Dark</Toggle>
        </ToggleGroup>
      </div>

      <div className={cn('grid gap-4', mode === 'split' && 'lg:grid-cols-2')}>
        {(mode === 'split' || mode === 'light') && <LayerStackSpecimen theme='light' />}
        {(mode === 'split' || mode === 'dark') && <LayerStackSpecimen theme='dark' />}
      </div>
    </div>
  )
}
