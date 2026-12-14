import { DataTable, type DataTableColumnDef } from '@/components/ui/data-table'
import { cn } from '@/lib/utils'

type NeutralTile = {
  label: string
  bgClass: string
  textClass: string
}

const NEUTRAL_ROW_1: NeutralTile[] = [
  { label: 'Neutral 950', bgClass: 'bg-neutral-950', textClass: 'text-white' },
  { label: '900', bgClass: 'bg-neutral-900', textClass: 'text-white' },
  { label: '800', bgClass: 'bg-neutral-800', textClass: 'text-white' },
  { label: '700', bgClass: 'bg-neutral-700', textClass: 'text-white' },
  { label: '600', bgClass: 'bg-neutral-600', textClass: 'text-white' },
  { label: '500', bgClass: 'bg-neutral-500', textClass: 'text-white' }
]

const NEUTRAL_ROW_2: NeutralTile[] = [
  { label: '400', bgClass: 'bg-neutral-400', textClass: 'text-neutral-950' },
  { label: '300', bgClass: 'bg-neutral-300', textClass: 'text-neutral-950' },
  { label: '200', bgClass: 'bg-neutral-200', textClass: 'text-neutral-950' },
  { label: '100', bgClass: 'bg-neutral-100', textClass: 'text-neutral-950' },
  { label: '50', bgClass: 'bg-neutral-50', textClass: 'text-neutral-950' },
  { label: 'White', bgClass: 'bg-white', textClass: 'text-neutral-950' }
]

type ContrastStepRow = {
  color1: string
  swatchClass: string
  aa45: string
  aa30: string
}

const NEUTRAL_CONTRAST_STEPS: ContrastStepRow[] = [
  {
    color1: '950',
    swatchClass: 'bg-neutral-950',
    aa45: '400 through White (6 steps)',
    aa30: '500 through White (5 steps)'
  },
  {
    color1: '900',
    swatchClass: 'bg-neutral-900',
    aa45: '400 through White (5 steps)',
    aa30: '500 through White (4 steps)'
  },
  {
    color1: '800',
    swatchClass: 'bg-neutral-800',
    aa45: '400 through White (4 steps)',
    aa30: '500 through White (3 steps)'
  },
  {
    color1: '700',
    swatchClass: 'bg-neutral-700',
    aa45: '300 through White (4 steps)',
    aa30: '400 through White (3 steps)'
  },
  {
    color1: '600',
    swatchClass: 'bg-neutral-600',
    aa45: '300 through White (3 steps)',
    aa30: '400 through White (2 steps)'
  },
  {
    color1: '500',
    swatchClass: 'bg-neutral-500',
    aa45: '50 through White (5 steps)',
    aa30: '300 through White (2 steps)'
  }
]

const CONTRAST_STEP_COLUMNS: DataTableColumnDef<ContrastStepRow>[] = [
  {
    accessorKey: 'color1',
    header: 'Color 1',
    cell: ({ row }) => (
      <span className='inline-flex items-center gap-2 font-medium text-foreground'>
        <span
          aria-hidden='true'
          className={cn('size-3.5 shrink-0 rounded-(--radius) border border-border', row.original.swatchClass)}
        />
        {row.original.color1}
      </span>
    )
  },
  {
    accessorKey: 'aa45',
    header: 'Color 2 (4.5:1 contrast)',
    meta: { wrap: true },
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.aa45}</span>
  },
  {
    accessorKey: 'aa30',
    header: 'Color 2 (3:1 contrast)',
    meta: { wrap: true },
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.aa30}</span>
  }
]

type PairingRow = {
  surface: string
  ink: string
  where: string
  previewClass: string
}

const DESIGNER_PAIRINGS: PairingRow[] = [
  {
    surface: '--canvas / --background',
    ink: '--foreground / --muted-foreground',
    where: 'Page shell & main reading area',
    previewClass: 'border border-border bg-canvas text-foreground'
  },
  {
    surface: '--card',
    ink: '--card-foreground / --muted-foreground',
    where: 'L1 & L3 containers',
    previewClass: 'border border-border bg-card text-card-foreground'
  },
  {
    surface: '--card-nested',
    ink: '--foreground / --muted-foreground',
    where: 'L2 nested sub-panels inside cards',
    previewClass: 'border border-border bg-card-nested text-foreground'
  },
  {
    surface: '--popover',
    ink: '--popover-foreground',
    where: 'Menus, selects, popovers',
    previewClass: 'border border-border bg-popover text-popover-foreground'
  },
  {
    surface: '--primary',
    ink: '--primary-foreground',
    where: 'Primary CTA buttons & active switches',
    previewClass: 'border border-primary bg-primary text-primary-foreground'
  },
  {
    surface: '--success | --warning | --destructive | --info',
    ink: '--foreground-inverse',
    where: 'Solid status badges',
    previewClass: 'border border-success bg-success text-foreground-inverse'
  },
  {
    surface: '--*-subtle (status tint)',
    ink: '--success | --warning | --destructive | --info | --favorite',
    where: 'Soft status banners & chips',
    previewClass: 'border border-success/30 bg-success-subtle text-success'
  }
]

const PAIRING_COLUMNS: DataTableColumnDef<PairingRow>[] = [
  {
    accessorKey: 'previewClass',
    header: 'Pair',
    cell: ({ row }) => (
      <span
        className={cn(
          'inline-flex h-7 w-11 items-center justify-center rounded-(--radius) text-xs font-medium',
          row.original.previewClass
        )}
      >
        Aa
      </span>
    )
  },
  {
    accessorKey: 'surface',
    header: 'Surface token',
    meta: { wrap: true },
    cell: ({ row }) => <code className='font-mono text-xs text-foreground'>{row.original.surface}</code>
  },
  {
    accessorKey: 'ink',
    header: 'Paired text token',
    meta: { wrap: true },
    cell: ({ row }) => <code className='font-mono text-xs text-foreground'>{row.original.ink}</code>
  },
  {
    accessorKey: 'where',
    header: 'Where to use',
    meta: { wrap: true },
    cell: ({ row }) => <span className='text-muted-foreground'>{row.original.where}</span>
  }
]

export function ColorContrastPairing() {
  return (
    <div className='space-y-6'>
      <div className='space-y-3'>
        <p className='text-sm text-muted-foreground'>
          SkyTrack builds neutral surfaces and text on a 12-step neutral scale (Neutral 950 through White). Pair steps
          far enough apart to satisfy 4.5:1 for body copy or 3:1 for large headings and UI boundaries.
        </p>

        <div
          className='overflow-hidden rounded-(--radius) border border-border'
          role='img'
          aria-label='12-step Neutral palette from Neutral 950 to White'
        >
          <div className='grid grid-cols-3 sm:grid-cols-6'>
            {[...NEUTRAL_ROW_1, ...NEUTRAL_ROW_2].map((tile) => (
              <div
                key={tile.label}
                className={cn('flex h-20 items-start p-3 text-xs font-medium', tile.bgClass, tile.textClass)}
              >
                {tile.label}
              </div>
            ))}
          </div>
        </div>

        <DataTable
          size='lg'
          data={NEUTRAL_CONTRAST_STEPS}
          columns={CONTRAST_STEP_COLUMNS}
          getRowId={(row) => row.color1}
          renderSearch={() => null}
          renderColumnVisibility={() => null}
          renderPagination={() => null}
          showRowCount={false}
          tableContainerClassName='[&_table]:table-fixed [&_table]:w-full'
        />
      </div>

      <DataTable
        size='lg'
        data={DESIGNER_PAIRINGS}
        columns={PAIRING_COLUMNS}
        getRowId={(row) => row.surface}
        renderSearch={() => null}
        renderColumnVisibility={() => null}
        renderPagination={() => null}
        showRowCount={false}
        tableContainerClassName='[&_table]:table-fixed [&_table]:w-full'
      />
    </div>
  )
}
