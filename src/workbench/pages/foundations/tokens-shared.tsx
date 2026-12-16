import { useState, type CSSProperties } from 'react'
import { DataTable, type DataTableColumnDef } from '@/components/ui/data-table'
import { Badge } from '@/components/ui/badge'
import themeCss from '@/index.css?raw'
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

export const LIGHT_TOKENS = readBlock(themeCss, ':root')
export const DARK_TOKENS = readBlock(themeCss, '.dark')
export const THEME_TOKENS = readBlock(themeCss, '@theme inline')

export const TYPE_SCALE = [
  { className: 'text-xs', size: '12', line: '16' },
  { className: 'text-sm', size: '14', line: '20' },
  { className: 'text-base', size: '16', line: '24' },
  { className: 'text-lg', size: '18', line: '28' },
  { className: 'text-xl', size: '20', line: '28' },
  { className: 'text-2xl', size: '24', line: '32' },
  { className: 'text-3xl', size: '30', line: '36' }
] as const

export const TOKEN_GROUPS = [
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
    id: 'spacing',
    title: 'Spacing',
    description:
      'A 4px-base spacing scale (4–32px) for gaps, padding, and layout rhythm. Reference tokens only — components currently use Tailwind spacing utilities directly.',
    tokens: ['--spacing-xs', '--spacing-sm', '--spacing-md', '--spacing-lg', '--spacing-xl', '--spacing-2xl']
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
      '--foreground-inverse',
      '--foreground-static',
      '--foreground-inverse-static'
    ]
  },
  {
    id: 'status',
    title: 'Semantic',
    description:
      'Primary is the brand accent. Destructive, success, warning and info carry status meaning; favorite is for starred state only.',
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
    title: 'Data visualization',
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
        className='block max-w-full cursor-pointer text-left font-mono text-xs underline-offset-2 hover:text-foreground hover:underline'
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

function isColorValue(value: string): boolean {
  return /#|rgb|hsl|okl|color-mix|var\(--color|transparent|currentcolor|white|black/i.test(value)
}

function ColorSwatch({ value, surface }: { value: string; surface: 'light' | 'dark' }) {
  if (!isColorValue(value)) return null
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
      <Badge variant='default' className='font-mono normal-case wrap-break-word'>
        {row.original.token}
      </Badge>
    )
  },
  {
    accessorKey: 'meaning',
    header: 'Meaning',
    meta: { wrap: true },
    cell: ({ row }) => <>{row.original.meaning}</>
  },
  {
    accessorKey: 'use',
    header: 'Use in',
    meta: { wrap: true },
    cell: ({ row }) => <>{row.original.use}</>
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

export function TokenTable({ tokens }: { tokens: readonly string[] }) {
  const rows = tokens.map((token) => {
    const details = TOKEN_DETAILS.get(token)
    return {
      token,
      meaning: details?.meaning ?? '—',
      use: details?.use ?? '—',
      light: LIGHT_TOKENS[token] ?? '—',
      dark: DARK_TOKENS[token] ?? LIGHT_TOKENS[token] ?? '—'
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

export function firstFamily(stack: string | undefined, fallback: string) {
  let family = stack?.split(',')[0]?.trim()
  if (family?.startsWith('var(')) {
    const token = family.match(/^var\((--[\w-]+)/)?.[1]
    family = (token && LIGHT_TOKENS[token]) || fallback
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

export function TypeScaleTable() {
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

export function RadiusScale() {
  return (
    <div className='flex w-fit flex-col items-center gap-2'>
      <button
        type='button'
        className='flex w-fit flex-col items-center gap-2 text-sm text-muted-foreground hover:text-foreground'
        onClick={() => void navigator.clipboard.writeText('2px')}
        aria-label='Copy 2px radius token value'
      >
        <span className='size-14 border border-foreground/30 bg-muted' style={{ borderRadius: '2px' }} />
        <code>2px</code>
      </button>
      <p className='max-w-40 text-center text-xs text-muted-foreground'>
        Every <code>--radius-2xs</code> … <code>--radius-3xl</code> step resolves to 2px.
      </p>
    </div>
  )
}

export const LIGHT_PREVIEW_STYLE = {
  '--background': 'var(--color-white)',
  '--canvas': 'var(--color-neutral-100)',
  '--foreground': 'var(--color-neutral-950)',
  '--card': 'var(--color-white)',
  '--card-foreground': 'var(--color-neutral-950)',
  '--card-nested': 'color-mix(in oklch, var(--color-neutral-200) 35%, var(--color-white))',
  '--muted': 'var(--color-neutral-200)',
  '--muted-foreground': 'var(--color-neutral-500)',
  '--primary': '#7357ff',
  '--primary-foreground': 'var(--color-violet-50)',
  '--secondary': 'var(--color-neutral-200)',
  '--secondary-foreground': 'var(--color-neutral-900)',
  '--accent': 'color-mix(in oklch, var(--color-neutral-950) 7%, transparent)',
  '--accent-foreground': 'var(--color-neutral-900)',
  '--destructive': 'var(--color-red-700)',
  '--destructive-subtle': 'color-mix(in oklch, var(--color-red-700) 7%, var(--color-white))',
  '--border': 'var(--color-neutral-200)',
  '--border-strong': 'color-mix(in oklch, var(--color-neutral-500) 40%, var(--color-neutral-400))',
  '--input': 'var(--color-neutral-200)',
  '--ring': 'var(--color-neutral-400)'
} as CSSProperties
