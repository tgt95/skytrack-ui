import { useEffect, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'
import { GridFrame } from '@/workbench/shell/grid-frame'
import { SPECS } from '@/workbench/data/component-specs'
import { readSheetUrl, replaceSheetUrl } from '@/workbench/pages/sheet/sheet-url'
import { ComponentLevelRow } from '@/workbench/pages/sheet/panels/specimen-row'
import { SheetHeader, SheetFilterControls } from '@/workbench/pages/sheet/panels/sheet-header-controls'

/**
 * Sheet — a reference page for every variant axis and size each component exposes.
 * Values are copied from the component definitions so the sheet stays current.
 */

/* -------------------------------------------------------------- Components */

export function Sheet({ className, onBackToTools }: { className?: string; onBackToTools?: () => void }) {
  const [urlState] = useState(() => readSheetUrl(window.location.search, SPECS))
  const [query, setQuery] = useState('')
  const [selectedComponentIds, setSelectedComponentIds] = useState<string[]>(() =>
    urlState.componentId ? [urlState.componentId] : ['all']
  )

  useEffect(() => {
    if (!urlState.componentId) return
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(urlState.componentId!)?.scrollIntoView({ block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [urlState.componentId])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SPECS
    return SPECS.filter((spec) => {
      const haystack = [
        spec.title,
        spec.group,
        ...(spec.axes?.flatMap((axis) => [axis.name, ...axis.values]) ?? []),
        ...(spec.states ?? [])
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [query])

  const specs = useMemo(() => [...filtered].sort((a, b) => a.title.localeCompare(b.title)), [filtered])
  const visibleSpecs = selectedComponentIds.includes('all')
    ? specs
    : specs.filter((spec) => selectedComponentIds.includes(spec.id))

  return (
    <div className={cn('flex min-w-0 flex-col', className)}>
      <SheetHeader onBackToTools={onBackToTools} />

      <GridFrame>
        <div className='mx-auto w-full max-w-7xl divide-y divide-border/60 px-8'>
          <section className='flex flex-col gap-6 py-14'>
            <SheetFilterControls
              query={query}
              onQueryChange={setQuery}
              specs={specs}
              selectedComponentIds={selectedComponentIds}
              onSelectedComponentIdsChange={setSelectedComponentIds}
            />

            <div className='flex flex-col gap-10'>
              {visibleSpecs.map((spec) => (
                <ComponentLevelRow
                  key={spec.id}
                  spec={spec}
                  initialAxes={urlState.componentId === spec.id ? urlState.axes : undefined}
                  initialState={urlState.componentId === spec.id ? urlState.state : undefined}
                  onConfigurationChange={(componentId, axes, state) =>
                    replaceSheetUrl({ componentId, axes, state }, SPECS)
                  }
                />
              ))}
            </div>
          </section>
        </div>
      </GridFrame>
    </div>
  )
}
