import { Suspense, lazy } from 'react'
import { Badge } from '@/components/ui/badge'
import { GROUP_ORDER, demos } from './app/registry'
import { type DemoMeta } from './demo'
import { ThumbnailPreview } from './app/thumbnails'
import { designerGuidelinesBySlug, guidelinesBySlug } from './component-guidelines'

const DroneBlueprintHero = lazy(() =>
  import('./hero/DroneBlueprintHero').then((m) => ({ default: m.DroneBlueprintHero }))
)

export interface ComponentsCatalogProps {
  dark: boolean
  query: string
  filtered: DemoMeta[]
  onSelectComponent: (id: string) => void
  onOpenShowcase: () => void
}

export function ComponentsCatalog({
  dark,
  query,
  filtered,
  onSelectComponent,
  onOpenShowcase
}: ComponentsCatalogProps) {
  const showHero = query.trim() === ''

  return (
    <>
      {showHero && (
        <Suspense
          fallback={
            <div className='flex h-[calc(100vh-3.5rem)] min-h-[520px] w-full items-center justify-center border-b border-border bg-background font-mono text-xs text-muted-foreground'>
              Loading 3D blueprint...
            </div>
          }
        >
          <DroneBlueprintHero
            dark={dark}
            componentCount={demos.length}
            onBrowseCatalog={() =>
              document.getElementById('components-catalog')?.scrollIntoView({ behavior: 'smooth' })
            }
            onOpenShowcase={onOpenShowcase}
          />
        </Suspense>
      )}
      <div id='components-catalog' className='mx-auto max-w-[1600px] space-y-32 px-6 py-10 sm:px-8'>
        <div className='flex flex-col gap-2'>
          <div className={showHero ? 'h2' : 'h1'}>All components</div>
          <div className='max-w-2xl text-base text-muted-foreground'>
            Browse by category or search for a component to view its examples and guidance.
          </div>
        </div>
        {GROUP_ORDER.map((group) => {
          const items = filtered.filter((d) => d.group === group)
          return items.length ? (
            <section key={group} className='space-y-4'>
              <div className='h3'>{group}</div>
              <div className='grid gap-5 sm:grid-cols-2 xl:grid-cols-3'>
                {items.map((d) => (
                  <div
                    key={d.id}
                    role='link'
                    tabIndex={0}
                    onClick={() => onSelectComponent(d.id)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        onSelectComponent(d.id)
                      }
                    }}
                    className='cursor-pointer overflow-hidden rounded-(--radius) border border-border bg-card text-left hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-primary'
                  >
                    <div
                      className={`showcase-thumbnail thumbnail-${d.id} flex h-64 items-center justify-center overflow-hidden bg-(--canvas) p-6`}
                    >
                      <div
                        className={`pointer-events-none flex w-full items-center justify-center ${
                          d.id === 'radio-group' || d.id === 'switch' ? '[&>*]:!w-fit' : ''
                        }`}
                      >
                        <ThumbnailPreview demo={d} />
                      </div>
                    </div>
                    <div className='flex items-center justify-between gap-3 border-t border-border p-4'>
                      <span className='font-medium'>{d.title}</span>
                      <Badge
                        size='sm'
                        count={
                          guidelinesBySlug[d.id] || designerGuidelinesBySlug[d.id] ? 'Guidelines' : 'No guidelines'
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : null
        })}
      </div>
    </>
  )
}
