import changelogMarkdown from '../../../CHANGELOG.md?raw'
import { describe, expect, it } from 'vitest'
import { parseChangelog } from './parser'

const SAMPLE = `# Changelog

Package notes and release policy.

<!-- hidden comment -->

## Unreleased

### Added

- First entry with **bold** text.
- A wrapped entry that continues
  on the next line.

### Fixed

- A fix.

## [0.1.5] - 2026-11-20

### Fixed

- Older fix.

## [0.1.6] - 2026-12-07

A short release summary.

### Changed

- A changed entry.
`

describe('parseChangelog', () => {
  it('parses the title, intro, releases, dates, and groups', () => {
    const parsed = parseChangelog(SAMPLE)

    expect(parsed.title).toBe('Changelog')
    expect(parsed.intro).toEqual(['Package notes and release policy.'])
    expect(parsed.releases.map((release) => release.version)).toEqual(['Unreleased', '0.1.6', '0.1.5'])

    const [unreleased, released] = parsed.releases
    expect(unreleased).toMatchObject({
      id: 'unreleased',
      version: 'Unreleased',
      date: null,
      unreleased: true
    })
    expect(unreleased.groups.map((group) => group.title)).toEqual(['Added', 'Fixed'])
    expect(unreleased.groups[0].items).toEqual([
      'First entry with **bold** text.',
      'A wrapped entry that continues on the next line.'
    ])

    expect(released).toMatchObject({
      id: '0-1-6',
      version: '0.1.6',
      date: '2026-12-07',
      unreleased: false
    })
    expect(released.notes).toEqual(['A short release summary.'])
  })

  it('drops a freshly cut Unreleased block with no entries', () => {
    const parsed = parseChangelog(`# Changelog

## Unreleased

## [0.1.7] - 2026-12-08

### Fixed

- One fix.
`)

    expect(parsed.releases.map((release) => release.version)).toEqual(['0.1.7'])
  })

  it('hides a release without notes or items', () => {
    const parsed = parseChangelog(`# Changelog

## [0.1.7] - 2026-12-08
`)

    expect(parsed.releases).toEqual([])
  })

  it('parses the package changelog without losing bullets', () => {
    const parsed = parseChangelog(changelogMarkdown)
    const released = parsed.releases.find((release) => release.version === '0.1.6')

    expect(parsed.title).toBe('Changelog')
    expect(released).toBeDefined()
    expect(released?.date).toBe('2026-12-07')
    expect(released?.groups.length).toBeGreaterThan(0)
    expect(released?.groups.flatMap((group) => group.items).length).toBeGreaterThan(0)
    expect(released?.groups.flatMap((group) => group.items).every((item) => !item.startsWith('- '))).toBe(true)
  })
})
