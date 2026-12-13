import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowBendDoubleUpRightIcon } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DataTable, type DataTableColumnDef } from '@/components/ui/data-table'
import { Search } from '@/components/ui/search'
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import { PageBreadcrumbs } from '@/workbench/shell/page-breadcrumbs'
import { PageHeader } from '@/workbench/shell/page-header'
import { GridFrame } from '@/workbench/shell/grid-frame'
import {
  createHandle,
  Tooltip,
  TooltipArrow,
  TooltipPortal,
  TooltipPopup,
  TooltipPositioner,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'

type Theme = 'light' | 'dark'
type TokenGroup = 'Color' | 'Typography' | 'Spacing' | 'Shape' | 'Other'
type TokenSource = 'Shadcn' | 'SkyTrack' | 'Primitives'
type TokenSourceFilter = 'all' | TokenSource
type Token = {
  name: string
  source: Record<Theme, string>
  value: Record<Theme, string>
  aliases: string[]
  group: TokenGroup
  origin: TokenSource
}
type CopyTooltipHandle = NonNullable<Parameters<typeof TooltipTrigger>[0]['handle']>

const GROUPS: Array<'All' | TokenGroup> = ['All', 'Color', 'Typography', 'Spacing', 'Shape', 'Other']
const SOURCES: { value: TokenSourceFilter; label: string }[] = [
  { value: 'all', label: 'All sources' },
  { value: 'Shadcn', label: 'Shadcn' },
  { value: 'SkyTrack', label: 'SkyTrack' },
  { value: 'Primitives', label: 'Primitives' }
]
const SHADCN_TOKENS = new Set([
  '--background',
  '--foreground',
  '--card',
  '--card-foreground',
  '--popover',
  '--popover-foreground',
  '--primary',
  '--primary-foreground',
  '--secondary',
  '--secondary-foreground',
  '--muted',
  '--muted-foreground',
  '--accent',
  '--accent-foreground',
  '--destructive',
  '--border',
  '--input',
  '--ring',
  '--radius'
])
const SKYTRACK_TOKENS = new Set([
  '--canvas',
  '--card-nested',
  '--border-strong',
  '--foreground-inverse',
  '--foreground-inverse-static',
  '--foreground-static',
  '--success',
  '--warning',
  '--info',
  '--favorite',
  '--font-family',
  '--font-heading',
  '--font-sans',
  '--font-mono',
  '--font-body',
  '--font-label',
  '--font-title',
  '--font-headline',
  '--text-body',
  '--text-label',
  '--text-title',
  '--text-headline',
  '--spacing-xs',
  '--spacing-sm',
  '--spacing-md',
  '--spacing-lg',
  '--spacing-xl',
  '--spacing-2xl'
])

function sourceForToken(name: string): TokenSource {
  const semanticName = name.startsWith('--color-') ? `--${name.slice('--color-'.length)}` : name

  if (
    SHADCN_TOKENS.has(semanticName) ||
    /^--sidebar(?:-|$)/.test(semanticName) ||
    /^--chart-[1-5]$/.test(semanticName)
  ) {
    return 'Shadcn'
  }

  if (
    SKYTRACK_TOKENS.has(semanticName) ||
    /^--(?:success|warning|info|destructive|favorite)-subtle$/.test(semanticName) ||
    /^--chart-(?:[6-9]|10)$/.test(semanticName) ||
    /^--(?:surface|text-brand|icon-brand|chip|input|button-content)-/.test(semanticName)
  ) {
    return 'SkyTrack'
  }

  if (
    /^--(?:color-|brand-|brand-alt-|neutral-|critical-|success-|warning-|info-|link-|amber-|blue-|emerald-|gray-|green-|indigo-|orange-|pink-|purple-|red-|sky-|teal-|violet-|yellow-)/.test(
      name
    ) ||
    /^--(?:animate-|blur-|breakpoint-|container-|default-|ease-|font-weight-|leading-|radius-|shadow-|text-xs|text-sm|text-base|text-lg|text-xl|text-\d|tracking-)/.test(
      name
    )
  ) {
    return 'Primitives'
  }

  // Unlisted framework-generated tokens remain tracked as primitives until added to an explicit semantic set.
  return 'Primitives'
}

function isGlobalTokenRule(rule: CSSStyleRule) {
  return rule.selectorText
    .split(',')
    .map((selector) => selector.trim())
    .some(
      (selector) => selector === ':root' || selector === ':host' || selector === '.dark' || selector === ':root.dark'
    )
}

function collectDeclarations() {
  const declarations = new Map<string, Record<Theme, string>>()

  const collectStyles = (style: CSSStyleDeclaration, theme: Theme) => {
    for (const property of Array.from(style)) {
      if (!property.startsWith('--')) continue
      const values = declarations.get(property) ?? { light: '', dark: '' }
      const value = style.getPropertyValue(property).trim()
      if (value) values[theme] = value
      declarations.set(property, values)
    }
  }

  const visit = (rules: CSSRuleList, inheritedTheme?: Theme) => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule) {
        if (isGlobalTokenRule(rule)) {
          const selectors = rule.selectorText.split(',').map((selector) => selector.trim())
          const theme: Theme = selectors.includes('.dark') || selectors.includes(':root.dark') ? 'dark' : 'light'
          collectStyles(rule.style, theme)
          if ('cssRules' in rule && (rule as CSSGroupingRule).cssRules) {
            visit((rule as CSSGroupingRule).cssRules, theme)
          }
        } else if ('cssRules' in rule && (rule as CSSGroupingRule).cssRules) {
          visit((rule as CSSGroupingRule).cssRules)
        }
      } else if (rule instanceof CSSImportRule && rule.styleSheet) {
        try {
          visit(rule.styleSheet.cssRules, inheritedTheme)
        } catch {
          // Continue with same-origin stylesheets when an imported stylesheet is blocked.
        }
      } else if (inheritedTheme && 'style' in rule) {
        collectStyles((rule as CSSRule & { style: CSSStyleDeclaration }).style, inheritedTheme)
      } else if ('cssRules' in rule && (rule as CSSGroupingRule).cssRules) {
        try {
          visit((rule as CSSGroupingRule).cssRules, inheritedTheme)
        } catch {
          // Cross-origin stylesheets do not expose their rule contents.
        }
      }
    }
  }

  for (const sheet of Array.from(document.styleSheets)) {
    try {
      if (sheet.cssRules) visit(sheet.cssRules)
    } catch {
      // Continue with same-origin stylesheets when a browser blocks a stylesheet.
    }
  }

  return declarations
}

function readComputedValues(names: string[], theme: Theme) {
  const probe = document.createElement('div')
  probe.setAttribute('aria-hidden', 'true')
  probe.className = theme === 'dark' ? 'dark' : ''
  Object.assign(probe.style, {
    position: 'fixed',
    left: '-10000px',
    top: '0',
    visibility: 'hidden',
    pointerEvents: 'none'
  })
  document.body.append(probe)
  const styles = getComputedStyle(probe)
  const values = new Map(names.map((name) => [name, styles.getPropertyValue(name).trim()]))
  probe.remove()
  return values
}

function groupForToken(name: string, value: string): TokenGroup {
  if (
    /^(#|rgba?\(|hsla?\(|oklch\(|oklab\(|color\(|color-mix\(|transparent$)/i.test(value) ||
    /--(color-|brand-|neutral-|critical-|success-|warning-|info-|link-|surface-|icon-|chip-|amber-|blue-|deep-|emerald-|gray-|green-|indigo-|orange-|pink-|purple-|red-|sky-|teal-|violet-|yellow-|key-)/.test(
      name
    )
  )
    return 'Color'
  if (/--(font-|text-|font$)/.test(name)) return 'Typography'
  if (/--(spacing-|space-|gap-)/.test(name)) return 'Spacing'
  if (/--radius/.test(name)) return 'Shape'
  return 'Other'
}

function discoverTokens(): Token[] {
  const declarations = collectDeclarations()
  const names = [...declarations.keys()].sort((a, b) => a.localeCompare(b))
  const light = readComputedValues(names, 'light')
  const dark = readComputedValues(names, 'dark')

  return names.map((name) => {
    const source = declarations.get(name) ?? { light: '', dark: '' }
    const value = { light: light.get(name) ?? '', dark: dark.get(name) || light.get(name) || '' }
    const aliases = [...new Set(`${source.light} ${source.dark}`.match(/--[\w-]+/g) ?? [])]
    return {
      name,
      source,
      value,
      aliases,
      group: groupForToken(name, value.light || value.dark),
      origin: sourceForToken(name)
    }
  })
}

function measureTypeColumnWidth(table: HTMLTableElement, tokens: Token[]) {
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
  const bodyPadding = Number.parseFloat(cellStyle.paddingLeft) + Number.parseFloat(cellStyle.paddingRight)
  const longestValue = Math.max(
    ...[...new Set(tokens.map((token) => token.group))].map((value) => context.measureText(value).width)
  )

  const headerStyle = getComputedStyle(header)
  const headerPadding = Number.parseFloat(headerStyle.paddingLeft) + Number.parseFloat(headerStyle.paddingRight)
  const headerContent = header.querySelector('button > span')
  const headerWidth = headerContent?.getBoundingClientRect().width ?? 0

  return Math.ceil(Math.max(longestValue + bodyPadding, headerWidth + headerPadding))
}

function TokenThemeValue({
  value,
  source,
  group,
  tokenName,
  theme,
  tooltipHandle,
  onCopy
}: {
  value: string
  source: string
  group: TokenGroup
  tokenName: string
  theme: Theme
  tooltipHandle: CopyTooltipHandle
  onCopy: () => void
}) {
  const copyId = `${tokenName}-${theme}`
  const sourceMatchesValue = source.trim() === value.trim() && value !== ''
  const copyButton = (copyValue: string) => (
    <span className='min-w-0 max-w-full flex-1'>
      <TooltipTrigger
        handle={tooltipHandle}
        id={copyId}
        render={
          <Button
            size='sm'
            variant='ghost'
            className='h-auto min-h-0 min-w-0 w-fit max-w-full shrink justify-start rounded-none p-0 text-left font-normal whitespace-normal break-words hover:bg-transparent hover:text-foreground hover:underline focus:bg-transparent focus:text-foreground focus:underline'
            aria-label={`Copy resolved value for ${tokenName}`}
            disabled={!copyValue}
            onClick={onCopy}
          >
            {copyValue || '—'}
          </Button>
        }
      />
    </span>
  )

  return (
    <div className='min-w-0 space-y-1'>
      <div className='flex min-w-0 items-center gap-2'>
        {group === 'Color' && (
          <span aria-hidden='true' className='size-5 shrink-0 border border-border' style={{ background: value }} />
        )}
        {sourceMatchesValue ? (
          copyButton(source)
        ) : (
          <span className='block min-w-0 break-words text-foreground'>{source || 'inherited'}</span>
        )}
      </div>
      {!sourceMatchesValue && (
        <div className='flex min-w-0 items-baseline gap-1'>
          <span className='shrink-0 text-sm text-muted-foreground font-semibold w-6 h-5 flex justify-center items-center'>
            ↘
          </span>
          {copyButton(value)}
        </div>
      )}
    </div>
  )
}

export function TokenBrowserTool({
  onBack = () => {},
  embedded = false,
  onOpenTokenPicker
}: {
  onBack?: () => void
  embedded?: boolean
  onOpenTokenPicker?: () => void
}) {
  const [tokens, setTokens] = useState<Token[]>([])
  const [group, setGroup] = useState<(typeof GROUPS)[number]>('All')
  const [sourceFilter, setSourceFilter] = useState<TokenSourceFilter>('all')
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState<{ id: string; tokenName: string; value: string } | null>(null)
  const [copyError, setCopyError] = useState(false)
  const [typeColumnWidth, setTypeColumnWidth] = useState<number>()
  const tableMeasureRef = useRef<HTMLDivElement>(null)
  const tooltipHandle = useMemo(() => createHandle<string>(), [])

  useEffect(() => {
    setTokens(discoverTokens())
  }, [])

  useLayoutEffect(() => {
    if (tokens.length === 0) return
    const table = tableMeasureRef.current?.querySelector('table')
    if (!table) return

    let active = true
    const measure = () => {
      const width = measureTypeColumnWidth(table, tokens)
      if (active && width !== null) setTypeColumnWidth(width)
    }
    measure()
    void document.fonts?.ready.then(measure)

    return () => {
      active = false
    }
  }, [tokens])

  const groupTokens = useMemo(
    () =>
      tokens.filter(
        (token) =>
          (group === 'All' || token.group === group) && (sourceFilter === 'all' || token.origin === sourceFilter)
      ),
    [group, sourceFilter, tokens]
  )
  const normalizedQuery = query.trim().toLowerCase()
  const filteredTokens = useMemo(
    () =>
      groupTokens.filter((token) =>
        `${token.name} ${token.group} ${token.origin} ${token.source.light} ${token.source.dark} ${token.value.light} ${token.value.dark} ${token.aliases.join(' ')}`
          .toLowerCase()
          .includes(normalizedQuery)
      ),
    [groupTokens, normalizedQuery]
  )

  const copyValue = useCallback(async (value: string, name: string, theme: Theme) => {
    const id = `${name}-${theme}`
    try {
      await navigator.clipboard.writeText(value)
      setCopied({ id, tokenName: name, value })
      setCopyError(false)
      window.setTimeout(
        () => setCopied((current) => (current?.id === id && current.value === value ? null : current)),
        1800
      )
    } catch {
      setCopied(null)
      setCopyError(true)
    }
  }, [])

  const columns = useMemo<DataTableColumnDef<Token>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Token',
        meta: { wrap: true },
        cell: ({ row }) => (
          <Badge variant='default' className='normal-case font-mono'>
            {row.original.name}
          </Badge>
        )
      },
      {
        accessorKey: 'group',
        header: 'Type',
        meta: { wrap: true, width: typeColumnWidth },
        cell: ({ row }) => <>{row.original.group}</>
      },
      {
        id: 'light',
        accessorFn: (token) => `${token.source.light} ${token.value.light} ${token.aliases.join(' ')}`,
        header: 'Light',
        meta: { wrap: true },
        cell: ({ row }) => (
          <TokenThemeValue
            value={row.original.value.light}
            source={row.original.source.light}
            group={row.original.group}
            tokenName={row.original.name}
            theme='light'
            tooltipHandle={tooltipHandle}
            onCopy={() => void copyValue(row.original.value.light, row.original.name, 'light')}
          />
        )
      },
      {
        id: 'dark',
        accessorFn: (token) =>
          `${token.source.dark || token.source.light} ${token.value.dark} ${token.aliases.join(' ')}`,
        header: 'Dark',
        meta: { wrap: true },
        cell: ({ row }) => (
          <TokenThemeValue
            value={row.original.value.dark}
            source={row.original.source.dark || row.original.source.light}
            group={row.original.group}
            tokenName={row.original.name}
            theme='dark'
            tooltipHandle={tooltipHandle}
            onCopy={() => void copyValue(row.original.value.dark, row.original.name, 'dark')}
          />
        )
      }
    ],
    [copyValue, tooltipHandle, typeColumnWidth]
  )

  return (
    <>
      {!embedded && (
        <PageHeader
          top={
            <PageBreadcrumbs
              items={[{ label: 'Tools', href: '/tools', onClick: onBack }, { label: 'Token browser' }]}
            />
          }
          title='Token browser'
          description='Browse token aliases and resolved values in light and dark themes.'
        />
      )}
      <GridFrame>
        <section className='mx-auto w-full max-w-400 px-6 py-10 sm:px-8' aria-label='Token browser'>
          <Tabs
            value={group}
            onValueChange={(value) => value && setGroup(value as (typeof GROUPS)[number])}
            className='w-full gap-0'
          >
            <div className='mb-5 flex flex-col gap-3 2xl:flex-row 2xl:items-center 2xl:justify-between'>
              <TabsList variant='filled' showIndicator={false} aria-label='Token categories' className='flex-wrap'>
                {GROUPS.map((item) => (
                  <TabsTab key={item} value={item}>
                    {item}
                  </TabsTab>
                ))}
              </TabsList>
              <div className='flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end 2xl:flex-1 2xl:flex-nowrap'>
                <Search
                  aria-label='Search design tokens and aliases'
                  placeholder='Search tokens or aliases'
                  value={query}
                  onValueChange={setQuery}
                  className='w-full sm:min-w-56 sm:flex-1 sm:basis-64 2xl:max-w-72'
                />
                <Select<TokenSourceFilter>
                  items={SOURCES}
                  value={sourceFilter}
                  onValueChange={(value) => {
                    if (value) setSourceFilter(value as TokenSourceFilter)
                  }}
                >
                  <SelectTrigger
                    size='default'
                    aria-label='Filter tokens by source'
                    className='w-fit min-w-max shrink-0'
                  >
                    <SelectValue />
                    <SelectIcon />
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectPositioner side='bottom' align='start' sideOffset={4}>
                      <SelectPopup>
                        <SelectList>
                          {SOURCES.map((source) => (
                            <SelectItem key={source.value} value={source.value}>
                              <SelectItemIndicator />
                              <SelectItemText>{source.label}</SelectItemText>
                            </SelectItem>
                          ))}
                        </SelectList>
                      </SelectPopup>
                    </SelectPositioner>
                  </SelectPortal>
                </Select>
                {embedded && onOpenTokenPicker && (
                  <Button variant='outline' onClick={onOpenTokenPicker} className='shrink-0'>
                    <ArrowBendDoubleUpRightIcon aria-hidden='true' className='size-4' />
                    Token Picker
                  </Button>
                )}
              </div>
            </div>

            <TabsPanel value={group} className='min-w-0 outline-none'>
              <TooltipProvider delay={0}>
                <div ref={tableMeasureRef}>
                  <DataTable
                    size='lg'
                    columns={columns}
                    data={filteredTokens}
                    getRowId={(token) => token.name}
                    pageSize={50}
                    loading={tokens.length === 0}
                    emptyMessage='No tokens match this search.'
                    renderSearch={() => null}
                    renderColumnVisibility={() => null}
                  />
                </div>
                <Tooltip
                  handle={tooltipHandle}
                  open={copied !== null}
                  triggerId={copied?.id}
                  onOpenChange={(open) => {
                    if (!open) setCopied(null)
                  }}
                >
                  <TooltipPortal>
                    <TooltipPositioner side='top' sideOffset={8}>
                      <TooltipPopup>
                        <TooltipArrow />
                        Copied
                      </TooltipPopup>
                    </TooltipPositioner>
                  </TooltipPortal>
                </Tooltip>
              </TooltipProvider>
            </TabsPanel>
          </Tabs>

          <p className='sr-only' aria-live='polite'>
            {copyError ? 'Copy failed. Clipboard access is unavailable.' : copied ? `Copied ${copied.value}` : ''}
          </p>
        </section>
      </GridFrame>
    </>
  )
}
