import { useRef, useState } from 'react'
import { ChoiceButton, ChoiceGroup } from '@/components/ui/choice-button'
import { renderConfiguredSpecimen, renderStateSpecimen } from '@/workbench/pages/sheet/specimens/registry'
import { SPECS, type ComponentSpec } from '@/workbench/data/component-specs'
import { buildSheetSnippet } from '@/workbench/pages/sheet/sheet-snippet'
import { createSheetUrl } from '@/workbench/pages/sheet/sheet-url'
import { ApiReference } from '@/workbench/pages/sheet/api-reference'
import { type SheetPreviewTheme, type SheetPreviewViewport } from '@/workbench/pages/sheet/sheet-preview'
import { SheetDesignReview } from '@/workbench/pages/sheet/sheet-design-review'
import { downloadSheetRowPng } from '@/workbench/pages/sheet/sheet-export'
import { SpecimenPreviewPanel } from '@/workbench/pages/sheet/panels/specimen-preview-panel'
import { RowExportActions, ExportFeedbackPanel } from '@/workbench/pages/sheet/panels/export-feedback-panel'
import { combinationCount, ComponentCrossLinks } from '@/workbench/pages/sheet/panels/row-support'

export function ComponentLevelRow({
  spec,
  initialAxes,
  initialState,
  onConfigurationChange
}: {
  spec: ComponentSpec
  initialAxes?: Record<string, string>
  initialState?: string
  onConfigurationChange?: (componentId: string, axes: Record<string, string>, state?: string) => void
}) {
  const isSizeAxisName = (name: string) => name.toLowerCase().includes('size')
  const rowRef = useRef<HTMLDivElement>(null)
  const [previewTheme, setPreviewTheme] = useState<SheetPreviewTheme>('light')
  const [previewViewport, setPreviewViewport] = useState<SheetPreviewViewport>('responsive')
  const [isExporting, setIsExporting] = useState(false)
  const [exportStatus, setExportStatus] = useState('')

  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      (spec.axes ?? []).map((axis) => [
        axis.name,
        initialAxes?.[axis.name] ?? (isSizeAxisName(axis.name) ? 'all' : (axis.default ?? axis.values[0]))
      ])
    )
  )
  const [selectedState, setSelectedState] = useState<string | undefined>(initialState ?? spec.states?.[0])
  const combinations = combinationCount(spec)
  const meta = spec.axes?.length
    ? `${spec.axes.length} props · ${combinations.toLocaleString()} combinations`
    : 'no visual props'
  const stateNoteId = `${spec.id}-state-preview-note`
  const hasStatePreviewNote = spec.statePreview === false && Boolean(spec.statePreviewNote)

  const sizeAxes = (spec.axes ?? []).filter((axis) => isSizeAxisName(axis.name))
  const allActiveSizeAxes = sizeAxes.filter((axis) => selected[axis.name] === 'all')
  const link = createSheetUrl(
    window.location.href,
    { componentId: spec.id, axes: selected, state: selectedState },
    SPECS
  )
  const snippet = buildSheetSnippet(spec, selected)

  const publishConfig = (axes: Record<string, string>, state = selectedState) => {
    onConfigurationChange?.(spec.id, axes, state)
  }

  const exportRowPng = async () => {
    if (!rowRef.current || isExporting) return

    setIsExporting(true)
    setExportStatus('Preparing PNG…')
    try {
      const { toPng } = await import('html-to-image')
      await downloadSheetRowPng(rowRef.current, `${spec.id}-sheet.png`, (node) =>
        toPng(node, {
          cacheBust: true,
          filter: (element) =>
            element.nodeType !== Node.ELEMENT_NODE || !element.hasAttribute('data-sheet-export-exclude')
        })
      )
      setExportStatus('PNG downloaded')
    } catch {
      setExportStatus('PNG export failed. Try again.')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div
      id={spec.id}
      ref={rowRef}
      className='grid scroll-mt-20 gap-3 py-6 md:grid-cols-[24rem_minmax(0,1fr)] md:gap-12'
    >
      <div className='flex flex-col gap-1'>
        <div className='h5'>{spec.title}</div>
        <p className='text-base text-muted-foreground'>{meta}</p>
      </div>
      <div className='flex min-w-0 flex-col gap-2.5'>
        {spec.axes
          ?.filter((axis) => axis.name !== 'alignment' || selected.orientation === 'horizontal')
          .map((axis) => {
            const isSizeAxis = isSizeAxisName(axis.name)
            const values = isSizeAxis ? ['all', ...axis.values] : axis.values
            return (
              <div key={axis.name} className='grid gap-1.5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-start sm:gap-3'>
                <span className='text-xs sub-heading leading-8'>{axis.name}</span>
                <ChoiceGroup
                  aria-label={`${spec.title} ${axis.name}`}
                  value={selected[axis.name] ?? ''}
                  className='gap-1.5'
                  onValueChange={(nextValue) => {
                    const next = {
                      ...selected,
                      [axis.name]: String(nextValue),
                      ...(spec.id === 'progress-indicator' && axis.name === 'orientation' && nextValue === 'vertical'
                        ? { alignment: 'start' }
                        : {})
                    }
                    setSelected(next)
                    publishConfig(next)
                  }}
                >
                  {values.map((value) => {
                    const isDefault = isSizeAxis ? value === 'all' : axis.default === value
                    return (
                      <ChoiceButton
                        key={value}
                        value={value}
                        title={isDefault ? 'Component default' : undefined}
                        size='sm'
                        selectedVariant='subtle'
                      >
                        {value === 'all' ? 'All' : value}
                        {isDefault && <span className='ml-1 opacity-75'>· default</span>}
                      </ChoiceButton>
                    )
                  })}
                </ChoiceGroup>
              </div>
            )
          })}
        {spec.axes?.length ? (
          <div className='bg-background mt-1 flex min-w-0 flex-col gap-2 border border-border p-3'>
            <div className='flex flex-wrap items-center justify-between gap-2'>
              <span className='font-medium text-foreground'>Live preview · selected combination</span>
              <RowExportActions
                title={spec.title}
                isExporting={isExporting}
                onExport={exportRowPng}
                onReset={() => {
                  const defaults = Object.fromEntries(
                    (spec.axes ?? []).map((axis) => [
                      axis.name,
                      isSizeAxisName(axis.name) ? 'all' : (axis.default ?? axis.values[0])
                    ])
                  )
                  setSelected(defaults)
                  publishConfig(defaults)
                }}
                link={new URL(link, window.location.href).toString()}
                snippet={snippet}
                hasAxes
              />
            </div>
            <SpecimenPreviewPanel
              label={`${spec.title} preview`}
              theme={previewTheme}
              viewport={previewViewport}
              onThemeChange={setPreviewTheme}
              onViewportChange={setPreviewViewport}
            >
              <div className='flex min-h-12 min-w-0 items-center overflow-x-auto -mx-2 px-2 py-1'>
                {allActiveSizeAxes.length === 0 ? (
                  renderConfiguredSpecimen(spec.id, selected)
                ) : (
                  <div className='flex flex-wrap w-full items-start gap-6'>
                    {allActiveSizeAxes[0].values.map((sizeVal) => {
                      const variantSettings: Record<string, string> = { ...selected }
                      for (const axis of allActiveSizeAxes) {
                        if (axis.values.includes(sizeVal)) {
                          variantSettings[axis.name] = sizeVal
                        } else {
                          variantSettings[axis.name] = axis.default ?? axis.values[0]
                        }
                      }
                      return (
                        <div key={sizeVal} className='flex flex-col items-start gap-1.5'>
                          <span className='font-mono text-xs text-muted-foreground'>{sizeVal}</span>
                          <div className='flex items-center'>{renderConfiguredSpecimen(spec.id, variantSettings)}</div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </SpecimenPreviewPanel>
          </div>
        ) : null}
        {spec.states && (
          <div className='grid gap-1.5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-start sm:gap-3'>
            <span className='text-xs sub-heading leading-8'>states &amp; modes</span>
            <ChoiceGroup
              aria-label={`${spec.title} states`}
              aria-describedby={hasStatePreviewNote ? stateNoteId : undefined}
              value={selectedState ?? ''}
              className='gap-1.5'
              onValueChange={(value) => {
                const nextState = String(value)
                setSelectedState(nextState)
                publishConfig(selected, nextState)
              }}
            >
              {spec.states.map((state, idx) => {
                const isDefault = idx === 0
                return (
                  <ChoiceButton key={state} value={state} size='sm' selectedVariant='subtle'>
                    {state}
                    {isDefault && <span className='ml-1 opacity-75'>· default</span>}
                  </ChoiceButton>
                )
              })}
            </ChoiceGroup>
            {hasStatePreviewNote ? (
              <p id={stateNoteId} className='text-xs leading-5 text-muted-foreground sm:col-start-2'>
                {spec.statePreviewNote}
              </p>
            ) : null}
          </div>
        )}
        {renderStateSpecimen(spec.id, selectedState ?? spec.states?.[0]) && (
          <div className='bg-background mt-1 flex min-w-0 flex-col gap-2 border border-border p-3'>
            <div className='flex flex-wrap items-center justify-between gap-2'>
              <span className='font-medium text-foreground'>
                {spec.axes?.length
                  ? `State preview · ${selectedState ?? spec.states?.[0]}`
                  : `Live preview · ${selectedState ?? spec.states?.[0]}`}
              </span>
              <RowExportActions
                title={spec.title}
                isExporting={isExporting}
                onExport={exportRowPng}
                onReset={() => {
                  const nextState = spec.states?.[0]
                  setSelectedState(nextState)
                  publishConfig(selected, nextState)
                }}
                showExport={!spec.axes?.length}
                hasAxes={false}
              />
            </div>
            <SpecimenPreviewPanel
              label={`${spec.title} state preview`}
              theme={previewTheme}
              viewport={previewViewport}
              onThemeChange={setPreviewTheme}
              onViewportChange={setPreviewViewport}
              showControls={!spec.axes?.length}
            >
              <div className='flex min-h-12 min-w-0 items-center overflow-x-auto -mx-2 px-2 py-1'>
                {renderStateSpecimen(spec.id, selectedState ?? spec.states?.[0])}
              </div>
            </SpecimenPreviewPanel>
          </div>
        )}
        <ExportFeedbackPanel status={exportStatus} />
        {spec.sizes && !spec.axes?.some((axis) => axis.name.toLowerCase().includes('size')) && (
          <p className='text-sm leading-5 text-muted-foreground'>{spec.sizes}</p>
        )}
        {spec.note && <p className='text-sm leading-5 text-muted-foreground'>{spec.note}</p>}
        <ComponentCrossLinks spec={spec} />
        <ApiReference componentId={spec.id} />
        <SheetDesignReview componentId={spec.id} />
      </div>
    </div>
  )
}
