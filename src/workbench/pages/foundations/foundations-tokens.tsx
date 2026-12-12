import { useState } from 'react'
import { createPortal } from 'react-dom'
import { DataTable, type DataTableColumnDef } from '@/components/ui/data-table'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import themeCss from '@/index.css?raw'
import sharedTokensCss from '@/styles/shared-tokens.css?raw'
import { PageHeader } from '@/workbench/shell/page-header'
import { GridFrame } from '@/workbench/shell/grid-frame'
import { SurfaceLayering } from './surface-layering'
import { TokenBrowserTool } from '@/workbench/pages/tools/token-browser'
import type { FoundationTokensTab } from '@/workbench/shell/registry'
import { TOKEN_NOTES } from '@/workbench/pages/tools/token-guide'

type Declarations = Record<string, string>

function readBlock(source: string, selector: string): Declarations {
  const at = source.indexOf(`${selector} {`)
  if (at === -1) return {}
  const open = source.indexOf('{', at)
  const close = source.indexOf('}', open)
  const body = source.slice(open + 1, close).replace(/\/\*[\s\S]*?\*\//g, '')
  const out: Declarations = {}
  for (const chunk of body.split(';')) {
    const colon = chunk.indexOf(':')
    if (colon === -1) continue
    const name = chunk.slice(0, colon).trim()
    if (!name.startsWith('--')) continue
    out[name] = chunk
      .slice(colon + 1)
      .replace(/\s+/g, ' ')
      .trim()
  }
  return out
}

const LIGHT = { ...readBlock(sharedTokensCss, ':root'), ...readBlock(themeCss, ':root') }
const DARK = { ...readBlock(sharedTokensCss, '.dark'), ...readBlock(themeCss, '.dark') }
const THEME = readBlock(themeCss, '@theme inline')
const TYPE_SCALE = [
  { className: 'text-xs', size: '12', line: '16' },
  { className: 'text-sm', size: '14', line: '20' },
  { className: 'text-base', size: '16', line: '24' },
  { className: 'text-lg', size: '18', line: '28' },
  { className: 'text-xl', size: '20', line: '28' },
  { className: 'text-2xl', size: '24', line: '32' },
  { className: 'text-3xl', size: '30', line: '36' }
] as const

const TOKEN_GROUPS = [
  {
    id: 'surfaces',
    title: 'Surfaces & structure',
    description: 'Page, card and overlay fills, plus the lines and focus ring that hold them together.',
    tokens: [
      '--canvas',
      '--background',
      '--card',
      '--card-nested',
      '--popover',
      '--muted',
      '--secondary',
      '--accent',
      '--border',
      '--border-strong',
      '--input',
      '--ring'
    ]
  },
  {
    id: 'text',
    title: 'Text',
    description: 'Foreground pairs. Use the pair that matches the surface behind the text.',
    tokens: [
      '--foreground',
      '--card-foreground',
      '--popover-foreground',
      '--muted-foreground',
      '--secondary-foreground',
      '--accent-foreground',
      '--primary-foreground',
      '--card-nested-foreground'
    ]
  },
  {
    id: 'status',
    title: 'Semantic',
    description:
      'Primary is the brand accent. Destructive, success, warning and info carry status meaning; favourite is for starred state only.',
    tokens: [
      '--primary',
      '--destructive',
      '--destructive-subtle',
      '--success',
      '--success-subtle',
      '--warning',
      '--warning-subtle',
      '--info',
      '--info-subtle',
      '--favorite',
      '--favorite-subtle'
    ]
  },
  {
    id: 'chart',
    title: 'Data visuallization',
    description: 'Categorical series colors for charts, with two shades each of blue, orange, teal, purple, and pink.',
    tokens: [
      '--chart-1',
      '--chart-2',
      '--chart-3',
      '--chart-4',
      '--chart-5',
      '--chart-6',
      '--chart-7',
      '--chart-8',
      '--chart-9',
      '--chart-10'
    ]
  },
  {
    id: 'sidebar',
    title: 'Sidebar',
    description: 'Separate surface set for navigation rails so app chrome does not borrow page colours.',
    tokens: [
      '--sidebar',
      '--sidebar-foreground',
      '--sidebar-primary',
      '--sidebar-primary-foreground',
      '--sidebar-accent',
      '--sidebar-accent-foreground',
      '--sidebar-border',
      '--sidebar-ring'
    ]
  }
] as const

type TokenRow = { token: string; meaning: string; use: string; light: string; dark: string }

function tokenDetailsByName() {
  const details = new Map<string, { meaning: string; use: string }>()
  const names = TOKEN_GROUPS.flatMap((group) => group.tokens)

  for (const note of TOKEN_NOTES) {
    const aliases = note.token.split('/').map((token) => token.trim())
    for (const alias of aliases) {
      const range = alias.match(/^(--[\w-]*?)(\d+)\s+…\s+(--[\w-]*?)(\d+)$/)
      if (range && range[1] === range[3]) {
        for (let index = Number(range[2]); index <= Number(range[4]); index += 1) {
          details.set(`${range[1]}${index}`, { meaning: note.role, use: note.use })
        }
      } else if (alias.endsWith('*')) {
        const prefix = alias.slice(0, -1)
        for (const name of names.filter((token) => token.startsWith(prefix))) {
          details.set(name, { meaning: note.role, use: note.use })
        }
      } else {
        details.set(alias, { meaning: note.role, use: note.use })
      }
    }
  }

  return details
}

const TOKEN_DETAILS = tokenDetailsByName()

function CopyValue({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <span className='relative inline-flex max-w-full'>
      <button
        type='button'
        aria-label={`Copy ${value}`}
        onClick={() => void copy()}
        className='block max-w-full cursor-copy text-left font-mono text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline'
      >
        {value}
      </button>
      {copied && (
        <span
          role='status'
          className='absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2 bg-foreground px-3 py-1.5 font-sans text-xs text-background shadow-md'
        >
          Copied
        </span>
      )}
    </span>
  )
}

function ColorSwatch({ value, surface }: { value: string; surface: 'light' | 'dark' }) {
  return (
    <span
      aria-hidden='true'
      className='size-5 shrink-0 border border-border'
      style={{
        backgroundColor: value,
        outline: `1px solid ${surface === 'light' ? '#0002' : '#fff2'}`,
        outlineOffset: '-1px'
      }}
    />
  )
}

const TOKEN_COLUMNS: DataTableColumnDef<TokenRow>[] = [
  {
    accessorKey: 'token',
    header: 'Token',
    meta: { wrap: true },
    cell: ({ row }) => (
      <Badge
        variant='default'
        className='max-w-full min-w-0 rounded-(--radius) whitespace-normal break-words font-mono normal-case'
      >
        {row.original.token}
      </Badge>
    )
  },
  {
    accessorKey: 'meaning',
    header: 'Meaning',
    meta: { wrap: true },
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.meaning}</span>
  },
  {
    accessorKey: 'use',
    header: 'Use in',
    meta: { wrap: true },
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.use}</span>
  },
  ...(['light', 'dark'] as const).map((theme) => ({
    accessorKey: theme,
    header: theme === 'light' ? 'Light' : 'Dark',
    meta: { wrap: true },
    cell: ({ row }: { row: { original: TokenRow } }) => (
      <span className='flex min-w-0 items-center gap-2'>
        <ColorSwatch value={row.original[theme]} surface={theme} />
        <span className='min-w-0 flex-1'>
          <CopyValue value={row.original[theme]} />
        </span>
      </span>
    )
  }))
]

function TokenTable({ tokens }: { tokens: readonly string[] }) {
  const rows = tokens.map((token) => {
    const details = TOKEN_DETAILS.get(token)
    return {
      token,
      meaning: details?.meaning ?? '—',
      use: details?.use ?? '—',
      light: LIGHT[token] ?? '—',
      dark: DARK[token] ?? LIGHT[token] ?? '—'
    }
  })
  return (
    <DataTable
      size='lg'
      data={rows}
      columns={TOKEN_COLUMNS}
      getRowId={(row) => row.token}
      renderSearch={() => null}
      renderColumnVisibility={() => null}
      renderPagination={() => null}
      showRowCount={false}
      tableContainerClassName='[&_table]:table-fixed [&_table]:w-full'
    />
  )
}

function firstFamily(stack: string | undefined, fallback: string) {
  let family = stack?.split(',')[0]?.trim()
  if (family?.startsWith('var(')) {
    const token = family.match(/^var\((--[\w-]+)/)?.[1]
    family = (token && LIGHT[token]) || fallback
  }
  return family?.replace(/^['"]|['"]$/g, '') || fallback
}

const TYPE_SCALE_COLUMNS: DataTableColumnDef<(typeof TYPE_SCALE)[number]>[] = [
  {
    accessorKey: 'className',
    header: 'Utility',
    cell: ({ row }) => <code className='block min-w-24'>{row.original.className}</code>
  },
  {
    accessorKey: 'size',
    header: 'Size / line-height',
    cell: ({ row }) => (
      <span className='text-muted-foreground'>
        {row.original.size}px / {row.original.line}px
      </span>
    )
  },
  {
    id: 'sample',
    header: 'Sample',
    enableSorting: false,
    cell: ({ row }) => <span className={row.original.className}>The quick brown fox jumps over a lazy dog</span>
  }
]

function TypeScaleTable() {
  return (
    <DataTable
      size='lg'
      data={[...TYPE_SCALE]}
      columns={TYPE_SCALE_COLUMNS}
      getRowId={(row) => row.className}
      renderSearch={() => null}
      renderColumnVisibility={() => null}
      renderPagination={() => null}
      showRowCount={false}
    />
  )
}

function RadiusScale() {
  return (
    <button
      type='button'
      className='flex w-fit flex-col items-center gap-2 text-sm text-muted-foreground hover:text-foreground'
      onClick={() => void navigator.clipboard.writeText('2px')}
      aria-label='Copy 2px radius token value'
    >
      <span className='size-14 border border-foreground/30 bg-muted' style={{ borderRadius: '2px' }} />
      <code>2px</code>
    </button>
  )
}

export function FoundationsTokensPage({
  activeTab,
  onSelectTab,
  onOpenTokenPicker
}: {
  activeTab: FoundationTokensTab
  onSelectTab: (tab: FoundationTokensTab) => void
  onOpenTokenPicker: () => void
}) {
  const [panelContainer, setPanelContainer] = useState<HTMLDivElement | null>(null)

  return (
    <>
      <PageHeader
        title='Tokens'
        description='Semantic CSS variables. Use the matching Tailwind utility (bg-primary, text-muted-foreground, border-border, ring-ring) instead of a raw colour. Dark values apply when .dark sits on an ancestor.'
      >
        <Tabs
          value={activeTab}
          onValueChange={(value) => {
            if (value === 'overview' || value === 'all-tokens') onSelectTab(value)
          }}
          className='gap-0'
        >
          <TabsList variant='line' aria-label='Token page sections' className='border-b-0'>
            <TabsTab value='overview'>Overview</TabsTab>
            <TabsTab value='all-tokens'>All tokens</TabsTab>
          </TabsList>
          {panelContainer &&
            createPortal(
              <>
                <TabsPanel value='overview' className='min-w-0 flex-1 outline-none'>
                  <GridFrame>
                    <div className='mx-auto w-full max-w-7xl'>
                      <section
                        className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
                        aria-labelledby='token-philosophy-heading'
                      >
                        <div>
                          <h2 id='token-philosophy-heading' className='h3'>
                            Token philosophy
                          </h2>
                          <p className='mt-2 max-w-3xl text-base text-muted-foreground'>
                            Semantic roles keep surfaces, content, and states consistent across themes.
                          </p>
                        </div>
                        <div className='space-y-6'>
                          <section
                            className='grid gap-3 border-t border-border/60 pt-5 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-12'
                            aria-labelledby='philosophy-surfaces-heading'
                          >
                            <h3 id='philosophy-surfaces-heading' className='h4'>
                              Surfaces &amp; text
                            </h3>
                            <ul className='list-disc space-y-3 pl-5 text-sm'>
                              <li>
                                <code>--background</code> and <code>--foreground</code> define the page surface and
                                default ink.
                              </li>
                              <li>
                                Pair <code>--card</code> with <code>--card-foreground</code>, and <code>--popover</code>{' '}
                                with <code>--popover-foreground</code> for grouped and floating surfaces.
                              </li>
                            </ul>
                          </section>
                          <section
                            className='grid gap-3 border-t border-border/60 pt-5 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-12'
                            aria-labelledby='philosophy-actions-heading'
                          >
                            <h3 id='philosophy-actions-heading' className='h4'>
                              Actions &amp; hierarchy
                            </h3>
                            <ul className='list-disc space-y-3 pl-5 text-sm'>
                              <li>
                                <code>--primary</code> marks the main action; <code>--secondary</code> supports
                                lower-emphasis controls.
                              </li>
                              <li>
                                Use <code>--muted</code> for quiet surfaces and tracks, and{' '}
                                <code>--muted-foreground</code> for secondary text.
                              </li>
                              <li>
                                <code>--accent</code> with <code>--accent-foreground</code> marks temporary hover and
                                selection states.
                              </li>
                            </ul>
                          </section>
                          <section
                            className='grid gap-3 border-t border-border/60 pt-5 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-12'
                            aria-labelledby='philosophy-structure-heading'
                          >
                            <h3 id='philosophy-structure-heading' className='h4'>
                              Structure &amp; validation
                            </h3>
                            <ul className='list-disc space-y-3 pl-5 text-sm'>
                              <li>
                                <code>--border</code> defines standard boundaries; <code>--input</code> defines
                                form-control boundaries.
                              </li>
                              <li>
                                <code>--ring</code> marks keyboard focus.
                              </li>
                              <li>
                                <code>--destructive</code> signals errors and dangerous actions.
                              </li>
                            </ul>
                          </section>
                        </div>
                      </section>

                      {TOKEN_GROUPS.map((group) => (
                        <section
                          key={group.id}
                          className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
                          aria-labelledby={`${group.id}-heading`}
                        >
                          <div>
                            <h2 id={`${group.id}-heading`} className='h3'>
                              {group.title}
                            </h2>
                            <p className='mt-2 max-w-3xl text-base text-muted-foreground'>{group.description}</p>
                          </div>
                          <TokenTable tokens={group.tokens} />
                        </section>
                      ))}
                      <section
                        className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
                        aria-labelledby='surface-layering-heading'
                      >
                        <div>
                          <h2 id='surface-layering-heading' className='h3'>
                            Surface layering
                          </h2>
                          <p className='mt-2 max-w-3xl text-base text-muted-foreground'>
                            Nesting hierarchy for dense layouts: start on <code>bg-canvas</code> (L0), step into{' '}
                            <code>bg-card</code> (L1), use <code>bg-card-nested</code> for sub-panels (L2), then
                            alternate back to <code>bg-card</code> (L3). Nested hover and active states use alpha-based{' '}
                            <code>bg-accent</code>.
                          </p>
                        </div>
                        <SurfaceLayering />
                      </section>
                      <section
                        className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
                        aria-labelledby='radius-heading'
                      >
                        <div>
                          <h2 id='radius-heading' className='h3'>
                            Radius
                          </h2>
                          <p className='mt-2 max-w-3xl text-base text-muted-foreground'>
                            Component corner radius: 2px (`var(--radius)`).
                          </p>
                        </div>
                        <RadiusScale />
                      </section>
                      <section
                        className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
                        aria-labelledby='typeface-heading'
                      >
                        <h2 id='typeface-heading' className='h3'>
                          Typeface
                        </h2>
                        <div className='grid grid-cols-3 border border-border'>
                          <div className='flex flex-col justify-between aspect-4/3 bg-card p-6 not-last:border-r not-last:border-border'>
                            <div className='text-xs sub-heading'>Heading</div>
                            <div className='text-2xl heading'>
                              {firstFamily(THEME['--font-heading'], 'Host Grotesk Variable')}
                            </div>
                          </div>
                          <div className='flex flex-col justify-between aspect-4/3 bg-card p-6 not-last:border-r not-last:border-border'>
                            <div className='text-xs sub-heading'>Sans</div>
                            <div className='text-2xl'>{firstFamily(THEME['--font-sans'], 'IBM Plex Sans')}</div>
                          </div>
                          <div className='flex flex-col justify-between aspect-4/3 bg-card p-6 not-last:border-r not-last:border-border'>
                            <div className='text-xs sub-heading'>Mono</div>
                            <code className='text-2xl'>{firstFamily(THEME['--font-mono'], 'IBM Plex Mono')}</code>
                          </div>
                        </div>
                      </section>
                      <section
                        className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
                        aria-labelledby='type-scale-heading'
                      >
                        <div>
                          <h2 id='type-scale-heading' className='h3'>
                            Type scale
                          </h2>
                          <p className='mt-2 max-w-3xl text-base text-muted-foreground'>
                            Sizes in px at the default 16 px root. Showcase headings pair a ramp size with semibold and
                            tracking-tight.
                          </p>
                        </div>
                        <TypeScaleTable />
                      </section>
                    </div>
                  </GridFrame>
                </TabsPanel>
                <TabsPanel value='all-tokens' className='min-w-0 flex-1 outline-none'>
                  <TokenBrowserTool embedded onOpenTokenPicker={onOpenTokenPicker} />
                </TabsPanel>
              </>,
              panelContainer
            )}
        </Tabs>
      </PageHeader>
      <div ref={setPanelContainer} className='min-w-0 flex-1' />
    </>
  )
}
