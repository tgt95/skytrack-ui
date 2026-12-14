#!/usr/bin/env node
/**
 * Changelog helper. Drafts release-note bullets from git commits, appends them to the single
 * curated `CHANGELOG.md`, and cuts the current `Unreleased` block to a version heading.
 *
 * Usage:
 *   node scripts/changelog.mjs                     print a draft for commits since the last version bump
 *   node scripts/changelog.mjs --write             append the draft under `## Unreleased`
 *   node scripts/changelog.mjs --from <ref>        use an explicit base commit/tag
 *   node scripts/changelog.mjs --cut <version>     rename `## Unreleased` to `## [version] - date`
 *
 * `--cut` refuses a version that differs from `package.json` unless `--allow-version-mismatch`
 * is passed. The script never rewrites existing bullets; it only appends new ones and skips
 * duplicates. Review the draft before `--write`.
 *
 * Commit mapping:
 *   feat                 -> Added
 *   fix                  -> Fixed
 *   perf | refactor      -> Changed
 *   docs                 -> Docs
 *   any commit touching skills/skytrack-ui/** -> included, regardless of commit type
 *   a11y scope/subject   -> Accessibility
 *   test/chore/ci/build/style and conventional-less subjects are skipped unless they touch the skill.
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const changelogPath = path.join(root, 'CHANGELOG.md')
const packagePath = path.join(root, 'package.json')

const GROUP_ORDER = ['Added', 'Changed', 'Fixed', 'Accessibility', 'Docs']
const TYPE_GROUPS = {
  feat: 'Added',
  fix: 'Fixed',
  perf: 'Changed',
  refactor: 'Changed',
  revert: 'Changed'
}
const SKIP_TYPES = new Set(['test', 'chore', 'ci', 'build', 'style'])

const args = process.argv.slice(2)
const has = (name) => args.includes(name)
const readArg = (name) => {
  const index = args.indexOf(name)
  return index === -1 ? undefined : args[index + 1]
}

class ChangelogError extends Error {}

function git(argv) {
  try {
    return execFileSync('git', argv, { cwd: root, encoding: 'utf8' }).trimEnd()
  } catch (error) {
    throw new ChangelogError(error.stderr?.toString().trim() || error.message)
  }
}

function shortSha(sha) {
  return sha.slice(0, 7)
}

/** Last commit that changed the package version, then a release commit, then the file's creation. */
function resolveBase() {
  const explicit = readArg('--from')
  if (explicit) return git(['rev-parse', '--verify', `${explicit}^{commit}`])

  const versionChange = git(['log', '-1', '--format=%H', '-G', '^[[:space:]]*"version":', '--', 'package.json'])
  const releaseBase = readReleaseBaseMarker()

  // A cut records the commit it shipped from. Use it while it is newer than the last version bump;
  // once the next bump is committed, that commit becomes the base again.
  if (versionChange && releaseBase) {
    return isAncestor(versionChange, releaseBase) ? releaseBase : versionChange
  }
  if (releaseBase) return releaseBase
  if (versionChange) return versionChange

  const releaseCommit = git(['log', '-1', '--format=%H', '--extended-regexp', '--grep', '^chore\\(release\\):'])
  if (releaseCommit) return releaseCommit

  const created = git(['log', '-1', '--format=%H', '--diff-filter=A', '--', 'CHANGELOG.md'])
  if (created) return created

  return git(['rev-list', '--max-parents=0', 'HEAD'])
}

/** Hidden marker written by `--cut`; keeps the next draft from re-reading released commits. */
function readReleaseBaseMarker() {
  if (!fs.existsSync(changelogPath)) return null
  const match = fs.readFileSync(changelogPath, 'utf8').match(/<!--\s*release-base:([0-9a-f]{7,40})\s*-->/i)
  if (!match) return null
  try {
    return git(['rev-parse', '--verify', `${match[1]}^{commit}`])
  } catch {
    return null
  }
}

function isAncestor(ancestor, descendant) {
  try {
    execFileSync('git', ['merge-base', '--is-ancestor', ancestor, descendant], { cwd: root })
    return true
  } catch {
    return false
  }
}

function readCommits(base, to) {
  const raw = git(['log', `${base}..${to}`, '--no-merges', '--format=@@C@@%H%x1f%s%x1f%b@@F@@', '--name-only'])

  return raw
    .split('@@C@@')
    .slice(1)
    .map((chunk) => {
      const [meta = '', filesPart = ''] = chunk.split('@@F@@')
      const [sha = '', subject = '', body = ''] = meta.replace(/^\r?\n/, '').split('\u001f')
      const files = filesPart
        .split(/\r?\n/)
        .map((file) => file.trim())
        .filter(Boolean)
      return { sha, subject, body, files }
    })
    .filter((commit) => commit.sha && commit.subject)
}

function classify(commit) {
  const match = commit.subject.match(/^(\w+)(?:\(([^)]+)\))?(!)?:\s+(.+)$/)
  if (/^chore\(release\)/i.test(commit.subject)) return null

  const type = match ? match[1].toLowerCase() : ''
  const scope = match ? (match[2] ?? '') : ''
  const text = match ? match[4] : commit.subject
  const accessibility = /a11y|accessib/i.test(`${scope} ${commit.subject}`)
  const updatesSkill = commit.files.some((file) => file.startsWith('skills/skytrack-ui/'))

  if (updatesSkill) {
    const group = accessibility ? 'Accessibility' : TYPE_GROUPS[type] ?? 'Docs'
    return { group, text: `Update skytrack-ui skill: ${text}` }
  }

  if (accessibility) return { group: 'Accessibility', text }
  if (TYPE_GROUPS[type]) return { group: TYPE_GROUPS[type], text }
  if (SKIP_TYPES.has(type)) return null
  if (type === 'docs') return { group: 'Docs', text }
  return null
}

function normalizeBullet(text) {
  return text
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^\s*[-*]\s+/, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

function sentenceCase(text) {
  const cleaned = text.trim().replace(/\s+/g, ' ')
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1)
}

function groupEntries(commits) {
  const groups = new Map()
  const skipped = []

  for (const commit of commits) {
    const mapped = classify(commit)
    if (!mapped) {
      skipped.push(commit)
      continue
    }
    const list = groups.get(mapped.group) ?? []
    list.push({ text: sentenceCase(mapped.text), sha: commit.sha })
    groups.set(mapped.group, list)
  }

  return { groups, skipped }
}

function splitChangelog(text) {
  return text.split(/\r?\n/)
}

function unreleasedBounds(lines) {
  const start = lines.findIndex((line) => /^##\s+Unreleased\s*$/i.test(line))
  if (start === -1) return null

  let end = lines.length
  for (let index = start + 1; index < lines.length; index++) {
    if (/^##\s+/.test(lines[index])) {
      end = index
      break
    }
  }
  return { start, end }
}

function existingBullets(lines, start, end) {
  const seen = new Set()
  for (let index = start; index < end; index++) {
    const match = lines[index].match(/^\s*[-*]\s+(.+)$/)
    if (match) seen.add(normalizeBullet(match[1]))
  }
  return seen
}

function existingCommitMarkers(lines, start, end) {
  const markers = new Set()
  for (let index = start; index < end; index++) {
    for (const match of lines[index].matchAll(/<!--\s*commit:([0-9a-f]{7,40})\s*-->/gi)) {
      markers.add(match[1].slice(0, 7).toLowerCase())
    }
  }
  return markers
}

function ensureBlankAfter(lines, blockEnd) {
  if (blockEnd >= lines.length) return
  if (lines[blockEnd].trim() !== '') lines.splice(blockEnd, 0, '')
}

function insertGroup(lines, group, bullets) {
  const bounds = unreleasedBounds(lines)
  if (!bounds) throw new ChangelogError('`## Unreleased` heading not found in CHANGELOG.md')

  const heading = lines.findIndex(
    (line, index) =>
      index > bounds.start &&
      index < bounds.end &&
      new RegExp(`^###\\s+${group.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'i').test(line)
  )

  if (heading !== -1) {
    let lastContent = heading
    for (let index = heading + 1; index < bounds.end; index++) {
      if (/^###\s+/.test(lines[index])) break
      if (lines[index].trim() !== '') lastContent = index
    }
    const block = lastContent === heading ? ['', ...bullets] : bullets
    const insertAt = lastContent + 1
    lines.splice(insertAt, 0, ...block)
    ensureBlankAfter(lines, insertAt + block.length)
    return
  }

  let lastContent = bounds.start
  for (let index = bounds.start + 1; index < bounds.end; index++) {
    if (lines[index].trim() !== '') lastContent = index
  }
  const block = ['', `### ${group}`, '', ...bullets]
  const insertAt = lastContent + 1
  lines.splice(insertAt, 0, ...block)
  ensureBlankAfter(lines, insertAt + block.length)
}

function orderedGroups(groups) {
  const known = GROUP_ORDER.filter((group) => groups.has(group))
  const extra = [...groups.keys()].filter((group) => !GROUP_ORDER.includes(group))
  return [...known, ...extra]
}

function buildDraft(commits) {
  const { groups, skipped } = groupEntries(commits)

  if (groups.size === 0) {
    return { groups, skipped, markdown: '' }
  }

  const lines = []
  for (const group of orderedGroups(groups)) {
    const entries = groups.get(group)
    lines.push(`### ${group}`, '')
    for (const entry of entries) lines.push(`- ${entry.text}`)
    lines.push('')
  }

  return { groups, skipped, markdown: lines.join('\n').trimEnd() }
}

function joinLines(lines, eol) {
  const text = lines.join(eol)
  return text.endsWith(eol) ? text : text + eol
}

function writeDraft(commits) {
  const { groups, skipped } = groupEntries(commits)
  const original = fs.readFileSync(changelogPath, 'utf8')
  const eol = original.includes('\r\n') ? '\r\n' : '\n'
  const lines = splitChangelog(original)
  const bounds = unreleasedBounds(lines)
  if (!bounds) throw new ChangelogError('`## Unreleased` heading not found in CHANGELOG.md')

  const seen = existingBullets(lines, bounds.start, bounds.end)
  const seenCommits = existingCommitMarkers(lines, bounds.start, bounds.end)
  let added = 0

  for (const group of orderedGroups(groups)) {
    const bullets = []
    for (const entry of groups.get(group)) {
      const sha = entry.sha.slice(0, 7).toLowerCase()
      if (seenCommits.has(sha)) continue
      const key = normalizeBullet(entry.text)
      if (seen.has(key)) continue
      seen.add(key)
      seenCommits.add(sha)
      bullets.push(`- ${entry.text} <!-- commit:${sha} -->`)
      added++
    }
    if (bullets.length) insertGroup(lines, group, bullets)
  }

  if (added > 0) fs.writeFileSync(changelogPath, joinLines(lines, eol))
  return { added, skipped }
}

function cutRelease(version, date) {
  const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'))
  if (version !== pkg.version && !has('--allow-version-mismatch')) {
    throw new ChangelogError(
      `Version ${version} does not match package.json (${pkg.version}). Bump the package first or pass --allow-version-mismatch.`
    )
  }

  const original = fs.readFileSync(changelogPath, 'utf8')
  const eol = original.includes('\r\n') ? '\r\n' : '\n'
  const lines = splitChangelog(original)
  const bounds = unreleasedBounds(lines)
  if (!bounds) throw new ChangelogError('`## Unreleased` heading not found in CHANGELOG.md')

  const hasEntries = lines.slice(bounds.start + 1, bounds.end).some((line) => /^\s*[-*]\s+\S/.test(line))
  if (!hasEntries) throw new ChangelogError('`## Unreleased` has no entries to cut')

  const releaseHeading = `## [${version}] - ${date}`
  if (lines.some((line) => line.trim() === releaseHeading || line.trim().startsWith(`## [${version}]`))) {
    throw new ChangelogError(`CHANGELOG.md already has a heading for ${version}`)
  }

  lines.splice(bounds.start, 0, '## Unreleased', '')
  lines[bounds.start + 2] = releaseHeading
  const marker = `<!-- release-base:${git(['rev-parse', '--short=7', 'HEAD'])} -->`
  const markerAt = bounds.start + 3
  if (lines[markerAt] === '') lines.splice(markerAt, 1)
  lines.splice(markerAt, 0, '', marker, '')
  fs.writeFileSync(changelogPath, joinLines(lines, eol))

  return releaseHeading
}

function printDraft(draft, commits, base, to) {
  const skipped = draft.skipped.length
  process.stdout.write(`[changelog] base ${shortSha(base)} -> ${to}: ${commits.length} commits, ${skipped} skipped\n`)

  if (!draft.markdown) {
    process.stdout.write('[changelog] nothing to draft\n')
    return
  }

  process.stdout.write(`\n## Unreleased (draft)\n\n${draft.markdown}\n`)

  if (skipped) {
    process.stdout.write('\nSource commits skipped (internal or non-conventional):\n')
    for (const commit of draft.skipped) {
      process.stdout.write(`  ${shortSha(commit.sha)} ${commit.subject}\n`)
    }
  }

  process.stdout.write('\nSource commits (not written):\n')
  for (const commit of commits) {
    process.stdout.write(`  ${shortSha(commit.sha)} ${commit.subject}\n`)
  }
}

function main() {
  if (has('--help') || has('-h')) {
    process.stdout.write(
      'Usage: node scripts/changelog.mjs [--write] [--from <ref>] [--cut <version> [--date YYYY-MM-DD]]\n'
    )
    return
  }

  if (has('--cut')) {
    const version = readArg('--cut')
    if (!version) throw new ChangelogError('--cut needs a version, e.g. --cut 0.1.7')
    const date = readArg('--date') ?? new Date().toISOString().slice(0, 10)
    const heading = cutRelease(version, date)
    process.stdout.write(`[changelog] wrote ${heading}\n`)
    return
  }

  const base = resolveBase()
  const to = readArg('--to') ?? 'HEAD'
  const commits = readCommits(base, to)
  const draft = buildDraft(commits)

  if (has('--write')) {
    const { added, skipped } = writeDraft(commits)
    process.stdout.write(
      `[changelog] base ${shortSha(base)}: appended ${added} entries (${skipped.length} commits skipped)\n`
    )
    process.stdout.write(`[changelog] wrote ${path.relative(root, changelogPath)}\n`)
    return
  }

  printDraft(draft, commits, base, to)
}

try {
  main()
} catch (error) {
  if (error instanceof ChangelogError) {
    process.stderr.write(`[changelog] ${error.message}\n`)
    process.exit(1)
  }
  throw error
}
