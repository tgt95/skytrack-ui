import { PageBreadcrumbs } from '@/workbench/shell/page-breadcrumbs'
import { PageHeader } from '@/workbench/shell/page-header'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import type { ReactNode } from 'react'
import { ToggleGroup } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import { focusRing } from '@/lib/focus-ring'
import { SPECS, type ComponentSpec } from '@/workbench/data/component-specs'
import { CheckIcon, MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react'

const AXIS_COUNT = SPECS.reduce((n, spec) => n + (spec.axes?.length ?? 0), 0)
const OPTION_COUNT = SPECS.reduce((n, spec) => n + (spec.axes?.reduce((m, axis) => m + axis.values.length, 0) ?? 0), 0)

function ChoiceStyleToggle({ value, selected, children }: { value: string; selected: boolean; children: ReactNode }) {
  return (
    <Toggle
      value={value}
      size='sm'
      variant='default'
      className={cn(
        'min-h-8 cursor-pointer select-none gap-2 rounded-(--radius) border border-input bg-background px-3 py-1 text-sm font-medium text-foreground',
        'hover:bg-accent hover:text-accent-foreground',
        'data-pressed:border-primary data-pressed:bg-primary data-pressed:text-(--foreground-inverse)',
        'data-pressed:hover:bg-primary/90 data-pressed:hover:text-(--foreground-inverse)',
        focusRing
      )}
    >
      {selected && <CheckIcon aria-hidden='true' className='size-3.5 shrink-0' weight='bold' />}
      {children}
    </Toggle>
  )
}

function Chip({ children, shaded }: { children: ReactNode; shaded?: boolean }) {
  return (
    <code
      className={cn(
        'inline-flex items-center border px-1.5 py-0.5  leading-4',
        shaded ? 'border-foreground/60 bg-muted font-medium text-foreground' : 'border-border text-muted-foreground'
      )}
    >
      {children}
    </code>
  )
}

function SheetLegend() {
  return (
    <p className='flex flex-wrap items-center gap-2 text-xs text-muted-foreground'>
      <Chip shaded>default</Chip>
      <span>= component default. Select values to update the combined preview.</span>
      <Chip>All</Chip>
      <span>shows every size side by side.</span>
      <span className='hidden sm:inline'>·</span>
      <span>Combination count multiplies listed axis values.</span>
    </p>
  )
}

export function SheetHeader({ onBackToTools }: { onBackToTools?: () => void }) {
  return (
    <PageHeader
      top={
        <PageBreadcrumbs items={[{ label: 'Tools', href: '/tools', onClick: onBackToTools }, { label: 'UI sheet' }]} />
      }
      title='UI sheet'
      description={
        <span className='block max-w-2xl'>
          See each component&apos;s configurable variants, prop values and combination count. <br />
          Change a value to inspect the combined preview before adding a one-off style.
        </span>
      }
      bottom={
        <dl className='grid grid-cols-2 border border-border bg-card sm:grid-cols-3'>
          {[
            [String(SPECS.length), 'components'],
            [String(AXIS_COUNT), 'configurable props'],
            [String(OPTION_COUNT), 'prop values']
          ].map(([value, label]) => (
            <div
              key={label}
              className='flex flex-col justify-between aspect-2/1 p-6 not-last:border-r not-last:border-border'
            >
              <dt className='text-xs sub-heading'>{label}</dt>
              <dd className='h2 tabular-nums'>{value}</dd>
            </div>
          ))}
        </dl>
      }
    />
  )
}

export function SheetFilterControls({
  query,
  onQueryChange,
  specs,
  selectedComponentIds,
  onSelectedComponentIdsChange
}: {
  query: string
  onQueryChange: (query: string) => void
  specs: ComponentSpec[]
  selectedComponentIds: string[]
  onSelectedComponentIdsChange: (ids: string[]) => void
}) {
  const onSelectionChange = (values: (string | number)[]) => {
    const nextValues = values.map(String)
    const nextSelection = nextValues.includes('all')
      ? selectedComponentIds.includes('all') && nextValues.length > 1
        ? nextValues.filter((value) => value !== 'all')
        : ['all']
      : nextValues.length > 0
        ? nextValues
        : ['all']
    const anchorElement = document.getElementById('component-filter-group')
    const top = anchorElement?.getBoundingClientRect().top
    onSelectedComponentIdsChange(nextSelection)
    if (anchorElement && top !== undefined) {
      window.requestAnimationFrame(() => {
        const topDelta = anchorElement.getBoundingClientRect().top - top
        if (Math.abs(topDelta) > 2) window.scrollBy(0, topDelta)
      })
    }
  }

  return (
    <>
      <div className='flex scroll-mt-20 py-6 md:flex-col gap-4'>
        <div className='w-full'>
          <Input
            startAdornment={<MagnifyingGlassIcon />}
            endAdornment={
              query !== '' && (
                <Button size='icon-xs' variant='ghost' aria-label='Clear filter' onClick={() => onQueryChange('')}>
                  <XIcon />
                </Button>
              )
            }
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder='Filter components/ values'
          />
        </div>
        <div className='flex flex-col gap-3'>
          <div id='component-filter-group' data-component-filter-anchor>
            <ToggleGroup
              multiple
              aria-label='Filter components'
              value={selectedComponentIds}
              className='h-auto flex-wrap items-center gap-1.5 rounded-none border-0'
              onValueChange={onSelectionChange}
            >
              <ChoiceStyleToggle value='all' selected={selectedComponentIds.includes('all')}>
                All
              </ChoiceStyleToggle>
              {specs.map((spec) => (
                <ChoiceStyleToggle key={spec.id} value={spec.id} selected={selectedComponentIds.includes(spec.id)}>
                  {spec.title}
                </ChoiceStyleToggle>
              ))}
            </ToggleGroup>
          </div>
          <SheetLegend />
        </div>
      </div>

      {specs.length === 0 && <p className='text-sm text-muted-foreground'>No component matches “{query}”.</p>}
    </>
  )
}
