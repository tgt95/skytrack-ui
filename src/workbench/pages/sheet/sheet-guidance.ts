import type { MarkdownBlock, ParsedGuideline } from '@/workbench/shared/guidelines/types'

export type SheetGuidance = {
  usage: MarkdownBlock[]
  practices: Extract<MarkdownBlock, { type: 'table' }>[]
}

function normalizeHeader(value: string) {
  return value.toLowerCase().replace(/[^a-z]/g, '')
}

function isDoDontTable(block: MarkdownBlock): block is Extract<MarkdownBlock, { type: 'table' }> {
  if (block.type !== 'table') return false
  const headers = block.headers.map(normalizeHeader)
  return headers.includes('do') && headers.includes('dont')
}

/** Select source-authored Usage copy and Do/Don't tables from a parsed guide. */
export function getSheetGuidance(guideline: ParsedGuideline | undefined): SheetGuidance | null {
  if (!guideline) return null

  const usage = (guideline.sections.Usage?.blocks ?? []).filter((block) => !isDoDontTable(block))
  const practices = guideline.orderedSectionTitles.flatMap((title) => {
    return (guideline.sections[title]?.blocks ?? []).filter(isDoDontTable)
  })

  return usage.length || practices.length ? { usage, practices } : null
}
