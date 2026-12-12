import { useMemo, useRef, useState, type ChangeEvent, type DragEvent, type ReactNode } from 'react'
import {
  ArrowCounterClockwiseIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  DownloadSimpleIcon,
  FloppyDiskIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  TableIcon,
  TabsIcon,
  TrashIcon
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PageHeader } from '@/workbench/shell/page-header'
import { GridFrame } from '@/workbench/shell/grid-frame'
import {
  BUILT_IN_RECIPES,
  CANVAS_TOKENS,
  DataTableRecipePreview,
  generateDataTableJsx,
  type BackgroundToken,
  type ComposerBlock,
  type DataTableRecipe
} from './model'

const DRAFTS_KEY = 'skytrack-ui-composer-data-table-drafts-v1'
const BLOCK_INFO: Record<ComposerBlock, { label: string; detail: string; icon: typeof MagnifyingGlassIcon }> = {
  tabs: { label: 'Tabs', detail: 'Filter tabs above the table', icon: TabsIcon },
  search: { label: 'Search', detail: 'DataTable renderSearch slot', icon: MagnifyingGlassIcon },
  toolbar: { label: 'Toolbar', detail: 'DataTable action slot', icon: PlusIcon }
}
const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', width: 1120 },
  { id: 'tablet', label: 'Tablet', width: 760 },
  { id: 'mobile', label: 'Mobile', width: 390 }
] as const

type Viewport = (typeof VIEWPORTS)[number]['id']
type SelectedNode = ComposerBlock | 'DataTable' | 'canvas'

function readDrafts(): DataTableRecipe[] {
  if (typeof window === 'undefined') return []
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(DRAFTS_KEY) ?? '[]')
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is DataTableRecipe =>
        item &&
        item.schemaVersion === 1 &&
        item.primaryComponent === 'DataTable' &&
        typeof item.id === 'string' &&
        typeof item.label === 'string' &&
        Array.isArray(item.controls) &&
        item.controls.every(
          (control: unknown) => control === 'tabs' || control === 'search' || control === 'toolbar'
        ) &&
        CANVAS_TOKENS.some((token) => token.value === item.backgroundToken) &&
        ['xs', 'sm', 'md', 'lg', 'xl'].includes(item.tableSize)
    )
  } catch {
    return []
  }
}

function isDataTableRecipe(value: unknown): value is DataTableRecipe {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Partial<DataTableRecipe>
  return (
    item.schemaVersion === 1 &&
    item.primaryComponent === 'DataTable' &&
    typeof item.id === 'string' &&
    typeof item.label === 'string' &&
    Array.isArray(item.controls) &&
    item.controls.every((control) => control === 'tabs' || control === 'search' || control === 'toolbar') &&
    CANVAS_TOKENS.some((token) => token.value === item.backgroundToken) &&
    item.tableSize != null &&
    ['xs', 'sm', 'md', 'lg', 'xl'].includes(item.tableSize)
  )
}

function updateRecipe(recipe: DataTableRecipe, patch: Partial<DataTableRecipe>): DataTableRecipe {
  return { ...recipe, ...patch }
}

function downloadJson(filename: string, value: unknown) {
  const blob = new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function ComposerSection({
  title,
  children,
  className = ''
}: {
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`min-w-0 rounded-(--radius) border border-border bg-card ${className}`}>
      <h2 className='border-b border-border px-4 py-3 text-sm font-medium text-foreground'>{title}</h2>
      {children}
    </section>
  )
}

function DropSlot({
  block,
  recipe,
  selected,
  onSelect,
  onDrop,
  onRemove,
  onAdd,
  status
}: {
  block: ComposerBlock
  recipe: DataTableRecipe
  selected: boolean
  onSelect: () => void
  onDrop: (event: DragEvent<HTMLDivElement>, target: ComposerBlock) => void
  onRemove: (target: ComposerBlock) => void
  onAdd: (target: ComposerBlock) => void
  status: string
}) {
  const info = BLOCK_INFO[block]
  const Icon = info.icon
  const active = recipe.controls.includes(block)
  return (
    <div
      className={`min-h-24 rounded-(--radius) border border-dashed p-3 transition-colors ${
        selected ? 'border-primary bg-primary/5' : 'border-border-strong bg-background'
      }`}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => onDrop(event, block)}
      onClick={onSelect}
      role='group'
      aria-label={`${info.label} slot`}
    >
      <div className='mb-2 flex items-center justify-between gap-2'>
        <div className='flex items-center gap-2 text-xs font-medium text-muted-foreground'>
          <Icon aria-hidden='true' className='size-4' />
          {info.label} slot
        </div>
        {active ? (
          <Button
            type='button'
            variant='ghost'
            size='icon-xs'
            aria-label={`Remove ${info.label}`}
            onClick={(event) => {
              event.stopPropagation()
              onRemove(block)
            }}
          >
            <TrashIcon aria-hidden='true' />
          </Button>
        ) : null}
      </div>
      {active ? (
        <button
          type='button'
          onClick={onSelect}
          className='flex w-full items-center gap-2 rounded-(--radius) bg-card-nested px-3 py-2 text-left text-sm text-foreground hover:bg-accent'
        >
          <Icon aria-hidden='true' className='size-4 text-muted-foreground' />
          {info.label}
        </button>
      ) : (
        <button
          type='button'
          onClick={() => onAdd(block)}
          className='flex min-h-10 w-full items-center justify-center rounded-(--radius) text-xs text-muted-foreground hover:bg-accent hover:text-foreground'
        >
          Drop {info.label} here or select it
        </button>
      )}
      {status ? (
        <p className='sr-only' aria-live='polite'>
          {status}
        </p>
      ) : null}
    </div>
  )
}

function PreviewFrame({ recipe, viewport }: { recipe: DataTableRecipe; viewport: Viewport }) {
  const width = VIEWPORTS.find((item) => item.id === viewport)?.width ?? 1120
  return (
    <div className='mx-auto w-full overflow-x-auto'>
      <div className='mx-auto w-full' style={{ maxWidth: width }}>
        <DataTableRecipePreview key={recipe.id} recipe={recipe} />
      </div>
    </div>
  )
}

export function ComposerPage({ onBackToTools }: { onBackToTools: () => void }) {
  const [drafts, setDrafts] = useState<DataTableRecipe[]>(readDrafts)
  const [recipe, setRecipe] = useState<DataTableRecipe>(BUILT_IN_RECIPES[0])
  const [selectedNode, setSelectedNode] = useState<SelectedNode>('DataTable')
  const [viewport, setViewport] = useState<Viewport>('desktop')
  const [compare, setCompare] = useState(false)
  const [codeOpen, setCodeOpen] = useState(true)
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)
  const importInputRef = useRef<HTMLInputElement>(null)

  const jsx = useMemo(() => generateDataTableJsx(recipe), [recipe])
  const comparisonRecipe = BUILT_IN_RECIPES.find((item) => item.id !== recipe.id) ?? BUILT_IN_RECIPES[1]
  const selectedLabel = selectedNode === 'canvas' ? 'Canvas' : selectedNode

  const saveDraft = () => {
    const isSavedDraft = drafts.some((item) => item.id === recipe.id)
    const nextRecipe = isSavedDraft ? recipe : { ...recipe, id: `draft-${Date.now()}` }
    const nextDrafts = [...drafts.filter((item) => item.id !== nextRecipe.id), nextRecipe]
    setDrafts(nextDrafts)
    setRecipe(nextRecipe)
    window.localStorage.setItem(DRAFTS_KEY, JSON.stringify(nextDrafts))
    setStatus(`${nextRecipe.label} saved as a local draft.`)
  }

  const addRecipe = () => {
    const nextNumber = drafts.length + 2
    const nextRecipe: DataTableRecipe = {
      ...recipe,
      id: `draft-${Date.now()}`,
      label: `1.${nextNumber}`
    }
    setRecipe(nextRecipe)
    setSelectedNode('DataTable')
    setStatus(`Recipe ${nextRecipe.label} created. Save it to keep this draft.`)
  }

  const addBlock = (block: ComposerBlock) => {
    if (recipe.controls.includes(block)) {
      setSelectedNode(block)
      setStatus(`${BLOCK_INFO[block].label} is already in this recipe.`)
      return
    }
    setRecipe(updateRecipe(recipe, { controls: [...recipe.controls, block] }))
    setSelectedNode(block)
    setStatus(`${BLOCK_INFO[block].label} added to its supported slot.`)
  }

  const removeBlock = (block: ComposerBlock) => {
    setRecipe(updateRecipe(recipe, { controls: recipe.controls.filter((item) => item !== block) }))
    setSelectedNode('DataTable')
    setStatus(`${BLOCK_INFO[block].label} removed.`)
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>, target: ComposerBlock) => {
    event.preventDefault()
    const source = event.dataTransfer.getData('application/x-skytrack-composer-block')
    if (source !== target) {
      setStatus(`That component belongs in the ${BLOCK_INFO[source as ComposerBlock]?.label ?? 'matching'} slot.`)
      return
    }
    addBlock(target)
  }

  const exportBundle = () => {
    const safeId = recipe.id.replace(/[^a-zA-Z0-9-]/g, '-').toLowerCase()
    downloadJson(`${safeId}.recipe.json`, {
      artifactVersion: 1,
      metadata: {
        title: `DataTable ${recipe.label}`,
        variant: recipe.label,
        primaryComponent: recipe.primaryComponent,
        recipeId: recipe.id,
        skytrackUiVersion: '0.1.6',
        target: `examples/compositions/data-table/${safeId}/`
      },
      composition: recipe,
      jsx
    })
    setStatus('Recipe bundle downloaded. Add the reviewed bundle to the shared examples folder.')
  }

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(jsx)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
      setStatus('JSX copied.')
    } catch {
      setStatus('Clipboard access is unavailable in this browser.')
    }
  }

  const importBundle = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0]
    if (!file) return
    try {
      const parsed: unknown = JSON.parse(await file.text())
      const candidate =
        typeof parsed === 'object' && parsed !== null && 'composition' in parsed
          ? (parsed as { composition?: unknown }).composition
          : parsed
      if (!isDataTableRecipe(candidate)) {
        throw new Error('Unsupported recipe format')
      }
      const imported = { ...candidate, id: `draft-${Date.now()}` }
      setRecipe(imported)
      setSelectedNode('DataTable')
      setStatus(`Imported ${imported.label}. Save it as a local draft to keep it.`)
    } catch {
      setStatus('Could not import this recipe bundle. Check the file and schema version.')
    }
    event.currentTarget.value = ''
  }

  const toggleBlock = (event: DragEvent<HTMLButtonElement>, block: ComposerBlock) => {
    event.dataTransfer.effectAllowed = 'copy'
    event.dataTransfer.setData('application/x-skytrack-composer-block', block)
  }

  return (
    <div className='flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto'>
      <PageHeader
        top={<span className='text-xs text-muted-foreground'>Tools / Composer</span>}
        title='Composition builder'
        description='Build reusable DataTable recipes, inspect the live preview, and export JSX for review.'
        bottom={
          <div className='flex flex-wrap items-center gap-2 border-t border-border py-4'>
            <Button type='button' size='sm' variant='outline' onClick={onBackToTools}>
              Back to tools
            </Button>
            <Button type='button' size='sm' variant='outline' onClick={addRecipe}>
              <PlusIcon aria-hidden='true' /> New recipe
            </Button>
            <Button type='button' size='sm' variant='outline' onClick={saveDraft}>
              <FloppyDiskIcon aria-hidden='true' /> Save draft
            </Button>
            <Button type='button' size='sm' variant='outline' onClick={exportBundle}>
              <DownloadSimpleIcon aria-hidden='true' /> Export bundle
            </Button>
            <Button
              type='button'
              size='sm'
              variant={compare ? 'secondary' : 'outline'}
              onClick={() => setCompare(!compare)}
            >
              Compare recipes
            </Button>
            <label className='ml-auto flex items-center gap-2 text-xs text-muted-foreground'>
              Viewport
              <select
                value={viewport}
                onChange={(event) => setViewport(event.currentTarget.value as Viewport)}
                className='h-8 rounded-(--radius) border border-input bg-background px-2 text-sm text-foreground'
                aria-label='Preview viewport'
              >
                {VIEWPORTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        }
      />
      <GridFrame>
        <main className='mx-auto w-full min-w-0 max-w-7xl space-y-4 px-4 py-5 sm:px-6'>
          <div className='grid min-w-0 gap-4 xl:grid-cols-[14rem_minmax(0,1fr)_15rem]'>
            <div className='space-y-4'>
              <ComposerSection title='Recipes'>
                <div className='space-y-1 p-2'>
                  {BUILT_IN_RECIPES.map((item) => (
                    <button
                      key={item.id}
                      type='button'
                      onClick={() => {
                        setRecipe(item)
                        setSelectedNode('DataTable')
                      }}
                      className={`flex w-full items-center justify-between rounded-(--radius) px-3 py-2 text-left text-sm ${recipe.id === item.id ? 'bg-accent text-accent-foreground' : 'text-foreground hover:bg-accent'}`}
                    >
                      <span>
                        <span className='font-medium'>{item.label}</span>
                        <span className='ml-2 text-xs text-muted-foreground'>
                          {item.controls.includes('tabs') ? 'Tabbed' : 'Search'}
                        </span>
                      </span>
                    </button>
                  ))}
                  {drafts.map((item) => (
                    <button
                      key={item.id}
                      type='button'
                      onClick={() => {
                        setRecipe(item)
                        setSelectedNode('DataTable')
                      }}
                      className={`flex w-full items-center justify-between rounded-(--radius) px-3 py-2 text-left text-sm ${recipe.id === item.id ? 'bg-accent text-accent-foreground' : 'text-foreground hover:bg-accent'}`}
                    >
                      <span className='min-w-0 truncate'>
                        <span className='font-medium'>{item.label}</span>
                        <span className='ml-2 text-xs text-muted-foreground'>Draft</span>
                      </span>
                    </button>
                  ))}
                  <input
                    ref={importInputRef}
                    type='file'
                    accept='application/json,.json'
                    className='sr-only'
                    onChange={importBundle}
                  />
                  <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    className='w-full justify-start'
                    onClick={() => importInputRef.current?.click()}
                  >
                    <ArrowCounterClockwiseIcon aria-hidden='true' /> Import bundle
                  </Button>
                </div>
              </ComposerSection>

              <ComposerSection title='Components'>
                <div className='space-y-2 p-3'>
                  <div className='flex items-center gap-2 rounded-(--radius) bg-muted px-3 py-2 text-sm text-foreground'>
                    <TableIcon aria-hidden='true' className='size-4 text-muted-foreground' />
                    DataTable <span className='ml-auto text-xs text-muted-foreground'>Anchor</span>
                  </div>
                  {(Object.keys(BLOCK_INFO) as ComposerBlock[]).map((block) => {
                    const info = BLOCK_INFO[block]
                    const Icon = info.icon
                    return (
                      <button
                        key={block}
                        type='button'
                        draggable
                        onDragStart={(event) => toggleBlock(event, block)}
                        onClick={() => addBlock(block)}
                        className='flex w-full cursor-grab items-center gap-2 rounded-(--radius) border border-border bg-background px-3 py-2 text-left text-sm hover:bg-accent active:cursor-grabbing'
                        title={`${info.detail}. Drag to its matching slot or select to add.`}
                      >
                        <Icon aria-hidden='true' className='size-4 text-muted-foreground' />
                        {info.label}
                      </button>
                    )
                  })}
                </div>
              </ComposerSection>
            </div>

            <div className='min-w-0 space-y-4'>
              <ComposerSection title={`Canvas · DataTable ${recipe.label}`}>
                <div className='space-y-4 p-3 sm:p-4'>
                  <div className='grid gap-2 md:grid-cols-3'>
                    {(Object.keys(BLOCK_INFO) as ComposerBlock[]).map((block) => (
                      <DropSlot
                        key={block}
                        block={block}
                        recipe={recipe}
                        selected={selectedNode === block}
                        onSelect={() => setSelectedNode(block)}
                        onDrop={handleDrop}
                        onRemove={removeBlock}
                        onAdd={addBlock}
                        status={status}
                      />
                    ))}
                  </div>
                  <div className='rounded-(--radius) border border-border bg-background p-3'>
                    <div className='mb-3 flex items-center justify-between gap-2'>
                      <div className='flex items-center gap-2 text-sm font-medium text-foreground'>
                        <TableIcon aria-hidden='true' className='size-4 text-muted-foreground' /> DataTable preview
                      </div>
                      <span className='text-xs text-muted-foreground'>Sample records</span>
                    </div>
                    {compare ? (
                      <div className='grid min-w-0 gap-3 2xl:grid-cols-2'>
                        <div className='min-w-0 overflow-hidden rounded-(--radius) border border-border'>
                          <div className='border-b border-border px-3 py-2 text-xs font-medium text-muted-foreground'>
                            Current · {recipe.label}
                          </div>
                          <PreviewFrame recipe={recipe} viewport={viewport} />
                        </div>
                        <div className='min-w-0 overflow-hidden rounded-(--radius) border border-border'>
                          <div className='border-b border-border px-3 py-2 text-xs font-medium text-muted-foreground'>
                            Compare · {comparisonRecipe.label}
                          </div>
                          <PreviewFrame recipe={comparisonRecipe} viewport={viewport} />
                        </div>
                      </div>
                    ) : (
                      <div className='overflow-hidden rounded-(--radius) border border-border'>
                        <PreviewFrame recipe={recipe} viewport={viewport} />
                      </div>
                    )}
                  </div>
                  <p role='status' aria-live='polite' className='min-h-5 text-xs text-muted-foreground'>
                    {status}
                  </p>
                </div>
              </ComposerSection>

              <details
                open={codeOpen}
                onToggle={(event) => setCodeOpen(event.currentTarget.open)}
                className='rounded-(--radius) border border-border bg-card'
              >
                <summary className='flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-foreground'>
                  <span className='flex items-center gap-2'>
                    <CodeIcon aria-hidden='true' className='size-4' /> Generated JSX
                  </span>
                  <Button
                    type='button'
                    size='sm'
                    variant='outline'
                    onClick={(event) => {
                      event.preventDefault()
                      void copyCode()
                    }}
                  >
                    {copied ? <CheckIcon aria-hidden='true' /> : <CopyIcon aria-hidden='true' />}
                    {copied ? 'Copied' : 'Copy code'}
                  </Button>
                </summary>
                <pre className='max-h-[28rem] overflow-auto border-t border-border bg-background p-4 text-xs leading-5 text-foreground'>
                  <code>{jsx}</code>
                </pre>
              </details>
            </div>

            <div className='space-y-4'>
              <ComposerSection title='Structure'>
                <div className='space-y-1 p-3 text-sm'>
                  <button
                    type='button'
                    onClick={() => setSelectedNode('DataTable')}
                    className={`block w-full rounded-(--radius) px-3 py-2 text-left ${selectedNode === 'DataTable' ? 'bg-accent text-accent-foreground' : 'hover:bg-accent'}`}
                  >
                    DataTable <span className='text-xs text-muted-foreground'>anchor</span>
                  </button>
                  {recipe.controls.map((block) => (
                    <button
                      key={block}
                      type='button'
                      onClick={() => setSelectedNode(block)}
                      className={`block w-full rounded-(--radius) px-3 py-2 pl-7 text-left ${selectedNode === block ? 'bg-accent text-accent-foreground' : 'hover:bg-accent'}`}
                    >
                      {BLOCK_INFO[block].label}
                    </button>
                  ))}
                </div>
              </ComposerSection>

              <ComposerSection title={`Inspector · ${selectedLabel}`}>
                <div className='space-y-4 p-3'>
                  <label className='block space-y-1.5 text-xs font-medium text-muted-foreground'>
                    Recipe label
                    <Input
                      value={recipe.label}
                      onChange={(event) => setRecipe(updateRecipe(recipe, { label: event.currentTarget.value }))}
                    />
                  </label>
                  <label className='block space-y-1.5 text-xs font-medium text-muted-foreground'>
                    Canvas background
                    <select
                      value={recipe.backgroundToken}
                      onChange={(event) =>
                        setRecipe(
                          updateRecipe(recipe, { backgroundToken: event.currentTarget.value as BackgroundToken })
                        )
                      }
                      className='h-9 w-full rounded-(--radius) border border-input bg-background px-2 text-sm text-foreground'
                    >
                      {CANVAS_TOKENS.map((token) => (
                        <option key={token.value} value={token.value}>
                          {token.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className='block space-y-1.5 text-xs font-medium text-muted-foreground'>
                    DataTable density
                    <select
                      value={recipe.tableSize}
                      onChange={(event) =>
                        setRecipe(
                          updateRecipe(recipe, { tableSize: event.currentTarget.value as DataTableRecipe['tableSize'] })
                        )
                      }
                      className='h-9 w-full rounded-(--radius) border border-input bg-background px-2 text-sm text-foreground'
                    >
                      {['xs', 'sm', 'md', 'lg', 'xl'].map((size) => (
                        <option key={size} value={size}>
                          {size.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className='space-y-1.5 text-xs text-muted-foreground'>
                    <p className='font-medium'>Component anchor</p>
                    <p className='rounded-(--radius) bg-muted px-2 py-2 text-sm text-foreground'>DataTable</p>
                  </div>
                  {selectedNode !== 'DataTable' &&
                  selectedNode !== 'canvas' &&
                  recipe.controls.includes(selectedNode) ? (
                    <Button
                      type='button'
                      variant='outline'
                      size='sm'
                      className='w-full'
                      onClick={() => removeBlock(selectedNode)}
                    >
                      <TrashIcon aria-hidden='true' /> Remove {BLOCK_INFO[selectedNode].label}
                    </Button>
                  ) : null}
                </div>
              </ComposerSection>

              <div className='rounded-(--radius) border border-border bg-card p-3 text-xs leading-5 text-muted-foreground'>
                Exported bundle target: <code className='text-foreground'>examples/compositions/data-table/</code>
              </div>
            </div>
          </div>
        </main>
      </GridFrame>
    </div>
  )
}
