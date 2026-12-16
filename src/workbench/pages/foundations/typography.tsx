import { Badge } from '@/components/ui/badge'
import { DataTable, type DataTableColumnDef } from '@/components/ui/data-table'
import { GridFrame } from '@/workbench/shell/grid-frame'
import { PageHeader } from '@/workbench/shell/page-header'
import { firstFamily, THEME_TOKENS } from './tokens-shared'

const FONT_PAIRING = [
  {
    id: 'heading',
    role: 'Heading',
    token: '--font-heading',
    family: firstFamily(THEME_TOKENS['--font-heading'], 'Host Grotesk Variable'),
    utility: 'font-heading · .h1–.h6 · .heading',
    className: 'heading text-2xl',
    sample: 'Waypoint clearance granted'
  },
  {
    id: 'body',
    role: 'Body',
    token: '--font-sans',
    family: firstFamily(THEME_TOKENS['--font-sans'], 'IBM Plex Sans'),
    utility: 'font-sans (default)',
    className: 'font-sans text-lg',
    sample: 'Resume the leg to waypoint ALPHA at 420 m.'
  },
  {
    id: 'mono',
    role: 'Code / mono',
    token: '--font-mono',
    family: firstFamily(THEME_TOKENS['--font-mono'], 'IBM Plex Mono'),
    utility: 'font-mono · code, pre, kbd, samp',
    className: 'font-mono text-base',
    sample: "N47°22.145' E008°32.784' · ERR-TK-41"
  }
] as const

type SemanticScaleRow = { token: string; utility: string; size: string; sample: string }

const SEMANTIC_SCALE: SemanticScaleRow[] = [
  { token: '--font-body', utility: 'text-body', size: '14px', sample: 'Default paragraph and table copy.' },
  { token: '--font-label', utility: 'text-label', size: '14px', sample: 'Field labels and control captions.' },
  { token: '--font-title', utility: 'text-title', size: '20px', sample: 'Panel and card titles.' },
  { token: '--font-headline', utility: 'text-headline', size: '24px', sample: 'Screen and module headlines.' }
]

const SEMANTIC_COLUMNS: DataTableColumnDef<SemanticScaleRow>[] = [
  {
    accessorKey: 'token',
    header: 'Token',
    meta: { wrap: true },
    cell: ({ row }) => (
      <Badge variant='default' className='font-mono normal-case wrap-break-word'>
        {row.original.token}
      </Badge>
    )
  },
  {
    accessorKey: 'utility',
    header: 'Tailwind utility',
    meta: { wrap: true },
    cell: ({ row }) => <code className='block min-w-24'>{row.original.utility}</code>
  },
  {
    accessorKey: 'size',
    header: 'Size',
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.size}</span>
  },
  {
    id: 'sample',
    header: 'Sample',
    enableSorting: false,
    meta: { wrap: true },
    cell: ({ row }) => <span className={row.original.utility}>{row.original.sample}</span>
  }
]

type ProductiveScaleRow = {
  name: string
  size: string
  tracking: string
  utility: string
  status: 'Existing utility' | 'Recommended mapping'
  use: string
}

const PRODUCTIVE_SCALE: ProductiveScaleRow[] = [
  {
    name: 'label-01',
    size: '12px / 16px',
    tracking: '+0.32px',
    utility: 'text-xs',
    status: 'Recommended mapping',
    use: 'Telemetry labels'
  },
  {
    name: 'helper-text-01',
    size: '12px / 16px',
    tracking: '0',
    utility: 'text-xs',
    status: 'Existing utility',
    use: 'Input captions and units'
  },
  {
    name: 'body-compact-01',
    size: '14px / 18px',
    tracking: '+0.16px',
    utility: 'text-sm',
    status: 'Recommended mapping',
    use: 'Table rows and waypoint lists'
  },
  {
    name: 'heading-compact-01',
    size: '14px / 18px',
    tracking: '+0.16px',
    utility: 'text-sm',
    status: 'Recommended mapping',
    use: 'Card titles'
  },
  {
    name: 'heading-compact-02',
    size: '16px / 22px',
    tracking: '0',
    utility: 'text-base',
    status: 'Recommended mapping',
    use: 'Panel and section headers'
  },
  {
    name: 'code-01',
    size: '12px / 16px',
    tracking: '0',
    utility: 'font-mono text-xs',
    status: 'Existing utility',
    use: 'GPS coordinates and error codes'
  }
]

const PRODUCTIVE_COLUMNS: DataTableColumnDef<ProductiveScaleRow>[] = [
  {
    accessorKey: 'name',
    header: 'Carbon name',
    cell: ({ row }) => <code className='block min-w-24'>{row.original.name}</code>
  },
  {
    accessorKey: 'size',
    header: 'Size / line-height',
    meta: { wrap: true },
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.size}</span>
  },
  {
    accessorKey: 'tracking',
    header: 'Tracking',
    meta: { wrap: true },
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.tracking}</span>
  },
  {
    accessorKey: 'utility',
    header: 'Utility',
    meta: { wrap: true },
    cell: ({ row }) => <code className='block'>{row.original.utility}</code>
  },
  {
    accessorKey: 'status',
    header: 'Mapping',
    meta: { wrap: true },
    cell: ({ row }) => (
      <span className={row.original.status === 'Existing utility' ? '' : 'text-muted-foreground'}>
        {row.original.status}
      </span>
    )
  },
  {
    accessorKey: 'use',
    header: 'Intended use',
    meta: { wrap: true },
    cell: ({ row }) => <>{row.original.use}</>
  }
]

const HEADING_HIERARCHY = [
  {
    role: 'Page title',
    markup: `<h1 class='h1'>`,
    note: 'One per route. PageHeader renders it (36px, 48px on large screens).'
  },
  {
    role: 'Section heading',
    markup: `<h2 class='h3'>`,
    note: 'Top-level sections on a Foundations page; pair with aria-labelledby on the section.'
  },
  {
    role: 'Subsection heading',
    markup: `<h3 class='h4'>`,
    note: 'Groups nested inside a section, such as Light and Dark previews.'
  },
  {
    role: 'Card or row title',
    markup: `<h4 class='text-sm font-medium'>`,
    note: 'Compact titles inside cards, table headers, and list rows (body-compact-01 territory).'
  },
  {
    role: 'Overline label',
    markup: `<span class='text-xs sub-heading'>`,
    note: 'Uppercase, tracked, muted label above a group of controls or swatches.'
  },
  {
    role: 'Supporting copy',
    markup: `<p class='text-base text-muted-foreground'>`,
    note: 'One- or two-line section descriptions directly under the heading.'
  }
] as const

export function TypographyPage() {
  return (
    <div className='flex min-h-0 min-w-0 flex-1 flex-col'>
      <PageHeader
        title='Typography'
        description='Font pairing, semantic type sizes, and the productive scale that keeps telemetry, tables, and controls legible.'
      />
      <GridFrame>
        <div className='mx-auto w-full max-w-7xl'>
          <section
            className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
            aria-labelledby='type-pairing-heading'
          >
            <header className='max-w-3xl space-y-2'>
              <h2 id='type-pairing-heading' className='h3'>
                Font pairing
              </h2>
              <p className='text-base leading-6 text-muted-foreground'>
                Three families cover every surface: Host Grotesk for headings, IBM Plex Sans for body copy, and IBM Plex
                Mono for coordinates, codes, and other machine values.
              </p>
            </header>

            <div className='grid gap-4 md:grid-cols-3'>
              {FONT_PAIRING.map((font) => (
                <div key={font.id} className='flex flex-col gap-4 border border-border bg-card p-5'>
                  <div className='flex items-baseline justify-between gap-3'>
                    <span className='text-xs sub-heading'>{font.role}</span>
                    <code className='font-mono text-xs text-muted-foreground'>{font.token}</code>
                  </div>
                  <div className='text-sm text-muted-foreground'>{font.family}</div>
                  <p className={`${font.className} min-h-12`}>{font.sample}</p>
                  <code className='mt-auto font-mono text-xs text-muted-foreground'>{font.utility}</code>
                </div>
              ))}
            </div>
          </section>

          <section
            className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
            aria-labelledby='semantic-scale-heading'
          >
            <header className='max-w-3xl space-y-2'>
              <h2 id='semantic-scale-heading' className='h3'>
                Semantic type scale
              </h2>
              <p className='text-base leading-6 text-muted-foreground'>
                Four semantic sizes map CSS variables to Tailwind utilities. They set font size only, so pair them with
                an explicit <code className='font-mono text-xs'>leading-*</code> when a fixed line-height matters.
              </p>
            </header>

            <DataTable
              size='lg'
              data={SEMANTIC_SCALE}
              columns={SEMANTIC_COLUMNS}
              getRowId={(row) => row.token}
              renderSearch={() => null}
              renderColumnVisibility={() => null}
              renderPagination={() => null}
              showRowCount={false}
              tableContainerClassName='[&_table]:table-fixed [&_table]:w-full'
            />
          </section>

          <section
            className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
            aria-labelledby='productive-scale-heading'
          >
            <header className='max-w-3xl space-y-2'>
              <h2 id='productive-scale-heading' className='h3'>
                Productive type scale with tracking
              </h2>
              <p className='text-base leading-6 text-muted-foreground'>
                Carbon-style names for dense product UI. Rows marked{' '}
                <span className='text-foreground'>Existing utility</span> match a shipped utility exactly; the rest is
                the recommended productive mapping — take the size from the utility and set the line-height and tracking
                explicitly.
              </p>
            </header>

            <DataTable
              size='lg'
              data={PRODUCTIVE_SCALE}
              columns={PRODUCTIVE_COLUMNS}
              getRowId={(row) => row.name}
              renderSearch={() => null}
              renderColumnVisibility={() => null}
              renderPagination={() => null}
              showRowCount={false}
              tableContainerClassName='[&_table]:table-fixed [&_table]:w-full'
            />
          </section>

          <section
            className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
            aria-labelledby='heading-hierarchy-heading'
          >
            <header className='max-w-3xl space-y-2'>
              <h2 id='heading-hierarchy-heading' className='h3'>
                Heading hierarchy
              </h2>
              <p className='text-base leading-6 text-muted-foreground'>
                Headings keep a semantic element for the document outline and an opt-in class for the visual size.
                Native h1–h6 elements keep browser defaults without a class.
              </p>
            </header>

            <dl className='divide-y divide-border border border-border'>
              {HEADING_HIERARCHY.map((row) => (
                <div
                  key={row.role}
                  className='grid gap-2 px-4 py-3 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-6'
                >
                  <dt className='text-sm font-medium'>{row.role}</dt>
                  <dd className='min-w-0 space-y-1'>
                    <code className='block font-mono text-xs'>{row.markup}</code>
                    <p className='text-sm text-muted-foreground'>{row.note}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </GridFrame>
    </div>
  )
}
