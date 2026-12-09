/** Parsed form of `CHANGELOG.md`, rendered by the Changelogs showcase view. */

export type ChangelogGroup = {
  title: string
  items: string[]
}

export type ChangelogRelease = {
  /** Stable anchor id, e.g. `unreleased` or `0-1-6`. */
  id: string
  /** Display version, e.g. `Unreleased` or `0.1.6`. */
  version: string
  date: string | null
  unreleased: boolean
  /** Paragraphs between the release heading and its first group. */
  notes: string[]
  groups: ChangelogGroup[]
}

export type Changelog = {
  title: string
  intro: string[]
  releases: ChangelogRelease[]
}

const HTML_COMMENT = /<!--[\s\S]*?-->/g
const RELEASE_HEADING = /^##\s+(.+?)\s*$/
const GROUP_HEADING = /^###\s+(.+?)\s*$/
const BULLET = /^\s*[-*]\s+(.+)$/
const VERSION_WITH_DATE = /^\[?([^\]\s]+)\]?(?:\s*[-–—]\s*(.+))?$/

function releaseFromHeading(heading: string): { version: string; date: string | null; unreleased: boolean } {
  const trimmed = heading.trim()
  if (/^unreleased$/i.test(trimmed)) {
    return { version: 'Unreleased', date: null, unreleased: true }
  }

  const match = trimmed.match(VERSION_WITH_DATE)
  if (match) {
    return {
      version: match[1],
      date: match[2]?.trim() ?? null,
      unreleased: false
    }
  }

  return { version: trimmed, date: null, unreleased: false }
}

function anchorFor(version: string) {
  return version
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Parses the single curated changelog. Supported shape:
 *
 *   # Title + intro paragraphs
 *   ## Unreleased
 *   ## [0.1.6] - 2026-12-07
 *   ### Added
 *   - bullet, optionally wrapped over indented lines
 */
export function parseChangelog(markdown: string): Changelog {
  const lines = markdown.replace(HTML_COMMENT, '').split(/\r?\n/)
  const changelog: Changelog = { title: 'Changelog', intro: [], releases: [] }

  let current: ChangelogRelease | null = null
  let currentGroup: ChangelogGroup | null = null
  let paragraph: string[] = []

  const flushParagraph = () => {
    const text = paragraph.join(' ').trim()
    paragraph = []
    if (!text) return
    if (current) current.notes.push(text)
    else changelog.intro.push(text)
  }

  const appendToBullet = (text: string) => {
    if (!currentGroup || currentGroup.items.length === 0) return
    const last = currentGroup.items.length - 1
    currentGroup.items[last] = `${currentGroup.items[last]} ${text}`.replace(/\s+/g, ' ').trim()
  }

  for (const rawLine of lines) {
    const line = rawLine.replace(/\s+$/, '')
    const trimmed = line.trim()

    if (!trimmed) {
      flushParagraph()
      continue
    }

    const releaseMatch = line.match(RELEASE_HEADING)
    if (releaseMatch) {
      flushParagraph()
      const parsed = releaseFromHeading(releaseMatch[1])
      current = {
        id: anchorFor(parsed.version),
        version: parsed.version,
        date: parsed.date,
        unreleased: parsed.unreleased,
        notes: [],
        groups: []
      }
      changelog.releases.push(current)
      currentGroup = null
      continue
    }

    const groupMatch = line.match(GROUP_HEADING)
    if (groupMatch && current) {
      flushParagraph()
      currentGroup = { title: groupMatch[1].trim(), items: [] }
      current.groups.push(currentGroup)
      continue
    }

    if (trimmed.startsWith('# ')) {
      flushParagraph()
      changelog.title = trimmed.slice(2).trim()
      current = null
      currentGroup = null
      continue
    }

    const bulletMatch = line.match(BULLET)
    if (bulletMatch && currentGroup) {
      flushParagraph()
      currentGroup.items.push(bulletMatch[1].trim())
      continue
    }

    // Wrapped bullet text and indented continuations.
    if (currentGroup && /^\s{2,}\S/.test(line)) {
      appendToBullet(trimmed)
      continue
    }

    // Paragraph text between headings or inside a release.
    paragraph.push(trimmed)
  }

  flushParagraph()

  // Keep only releases with content so a freshly cut, empty `Unreleased` block stays hidden.
  changelog.releases = changelog.releases.filter(
    (release) => release.groups.some((group) => group.items.length > 0) || release.notes.length > 0
  )

  // Chronological display: Unreleased first, then the newest dated release.
  const timestamp = (release: ChangelogRelease) => {
    if (!release.date) return 0
    const parsed = Date.parse(release.date)
    return Number.isNaN(parsed) ? 0 : parsed
  }
  changelog.releases.sort((a, b) => {
    if (a.unreleased !== b.unreleased) return a.unreleased ? -1 : 1
    return timestamp(b) - timestamp(a)
  })

  return changelog
}
