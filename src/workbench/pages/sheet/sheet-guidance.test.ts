import { describe, expect, it } from 'vitest'
import { parseGuidelineMarkdown } from '@/workbench/shared/guidelines/parser'
import { getSheetGuidance } from './sheet-guidance'

describe('getSheetGuidance', () => {
  it('returns Usage blocks and only tables with Do and Don’t columns', () => {
    const guide = parseGuidelineMarkdown(
      [
        '# Button',
        '## Usage',
        'Use Button for an action.',
        '',
        "| Do | Don't | Why |",
        '| --- | --- | --- |',
        '| Label actions | Use links | Keeps meaning clear |',
        '',
        '## Layout',
        '| Size | Value |',
        '| --- | --- |',
        '| Small | compact |'
      ].join('\n'),
      'button'
    )

    const result = getSheetGuidance(guide)
    expect(result?.usage).toEqual([{ type: 'paragraph', text: 'Use Button for an action.' }])
    expect(result?.practices).toHaveLength(1)
    expect(result?.practices[0].rows).toEqual([['Label actions', 'Use links', 'Keeps meaning clear']])
  })

  it('returns null when source has no Usage or Do/Don’t content', () => {
    const guide = parseGuidelineMarkdown('# Item\n\n## Layout\n\nUse compact spacing.', 'item')
    expect(getSheetGuidance(guide)).toBeNull()
    expect(getSheetGuidance(undefined)).toBeNull()
  })
})
