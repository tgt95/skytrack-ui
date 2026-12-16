import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { DataTable, type DataTableColumnDef } from '@/components/ui/data-table'
import { Search } from '@/components/ui/search'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import { PageBreadcrumbs } from '@/workbench/shell/page-breadcrumbs'
import { PageHeader } from '@/workbench/shell/page-header'
import { GridFrame } from '@/workbench/shell/grid-frame'

type TokenGroup = 'Shadcn' | 'SkyTrack' | 'Primitives'
export type TokenNote = { token: string; role: string; use: string; group: TokenGroup }

const GROUPS: Array<'All' | TokenGroup> = ['All', 'Shadcn', 'SkyTrack', 'Primitives']

export const TOKEN_NOTES: TokenNote[] = [
  {
    token: '--background',
    role: 'Base app surface.',
    use: 'Page body, Dialog, Input, and DataTable rows.',
    group: 'Shadcn'
  },
  {
    token: '--foreground',
    role: 'Default text and icon color.',
    use: 'Headings, body copy, and primary icons.',
    group: 'Shadcn'
  },
  {
    token: '--card',
    role: 'Primary container surface.',
    use: 'Card, panels, and deep groups inside nested cards.',
    group: 'Shadcn'
  },
  {
    token: '--card-foreground',
    role: 'Text color on cards.',
    use: 'Card content that needs an explicit paired foreground.',
    group: 'Shadcn'
  },
  {
    token: '--popover',
    role: 'Floating surface.',
    use: 'Popover, Menu, Select, Combobox, and Command panels.',
    group: 'Shadcn'
  },
  {
    token: '--popover-foreground',
    role: 'Text color on floating surfaces.',
    use: 'Content inside popovers, menus, and command panels.',
    group: 'Shadcn'
  },
  {
    token: '--primary',
    role: 'Main brand/action color.',
    use: 'Primary Button, checked Checkbox/Radio, and active links.',
    group: 'Shadcn'
  },
  {
    token: '--primary-foreground',
    role: 'Content color on primary fill.',
    use: 'Text and icons inside filled primary controls.',
    group: 'Shadcn'
  },
  {
    token: '--secondary',
    role: 'Secondary control surface.',
    use: 'Secondary Button, ComboboxChip, and active tab pills.',
    group: 'Shadcn'
  },
  {
    token: '--secondary-foreground',
    role: 'Content color on secondary fill.',
    use: 'Text and icons in secondary controls.',
    group: 'Shadcn'
  },
  {
    token: '--muted',
    role: 'Low emphasis surface or track.',
    use: 'Table headers, Slider/Progress/Meter tracks, and skeletons.',
    group: 'Shadcn'
  },
  {
    token: '--muted-foreground',
    role: 'Supporting text and icon color.',
    use: 'Captions, helper text, placeholders, and metadata.',
    group: 'Shadcn'
  },
  {
    token: '--accent',
    role: 'Interactive highlight overlay.',
    use: 'Hovered/selected Menu, Select, Command, and ghost Button rows.',
    group: 'Shadcn'
  },
  {
    token: '--accent-foreground',
    role: 'Content color on accent fill.',
    use: 'Text and icons in highlighted interactive rows.',
    group: 'Shadcn'
  },
  {
    token: '--destructive',
    role: 'Danger/error semantic color.',
    use: 'Destructive Button/menu items and error feedback.',
    group: 'Shadcn'
  },
  {
    token: '--border',
    role: 'Default divider and outline.',
    use: 'Cards, tables, dialogs, and standard separators.',
    group: 'Shadcn'
  },
  {
    token: '--input',
    role: 'Form-control border color.',
    use: 'Input, Field, Select trigger, Switch, and Radio.',
    group: 'Shadcn'
  },
  { token: '--ring', role: 'Keyboard focus indicator.', use: 'Visible focus outlines and rings.', group: 'Shadcn' },
  {
    token: '--radius',
    role: 'Base component corner radius.',
    use: 'Shared by component radius utilities; currently 2px.',
    group: 'Shadcn'
  },
  {
    token: '--chart-1 … --chart-5',
    role: 'Default categorical chart series.',
    use: 'Distinct data series in charts; not for status meaning.',
    group: 'Shadcn'
  },
  {
    token: '--sidebar*',
    role: 'Navigation rail color slots.',
    use: 'Sidebar surface, text, selected/hover items, borders, and focus.',
    group: 'Shadcn'
  },

  {
    token: '--canvas',
    role: 'Outer page surface behind cards.',
    use: 'App shell, sheet, and page areas that sit behind Card.',
    group: 'SkyTrack'
  },
  {
    token: '--card-nested',
    role: 'Secondary surface inside Card.',
    use: 'Groups nested inside Card; pair with text-foreground.',
    group: 'SkyTrack'
  },
  {
    token: '--border-strong',
    role: 'Higher contrast outline.',
    use: 'Emphasized control/container borders that need non-text contrast.',
    group: 'SkyTrack'
  },
  {
    token: '--foreground-inverse',
    role: 'Text on strong filled colors.',
    use: 'Filled status Badges and selected/pressed controls.',
    group: 'SkyTrack'
  },
  {
    token: '--foreground-static / --foreground-inverse-static',
    role: 'Theme-stable dark or light ink.',
    use: 'Only when content must keep a fixed contrast role across themes; no current component consumer.',
    group: 'SkyTrack'
  },
  {
    token: '--success',
    role: 'Strong positive status color.',
    use: 'Success Badge, confirmation, and positive status text.',
    group: 'SkyTrack'
  },
  {
    token: '--warning',
    role: 'Strong caution status color.',
    use: 'Warning Badge, caution feedback, and warning status text.',
    group: 'SkyTrack'
  },
  {
    token: '--info',
    role: 'Informational status color.',
    use: 'Info Badge, help feedback, and informational status text.',
    group: 'SkyTrack'
  },
  {
    token: '--favorite',
    role: 'Saved/starred state color.',
    use: 'Favorite or bookmarked states only.',
    group: 'SkyTrack'
  },
  {
    token: '--success-subtle / --warning-subtle / --info-subtle',
    role: 'Soft status surfaces.',
    use: 'Status banners, chips, and rows; pair with the matching strong text token.',
    group: 'SkyTrack'
  },
  {
    token: '--destructive-subtle / --favorite-subtle',
    role: 'Soft danger or favorite surfaces.',
    use: 'Error/danger and saved-state banners, chips, or rows.',
    group: 'SkyTrack'
  },
  {
    token: '--chart-6 … --chart-10',
    role: 'Extra categorical chart series.',
    use: 'Extend chart palettes when more than five series are needed.',
    group: 'SkyTrack'
  },
  {
    token: '--surface-*',
    role: 'Brand/status surface variants.',
    use: 'Light/dark surface recipes; current UI components prefer semantic surface/status tokens.',
    group: 'SkyTrack'
  },
  {
    token: '--text-brand-* / --icon-brand-*',
    role: 'Brand text/icon states.',
    use: 'Brand, hover, and active states; no current component consumer found.',
    group: 'SkyTrack'
  },
  {
    token: '--chip-* / --input-* / --button-content-*',
    role: 'Component-specific fill, border, and content colors.',
    use: 'Archived component palette from archived/styles/brand.css; inactive in the current UI.',
    group: 'SkyTrack'
  },
  {
    token: '--spacing-xs',
    role: '4px base spatial unit.',
    use: 'Intended for tight gaps, icon padding, and hairline-adjacent offsets.',
    group: 'SkyTrack'
  },
  {
    token: '--spacing-sm',
    role: '8px step of the spacing scale.',
    use: 'Intended for compact gaps between related controls, text, and list items.',
    group: 'SkyTrack'
  },
  {
    token: '--spacing-md',
    role: '12px step of the spacing scale.',
    use: 'Intended for default component padding and stacked content gaps.',
    group: 'SkyTrack'
  },
  {
    token: '--spacing-lg',
    role: '16px step of the spacing scale.',
    use: 'Intended for card and section padding plus standard stack rhythm.',
    group: 'SkyTrack'
  },
  {
    token: '--spacing-xl',
    role: '24px step of the spacing scale.',
    use: 'Intended for generous padding and gaps between grouped blocks.',
    group: 'SkyTrack'
  },
  {
    token: '--spacing-2xl',
    role: '32px step of the spacing scale.',
    use: 'Intended for large section spacing and page-level layout rhythm.',
    group: 'SkyTrack'
  },

  {
    token: '--brand-* / --brand-alt-*',
    role: 'Brand and alternate neutral ramps.',
    use: 'Palette source for semantic aliases; use --primary or surface roles in components.',
    group: 'Primitives'
  },
  {
    token: '--neutral-* / --color-*',
    role: 'Neutral and Tailwind primitive ramps.',
    use: 'Foundation values that back semantic surface, text, and border tokens.',
    group: 'Primitives'
  },
  {
    token: '--critical-* / --success-* / --warning-* / --info-* / --link-*',
    role: 'Role-specific color ramps.',
    use: 'Palette inputs for status/link recipes; prefer --destructive, --success, --warning, --info, or link roles in UI.',
    group: 'Primitives'
  },
  {
    token: '--spacing-xs … --spacing-2xl',
    role: 'Named spacing scale from 4px to 32px.',
    use: 'Shared layout rhythm; current components commonly use Tailwind spacing utilities.',
    group: 'Primitives'
  },
  {
    token: '--font-family / --font-body / --font-label / --font-title / --font-headline',
    role: 'Shared font family and type-size roles.',
    use: 'Base typography and named text roles mapped into the theme.',
    group: 'Primitives'
  }
]

function measureTypeColumnWidth(table: HTMLTableElement) {
  const headerCells = Array.from(table.tHead?.rows[0]?.cells ?? [])
  const typeIndex = headerCells.findIndex((cell) => cell.textContent?.trim().startsWith('Type'))
  const header = headerCells[typeIndex]
  const bodyCell = table.tBodies[0]?.rows[0]?.cells[typeIndex]
  if (typeIndex < 0 || !header || !bodyCell) return null

  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context) return null

  const cellStyle = getComputedStyle(bodyCell)
  context.font = `${cellStyle.fontStyle} ${cellStyle.fontWeight} ${cellStyle.fontSize} ${cellStyle.fontFamily}`
  const cellPadding = Number.parseFloat(cellStyle.paddingLeft) + Number.parseFloat(cellStyle.paddingRight)
  const groupWidth = Math.max(
    ...[...new Set(TOKEN_NOTES.map((note) => note.group))].map((value) => context.measureText(value).width)
  )

  const headerStyle = getComputedStyle(header)
  const headerPadding = Number.parseFloat(headerStyle.paddingLeft) + Number.parseFloat(headerStyle.paddingRight)
  const headerContentWidth = header.querySelector('button > span')?.getBoundingClientRect().width ?? 0

  return Math.ceil(Math.max(groupWidth + cellPadding, headerContentWidth + headerPadding))
}

export function TokenGuide({ onBack }: { onBack: () => void }) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState<(typeof GROUPS)[number]>('All')
  const [typeColumnWidth, setTypeColumnWidth] = useState<number>()
  const tableMeasureRef = useRef<HTMLDivElement>(null)

  const notes = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return TOKEN_NOTES.filter((note) => {
      if (group !== 'All' && note.group !== group) return false
      return !normalized || `${note.token} ${note.role} ${note.use}`.toLowerCase().includes(normalized)
    })
  }, [group, query])

  useLayoutEffect(() => {
    const table = tableMeasureRef.current?.querySelector('table')
    if (!table) return

    let active = true
    const measure = () => {
      const width = measureTypeColumnWidth(table)
      if (active && width !== null) setTypeColumnWidth(width)
    }
    measure()
    void document.fonts?.ready.then(measure)

    return () => {
      active = false
    }
  }, [])

  const columns = useMemo<DataTableColumnDef<TokenNote>[]>(
    () => [
      {
        accessorKey: 'token',
        header: 'Token',
        meta: { wrap: true },
        cell: ({ row }) => (
          <Badge variant='default' className='normal-case font-mono whitespace-normal break-words'>
            {row.original.token}
          </Badge>
        )
      },
      {
        accessorKey: 'group',
        header: 'Type',
        meta: { wrap: true, width: typeColumnWidth },
        cell: ({ row }) => <span>{row.original.group}</span>
      },
      { accessorKey: 'role', header: 'Meaning', meta: { wrap: true } },
      {
        accessorKey: 'use',
        header: 'Use in',
        meta: { wrap: true },
        cell: ({ row }) => <span>{row.original.use}</span>
      }
    ],
    [typeColumnWidth]
  )

  return (
    <>
      <PageHeader
        top={
          <PageBreadcrumbs items={[{ label: 'Tools', href: '/tools', onClick: onBack }, { label: 'Token guide' }]} />
        }
        title='Token guide'
        description='Short definitions for Shadcn roles and SkyTrack token additions, with common component use.'
        bottom={<span className='text-sm text-muted-foreground'>{notes.length} entries</span>}
      />
      <GridFrame>
        <section className='mx-auto w-full max-w-400 px-6 py-10 sm:px-8' aria-label='Token guide'>
          <section className='mb-10 space-y-5' aria-labelledby='shadcn-token-groups'>
            <div className='space-y-2'>
              <h2 id='shadcn-token-groups' className='h2'>
                Shadcn token roles
              </h2>
              <p className='text-sm text-muted-foreground'>
                Use semantic roles so surfaces, content, and states adapt together across themes.
              </p>
            </div>

            <div className='grid gap-6 xl:grid-cols-3'>
              <section aria-labelledby='surface-text-title' className='border-t border-border pt-4'>
                <h3 id='surface-text-title' className='h4'>
                  1. Surface &amp; Text
                </h3>
                <ul className='mt-3 list-disc space-y-3 pl-5 text-sm'>
                  <li>
                    <code>--background / --foreground</code>: default page background (<code>&lt;body&gt;</code>) and
                    primary text/icon color.
                  </li>
                  <li>
                    <code>--card / --card-foreground</code>: grouped content surfaces such as Card, panels, Dialog, and
                    AlertDialog.
                  </li>
                  <li>
                    <code>--popover / --popover-foreground</code>: floating surfaces such as Popover, Menu, Select,
                    Combobox, and ContextMenu popups.
                  </li>
                </ul>
              </section>

              <section aria-labelledby='action-hierarchy-title' className='border-t border-border pt-4'>
                <h3 id='action-hierarchy-title' className='h4'>
                  2. Action &amp; Hierarchy
                </h3>
                <ul className='mt-3 list-disc space-y-3 pl-5 text-sm'>
                  <li>
                    <code>--primary / --primary-foreground</code>: strongest brand action; primary Button, active
                    Checkbox/Radio, and Slider indicator.
                  </li>
                  <li>
                    <code>--secondary / --secondary-foreground</code>: supporting controls with less emphasis; secondary
                    Button, Combobox chip, active Tabs, and default Alert.
                  </li>
                  <li>
                    <code>--muted</code>: quiet surfaces for Slider/Progress/Meter/Switch tracks, DataTable headers,
                    skeletons, Avatar fallback, and Dropzone.
                  </li>
                  <li>
                    <code>--muted-foreground</code>: secondary text/icons such as descriptions, helper text,
                    placeholders, captions, secondary labels, and disabled states.
                  </li>
                  <li>
                    <code>--accent / --accent-foreground</code>: transient hover/highlight/active state for Menu,
                    Select, Command, Combobox, Toolbar, ghost/outline Button hover, and Calendar today/range-middle
                    days.
                  </li>
                </ul>
              </section>

              <section aria-labelledby='structure-validation-title' className='border-t border-border pt-4'>
                <h3 id='structure-validation-title' className='h4'>
                  3. Structure &amp; Validation
                </h3>
                <ul className='mt-3 list-disc space-y-3 pl-5 text-sm'>
                  <li>
                    <code>--border</code>: standard outlines for containers, Cards, Table rows, dividers, and Dialogs.
                  </li>
                  <li>
                    <code>--input</code>: dedicated form-control border for Input, Field, Select trigger, Combobox,
                    Switch, and Radio; use it when the input area needs a clearer boundary than a general divider.
                  </li>
                  <li>
                    <code>--ring</code>: keyboard focus ring, including <code>focus-visible:ring-ring</code> and{' '}
                    <code>outline-ring/50</code>.
                  </li>
                  <li>
                    <code>--destructive</code>: validation errors and dangerous actions such as Delete.
                  </li>
                </ul>
              </section>
            </div>

            <aside className='border-l-2 border-primary bg-muted/40 p-4 text-sm' aria-label='Token role distinction'>
              <strong>Quick distinction:</strong> <code>--secondary</code> is for a supporting component that stands on
              its own; <code>--muted</code> is for quiet surfaces, tracks, and secondary labels; <code>--accent</code>{' '}
              is for a temporary interaction state such as hover or highlighted selection.
            </aside>
          </section>

          <h2 className='mb-4 h3'>Complete token index</h2>

          <Tabs
            value={group}
            onValueChange={(value) => value && setGroup(value as (typeof GROUPS)[number])}
            className='w-full gap-0'
          >
            <div className='mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
              <TabsList
                variant='filled'
                showIndicator={false}
                aria-label='Token guide categories'
                className='flex-wrap'
              >
                {GROUPS.map((item) => (
                  <TabsTab key={item} value={item}>
                    {item}
                  </TabsTab>
                ))}
              </TabsList>
              <Search
                aria-label='Search token guide'
                placeholder='Search token, role, or component'
                value={query}
                onValueChange={setQuery}
                className='w-full sm:max-w-160'
              />
            </div>

            <TabsPanel value={group} className='min-w-0 outline-none'>
              <div ref={tableMeasureRef}>
                <DataTable
                  size='lg'
                  columns={columns}
                  data={notes}
                  getRowId={(note) => `${note.group}-${note.token}`}
                  pageSize={50}
                  emptyMessage='No token notes match this search.'
                  renderSearch={() => null}
                  renderColumnVisibility={() => null}
                />
              </div>
            </TabsPanel>
          </Tabs>
        </section>
      </GridFrame>
    </>
  )
}
