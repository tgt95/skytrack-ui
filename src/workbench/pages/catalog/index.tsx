import { Badge } from '@/components/ui/badge'
import { GROUP_ORDER } from '@/workbench/shell/registry'
import { type DemoMeta } from '@/workbench/shared/demo'
import { ThumbnailPreview } from '@/workbench/shared/thumbnails'
import { designerGuidelinesBySlug, guidelinesBySlug } from '@/workbench/shared/guidelines'

export interface ComponentsCatalogProps {
  filtered: DemoMeta[]
  onSelectComponent: (id: string) => void
}

export function ComponentsCatalog({ filtered, onSelectComponent }: ComponentsCatalogProps) {
  return (
    <>
      <div
        id='components-catalog'
        className='mx-auto max-w-7xl divide-y divide-border not-first:border-y border-border'
      >
        {GROUP_ORDER.map((group) => {
          const items = filtered.filter((demo) => demo.group === group)
          return items.length ? (
            <section key={group} className='space-y-4 px-6 py-10 sm:px-8 sm:py-14'>
              <h2 className='h3'>{group}</h2>
              <div className='grid gap-5 sm:grid-cols-2 xl:grid-cols-3'>
                {items.map((demo) => (
                  <div
                    key={demo.id}
                    role='link'
                    tabIndex={0}
                    onClick={() => onSelectComponent(demo.id)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        onSelectComponent(demo.id)
                      }
                    }}
                    className='cursor-pointer overflow-hidden rounded-(--radius) border border-border bg-card text-left hover:-translate-y-0.5 hover:shadow-xs hover:border-border-strong focus-visible:outline-2 focus-visible:outline-primary transition-all'
                  >
                    <div
                      className={`showcase-thumbnail thumbnail-${demo.id} flex h-64 items-center justify-center overflow-hidden bg-card-nested p-6`}
                    >
                      <div
                        className={`pointer-events-none flex w-full items-center justify-center ${
                          demo.id === 'radio-group' || demo.id === 'switch' ? '[&>*]:!w-fit' : ''
                        }`}
                      >
                        <ThumbnailPreview demo={demo} />
                      </div>
                    </div>
                    <div className='flex items-center justify-between gap-3 border-t border-border px-4 py-3'>
                      <div className='font-medium'>{demo.title}</div>
                      <Badge
                        count={
                          guidelinesBySlug[demo.id] || designerGuidelinesBySlug[demo.id]
                            ? 'Guidelines'
                            : 'No guidelines'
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
