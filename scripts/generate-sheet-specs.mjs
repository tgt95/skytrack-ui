#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Generates src/workbench/data/component-specs/component-specs.generated.json from component
 * source. The JSON is the reviewable record of facts that must not be
 * hand-copied:
 *
 * - axis candidates: cva() variant keys and their defaultVariants, plus
 *   union-literal props (orientation, side, size, ...) on every exported part;
 * - API records for the explicit opt-in subset: own props only, with name,
 *   type text, default, required and JSDoc description.
 *
 * Base UI pass-through props are never expanded. Every part that inherits a
 * vendor ComponentProps is marked, and API_PROP_DENY lists the structural props
 * this generator deliberately omits. Do not read a generated part as a complete
 * API when `passThrough` is true.
 *
 * Usage:
 *   node scripts/generate-sheet-specs.mjs           write the JSON
 *   node scripts/generate-sheet-specs.mjs --check   fail when the JSON drifts
 */

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.join(root, 'src')
const uiDir = path.join(srcDir, 'components/ui')
const outputPath = path.join(root, 'src/workbench/data/component-specs/component-specs.generated.json')

/**
 * High-traffic components whose own props are generated now. Phase 4 renders
 * these; widening the list is an explicit decision, not a silent side effect.
 */
const API_OPT_IN = [
  'alert',
  'avatar',
  'badge',
  'button',
  'card',
  'checkbox',
  'color-picker',
  'data-list',
  'data-table',
  'date-picker',
  'dialog',
  'drawer',
  'empty',
  'field',
  'input',
  'menu',
  'number-field',
  'popover',
  'radio',
  'select',
  'statistic',
  'switch',
  'tabs',
  'toast',
  'tooltip'
]

/** Props that belong to the host element or the composition slot, not the API. */
const API_PROP_DENY = ['children', 'className', 'key', 'ref', 'render', 'slot', 'style']

/** Props whose union-literal values are visual axes worth generating. */
const AXIS_PROP_ALLOWLIST = [
  'variant',
  'size',
  'orientation',
  'side',
  'align',
  'placement',
  'position',
  'appearance',
  'shape',
  'mode',
  'density',
  'direction',
  'tone',
  'emphasis',
  'layout',
  'selectedVariant',
  'indicatorSide'
]

/* --------------------------------------------------------------- utilities */

const readCache = new Map()
function readFile(absPath) {
  if (!readCache.has(absPath)) {
    try {
      readCache.set(absPath, fs.readFileSync(absPath, 'utf8'))
    } catch {
      readCache.set(absPath, null)
    }
  }
  return readCache.get(absPath)
}

const stripComments = (source) => source.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:])\/\/.*$/gm, '$1 ')

const normalizeWhitespace = (text) => text.replace(/\s+/g, ' ').trim()

function skipComment(text, index) {
  if (text[index] !== '/') return index
  if (text[index + 1] === '*') {
    const end = text.indexOf('*/', index + 2)
    return end === -1 ? text.length : end + 1
  }
  if (text[index + 1] === '/') {
    const end = text.indexOf('\n', index + 2)
    return end === -1 ? text.length : end
  }
  return index
}

function matchBracket(text, start, open, close) {
  let depth = 0
  let quote = null
  for (let i = start; i < text.length; i++) {
    const ch = text[i]
    if (quote) {
      if (ch === '\\') i++
      else if (ch === quote) quote = null
      continue
    }
    if (ch === '/') {
      const next = skipComment(text, i)
      if (next !== i) {
        i = next
        continue
      }
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch
      continue
    }
    if (ch === open) depth++
    else if (ch === close) {
      depth--
      if (depth === 0) return i
    }
  }
  return -1
}

function splitTopLevel(text, sep = ',') {
  const parts = []
  let depth = 0
  let quote = null
  let start = 0
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quote) {
      if (ch === '\\') i++
      else if (ch === quote) quote = null
      continue
    }
    if (ch === '/') {
      const next = skipComment(text, i)
      if (next !== i) {
        i = next
        continue
      }
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch
      continue
    }
    if (ch === '>' && text[i - 1] === '=') continue // `=>` in a function type
    if ('([{<'.includes(ch)) depth++
    else if (')]}>'.includes(ch)) depth--
    else if (ch === sep && depth === 0) {
      parts.push(text.slice(start, i))
      start = i + 1
    }
  }
  parts.push(text.slice(start))
  return parts
}

/** Depth-1 `key: {...}` entries of an object literal. */
function readObjectEntries(objectText) {
  const entries = []
  const len = objectText.length
  let depth = 0
  let quote = null
  let i = 0
  const readValueAfter = (colonIdx) => {
    let valueStart = colonIdx + 1
    while (valueStart < len && /\s/.test(objectText[valueStart])) valueStart++
    if (objectText[valueStart] === '{') {
      const end = matchBracket(objectText, valueStart, '{', '}')
      return end === -1 ? null : { value: objectText.slice(valueStart, end + 1), next: end + 1 }
    }
    return { value: null, next: colonIdx + 1 }
  }
  while (i < len) {
    const ch = objectText[i]
    if (quote) {
      if (ch === '\\') i += 2
      else if (ch === quote) {
        quote = null
        i++
      } else i++
      continue
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      const prev = i > 0 ? objectText[i - 1] : '{'
      const startsToken = depth === 1 && !/[A-Za-z0-9_$.]/.test(prev)
      if (startsToken) {
        let end = i + 1
        while (end < len) {
          if (objectText[end] === '\\') {
            end += 2
            continue
          }
          if (objectText[end] === ch) break
          end++
        }
        if (end < len) {
          let k = end + 1
          while (k < len && /\s/.test(objectText[k])) k++
          if (objectText[k] === ':') {
            const read = readValueAfter(k)
            entries.push({ key: objectText.slice(i + 1, end), value: read.value })
            i = read.value != null ? read.next : k + 1
            continue
          }
        }
      }
      quote = ch
      i++
      continue
    }
    if (ch === '{') {
      depth++
      i++
      continue
    }
    if (ch === '}') {
      depth--
      i++
      continue
    }
    if (depth === 1 && /[A-Za-z_$]/.test(ch)) {
      const prev = i > 0 ? objectText[i - 1] : '{'
      if (!/[A-Za-z0-9_$.]/.test(prev)) {
        let j = i
        while (j < len && /[A-Za-z0-9_$]/.test(objectText[j])) j++
        const key = objectText.slice(i, j)
        let k = j
        while (k < len && /\s/.test(objectText[k])) k++
        if (objectText[k] === ':') {
          const read = readValueAfter(k)
          entries.push({ key, value: read.value })
          i = read.value != null ? read.next : k + 1
          continue
        }
        i = j
        continue
      }
    }
    i++
  }
  return entries
}

function typeLiterals(text) {
  const out = []
  const re = /'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)"/g
  let m
  while ((m = re.exec(text))) out.push(m[1] ?? m[2])
  return out
}

/* ------------------------------------------------------------ module graph */

function resolveModule(fromFile, specifier) {
  let base = null
  if (specifier.startsWith('@/')) base = path.join(srcDir, specifier.slice(2))
  else if (specifier.startsWith('.')) base = path.resolve(path.dirname(fromFile), specifier)
  else return null
  for (const suffix of ['', '.ts', '.tsx', '/index.ts', '/index.tsx']) {
    const candidate = base + suffix
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate
  }
  return null
}

function parseImports(source, fromFile) {
  const imports = new Map()
  const re = /import\s+(?:type\s+)?\{([^}]+)\}\s+from\s*'([^']+)'/gs
  let m
  while ((m = re.exec(source))) {
    const modulePath = resolveModule(fromFile, m[2])
    if (!modulePath) continue
    for (const raw of m[1].split(',')) {
      const entry = raw.trim().replace(/^type\s+/, '')
      if (!entry) continue
      const [imported, local] = entry.split(/\s+as\s+/).map((s) => s.trim())
      if (imported) imports.set(local || imported, { imported, modulePath })
    }
  }
  return imports
}

function parseTypeAliases(source) {
  const aliases = new Map()
  // A generic alias may declare parameters and defaults before `=`.
  const re = /(?:export\s+)?type\s+([A-Za-z_$][\w$]*)\s*(?:<[^<>]*>)?\s*=\s*/g
  let m
  while ((m = re.exec(source))) {
    const start = m.index + m[0].length
    let depth = 0
    let quote = null
    let i = start
    for (; i < source.length; i++) {
      const ch = source[i]
      if (quote) {
        if (ch === '\\') i++
        else if (ch === quote) quote = null
        continue
      }
      if (ch === "'" || ch === '"' || ch === '`') {
        quote = ch
        continue
      }
      if (ch === '>' && source[i - 1] === '=') continue
      if ('([{<'.includes(ch)) depth++
      else if (')]}>'.includes(ch)) depth--
      else if (ch === ';' && depth === 0) break
      else if (ch === '\n' && depth === 0) {
        const soFar = source.slice(start, i).trimEnd()
        const rest = source.slice(i + 1)
        const continues = soFar === '' || /[&|,:<({=]$/.test(soFar) || /^\s*[&|]/.test(rest)
        if (!continues) break
      }
    }
    aliases.set(m[1], source.slice(start, i).trim())
    re.lastIndex = i
  }
  return aliases
}

/* ------------------------------------------------------------ cva configs */

/** Keys of a plain object literal, including `...spread` entries. */
function resolveObjectKeys(name, fromFile, imports, depth = 0) {
  if (depth > 4) return []
  const readKeys = (source, modulePath) => {
    const re = new RegExp(`(?:export\\s+)?(?:const|let|var)\\s+${name}\\s*(?::[^=]+)?=\\s*\\{`)
    const match = re.exec(source)
    if (!match) return null
    const brace = source.indexOf('{', match.index + match[0].length - 1)
    if (brace === -1) return null
    const end = matchBracket(source, brace, '{', '}')
    if (end === -1) return null
    const body = source.slice(brace, end + 1)
    const keys = readObjectEntries(stripComments(body)).map((entry) => entry.key)
    for (const spread of body.matchAll(/\.\.\.\s*([A-Za-z_$][\w$]*)/g)) {
      keys.push(
        ...resolveObjectKeys(spread[1], modulePath, parseImports(readFile(modulePath) ?? '', modulePath), depth + 1)
      )
    }
    return keys
  }
  const localSource = readFile(fromFile)
  const local = localSource ? readKeys(localSource, fromFile) : null
  if (local != null) return local
  const imported = imports.get(name)
  if (!imported) return []
  const moduleSource = readFile(imported.modulePath)
  if (!moduleSource) return []
  return readKeys(moduleSource, imported.modulePath) ?? []
}

/** Parses variants and defaultVariants out of a cva config literal. */
function parseCvaConfig(configText, context = null) {
  const axes = new Map()
  const defaults = new Map()
  const variantsIdx = configText.search(/\bvariants\s*:/)
  if (variantsIdx !== -1) {
    const colon = configText.indexOf(':', variantsIdx)
    const braceStart = configText.indexOf('{', colon)
    const braceEnd = braceStart === -1 ? -1 : matchBracket(configText, braceStart, '{', '}')
    if (braceEnd !== -1) {
      for (const entry of readObjectEntries(configText.slice(braceStart, braceEnd + 1))) {
        if (!entry.value) continue
        const values = readObjectEntries(entry.value).map((v) => v.key)
        if (context) {
          for (const spread of entry.value.matchAll(/\.\.\.\s*([A-Za-z_$][\w$]*)/g)) {
            values.push(...resolveObjectKeys(spread[1], context.fromFile, context.imports))
          }
        }
        if (values.length === 0) continue
        const existing = axes.get(entry.key) ?? new Set()
        for (const value of values) existing.add(value)
        axes.set(entry.key, existing)
      }
    }
  }
  const defaultIdx = configText.search(/\bdefaultVariants\s*:/)
  if (defaultIdx !== -1) {
    const colon = configText.indexOf(':', defaultIdx)
    const braceStart = configText.indexOf('{', colon)
    const braceEnd = braceStart === -1 ? -1 : matchBracket(configText, braceStart, '{', '}')
    if (braceEnd !== -1) {
      const body = configText.slice(braceStart, braceEnd + 1)
      for (const m of body.matchAll(/([A-Za-z_$][\w$]*)\s*:\s*(?:'([^']*)'|(true|false)|(-?\d+(?:\.\d+)?))/g)) {
        defaults.set(m[1], m[2] ?? m[3] ?? m[4])
      }
    }
  }
  return { axes, defaults }
}

/** Resolves a named cva config to `{ text, file, imports }` for spread resolution. */
function resolveConfigText(name, fromFile, imports) {
  const localSource = readFile(fromFile)
  if (localSource) {
    const localRe = new RegExp(`(?:export\\s+)?(?:const|let|var)\\s+${name}\\s*=\\s*`)
    const localMatch = localRe.exec(localSource)
    if (localMatch) {
      const brace = localSource.indexOf('{', localMatch.index + localMatch[0].length - 1)
      if (brace !== -1) {
        const end = matchBracket(localSource, brace, '{', '}')
        if (end !== -1) {
          return { text: stripComments(localSource.slice(brace, end + 1)), file: fromFile, imports }
        }
      }
    }
  }
  const imported = imports.get(name)
  if (!imported) return null
  const moduleSource = readFile(imported.modulePath)
  if (!moduleSource) return null
  const re = new RegExp(`(?:export\\s+)?(?:const|let|var)\\s+${imported.imported}\\s*=\\s*`)
  const match = re.exec(moduleSource)
  if (!match) return null
  const brace = moduleSource.indexOf('{', match.index + match[0].length - 1)
  if (brace === -1) return null
  const end = matchBracket(moduleSource, brace, '{', '}')
  if (end === -1) return null
  return {
    text: stripComments(moduleSource.slice(brace, end + 1)),
    file: imported.modulePath,
    imports: parseImports(moduleSource, imported.modulePath)
  }
}

function resolveVariantAxes(localName, fromFile, imports, depth = 0) {
  if (depth > 4) return { axes: new Map(), defaults: new Map() }
  const localSource = readFile(fromFile)
  if (localSource) {
    const re = new RegExp(`(?:export\\s+)?(?:const|let|var)\\s+${localName}\\s*=\\s*cva\\s*\\(`)
    const match = re.exec(localSource)
    if (match) {
      const open = localSource.indexOf('(', match.index + match[0].length - 1)
      const close = matchBracket(localSource, open, '(', ')')
      if (close !== -1) {
        const args = splitTopLevel(stripComments(localSource.slice(open + 1, close)))
        const configArg = (args[1] ?? '').trim()
        if (configArg.startsWith('{')) return parseCvaConfig(configArg, { fromFile, imports })
        const nameMatch = configArg.match(/^[A-Za-z_$][\w$]*/)
        if (nameMatch) {
          const resolved = resolveConfigText(nameMatch[0], fromFile, imports)
          if (resolved != null) {
            return parseCvaConfig(resolved.text, { fromFile: resolved.file, imports: resolved.imports })
          }
        }
      }
    }
  }
  const imported = imports.get(localName)
  if (!imported) return { axes: new Map(), defaults: new Map() }
  const moduleSource = readFile(imported.modulePath)
  if (!moduleSource) return { axes: new Map(), defaults: new Map() }
  return resolveVariantAxes(
    imported.imported,
    imported.modulePath,
    parseImports(moduleSource, imported.modulePath),
    depth + 1
  )
}

/** Every cva() call in a file, merged, with defaultVariants. */
function collectCvaAxes(source, fromFile, imports) {
  const axes = new Map()
  const defaults = new Map()
  const merge = ({ axes: otherAxes, defaults: otherDefaults }) => {
    for (const [axis, values] of otherAxes) {
      const existing = axes.get(axis) ?? new Set()
      for (const value of values) existing.add(value)
      axes.set(axis, existing)
    }
    for (const [axis, value] of otherDefaults) if (!defaults.has(axis)) defaults.set(axis, value)
  }
  const re = /\bcva\s*\(/g
  let m
  while ((m = re.exec(source))) {
    const open = source.indexOf('(', m.index)
    const close = matchBracket(source, open, '(', ')')
    if (close === -1) continue
    const args = splitTopLevel(source.slice(open + 1, close))
    const configArg = (args[1] ?? '').trim()
    if (configArg.startsWith('{')) {
      merge(parseCvaConfig(configArg, { fromFile, imports }))
    } else {
      const nameMatch = configArg.match(/^[A-Za-z_$][\w$]*/)
      if (!nameMatch) continue
      const resolved = resolveConfigText(nameMatch[0], fromFile, imports)
      if (resolved != null) {
        merge(parseCvaConfig(resolved.text, { fromFile: resolved.file, imports: resolved.imports }))
      }
    }
  }
  return { axes, defaults }
}

/* ------------------------------------------------------------ props parser */

/** JSDoc block -> one line of prose. */
function cleanDoc(text) {
  return text
    .split('\n')
    .map((line) => line.replace(/^\s*\*\s?/, '').trim())
    .filter(Boolean)
    .join(' ')
}

/** Part name -> JSDoc summary; used as the part description in the API record. */
function readPartDocs(source) {
  const docs = new Map()
  const re = /\/\*\*((?:(?!\*\/)[\s\S])*?)\*\/\s*(?:export\s+)?function\s+([A-Za-z_$][\w$]*)/g
  let m
  while ((m = re.exec(source))) {
    const text = cleanDoc(m[1])
    if (text) docs.set(m[2], text)
  }
  return docs
}

/** Start of a depth-1 member; quoted keys such as `'aria-label'` are valid props. */
const PROP_MEMBER_START_RE = /^\s*(?:'[^']+'|"[^"]+"|[A-Za-z_$][\w$]*)\??\s*:/

/** Props object text -> Map<prop, { type, optional }> (depth-1 members). */
function readPropsObject(objectText) {
  const props = new Map()
  const memberRe = /(?:^|[{,;]|\n)\s*(?:'([^']+)'|"([^"]+)"|([A-Za-z_$][\w$]*))(\?)?\s*:/g
  let match
  let lastEnd = 0
  while ((match = memberRe.exec(objectText))) {
    const name = match[1] ?? match[2] ?? match[3]
    const typeStart = match.index + match[0].length
    const leading = objectText.slice(lastEnd, match.index)
    const docMatch = leading.match(/\/\*\*((?:(?!\*\/)[\s\S])*?)\*\/\s*$/)
    let depth = 0
    let quote = null
    let i = typeStart
    for (; i < objectText.length; i++) {
      const ch = objectText[i]
      if (quote) {
        if (ch === '\\') i++
        else if (ch === quote) quote = null
        continue
      }
      if (ch === "'" || ch === '"' || ch === '`') {
        quote = ch
        continue
      }
      if (ch === '}' && depth === 0) break
      if (ch === '>' && objectText[i - 1] === '=') continue
      // A JSDoc block at depth 0 belongs to the next member, not to this type.
      if (depth === 0 && ch === '/' && objectText[i + 1] === '*') {
        const commentEnd = objectText.indexOf('*/', i + 2)
        if (commentEnd !== -1) {
          if (PROP_MEMBER_START_RE.test(objectText.slice(commentEnd + 2))) break
          i = commentEnd + 1
          continue
        }
      }
      if ('([{<'.includes(ch)) depth++
      else if (')]}>'.includes(ch)) depth--
      else if ((ch === ',' || ch === ';') && depth === 0) break
      else if (ch === '\n' && depth === 0) {
        const rest = objectText.slice(i + 1)
        if (PROP_MEMBER_START_RE.test(rest)) break
      }
    }
    const typeText = normalizeWhitespace(objectText.slice(typeStart, i))
    if (typeText) {
      props.set(name, {
        typeText,
        optional: match[4] === '?',
        description: docMatch ? cleanDoc(docMatch[1]) : undefined
      })
    }
    // Continue after the type, so `(a: string, b: number) => void` member
    // annotations are not mistaken for additional props.
    memberRe.lastIndex = i
    lastEnd = i
  }
  return props
}

/**
 * Expands a props type into own prop members and cva axes. Vendor
 * ComponentProps parts are recorded as pass-through, never expanded.
 */
function expandPropsType(typeText, fromFile) {
  const props = new Map()
  const variantAxes = new Map()
  const passThrough = []
  const seen = new Set()

  const resolveAlias = (name, file, depth) => {
    if (depth > 5) return
    const source = readFile(file)
    if (!source) return
    const local = parseTypeAliases(source).get(name)
    if (local != null) {
      expand(local, file, depth + 1)
      return
    }
    const imported = parseImports(source, file).get(name)
    if (!imported) return
    const moduleSource = readFile(imported.modulePath)
    if (!moduleSource) return
    const target = parseTypeAliases(moduleSource).get(imported.imported)
    if (target != null) expand(target, imported.modulePath, depth + 1)
  }

  const expand = (text, file, depth) => {
    const cleaned = stripComments(text)
    const key = `${file}|${cleaned}`
    if (depth > 5 || seen.has(key)) return
    seen.add(key)
    // Split the raw text so JSDoc stays attached to the object members it
    // documents; classification uses the comment-free copy.
    const pieces = splitTopLevel(text, '&').flatMap((p) => splitTopLevel(p, ','))
    for (const rawPart of pieces) {
      const part = rawPart.trim()
      const cleanPart = stripComments(part).trim()
      if (!cleanPart) continue
      if (/^(React\.)?ComponentProps(?:WithoutRef)?\s*</.test(cleanPart)) {
        passThrough.push(cleanPart)
        continue
      }
      if (cleanPart.startsWith('{')) {
        const brace = part.indexOf('{')
        const end = brace === -1 ? -1 : matchBracket(part, brace, '{', '}')
        if (end === -1) continue
        for (const [name, member] of readPropsObject(part.slice(brace, end + 1))) {
          props.set(name, member)
        }
        continue
      }
      const omitMatch = cleanPart.match(/^Omit\s*<\s*([\s\S]+?)\s*,([\s\S]+)>$/)
      if (omitMatch) {
        const excluded = new Set(typeLiterals(omitMatch[2]))
        const before = new Map(props)
        expand(omitMatch[1], file, depth + 1)
        for (const name of excluded) props.delete(name)
        for (const [name, member] of before) if (!props.has(name)) props.set(name, member)
        continue
      }
      const pickMatch = cleanPart.match(/^Pick\s*<\s*([\s\S]+?)\s*,\s*([\s\S]+)>$/)
      if (pickMatch) {
        const keep = new Set(typeLiterals(pickMatch[2]))
        const beforeProps = new Set(props.keys())
        const beforeAxes = new Set(variantAxes.keys())
        expand(pickMatch[1], file, depth + 1)
        for (const name of [...props.keys()]) {
          if (!beforeProps.has(name) && !keep.has(name)) props.delete(name)
        }
        for (const name of [...variantAxes.keys()]) {
          if (!beforeAxes.has(name) && !keep.has(name)) variantAxes.delete(name)
        }
        continue
      }
      const variantMatch = cleanPart.match(
        /VariantProps\s*<\s*typeof\s+([A-Za-z_$][\w$]*)\s*>\s*(?:\[\s*'([^']+)'\s*\])?/
      )
      if (variantMatch) {
        const resolved = resolveVariantAxes(variantMatch[1], file, parseImports(readFile(file) ?? '', file))
        for (const [axis, values] of resolved.axes) {
          if (variantMatch[2] && axis !== variantMatch[2]) continue
          const entry = variantAxes.get(axis) ?? { values: new Set(), default: resolved.defaults.get(axis) }
          for (const value of values) entry.values.add(value)
          variantAxes.set(axis, entry)
        }
        continue
      }
      if (/^(Partial|Record|Array|NonNullable|React\.)</.test(cleanPart)) continue
      const aliasRef = cleanPart.match(/^([A-Za-z_$][\w$]*)(?:\s*<[\s\S]*>)?$/)
      if (aliasRef) resolveAlias(aliasRef[1], file, depth + 1)
    }
  }

  expand(typeText, fromFile, 0)
  return { props, variantAxes, passThrough }
}

function collectParamDefaults(paramsText) {
  const defaults = new Map()
  if (!paramsText) return defaults
  const re = /\b([A-Za-z_$][\w$]*)\s*=\s*('([^']*)'|"([^"]*)"|true|false|-?\d+(?:\.\d+)?)/g
  let m
  while ((m = re.exec(paramsText))) defaults.set(m[1], m[3] ?? m[4] ?? m[2])
  return defaults
}

/**
 * Destructured parameter bindings: local name -> { property, default }.
 * Aliases such as `as: Heading = 'h2'` keep their public property name.
 */
function readDestructuredBindings(paramsText) {
  const bindings = new Map()
  if (!paramsText) return bindings
  const boundary = paramsText.search(/\}\s*:/)
  const patternText = boundary === -1 ? paramsText : paramsText.slice(0, boundary + 1)
  const inner = patternText.trim().replace(/^\{/, '').replace(/\}$/, '')
  for (const entry of splitTopLevel(inner)) {
    const raw = entry.trim()
    if (!raw || raw.startsWith('...')) continue
    const match = raw.match(
      /^(?:'([^']+)'|"([^"]+)"|([A-Za-z_$][\w$]*))\s*(?::\s*([A-Za-z_$][\w$]*))?\s*(?:=\s*(?:'([^']*)'|"([^"]*)"|(true|false)|(-?\d+(?:\.\d+)?)))?$/
    )
    if (!match) continue
    const property = match[1] ?? match[2] ?? match[3]
    const local = match[4] ?? property
    bindings.set(local, {
      property,
      default: match[5] ?? match[6] ?? match[7] ?? match[8]
    })
  }
  return bindings
}

/** Immediate left operand of a `??` token; calls and member expressions are rejected. */
function readLeftOperand(text, index) {
  let i = index - 1
  while (i >= 0 && /\s/.test(text[i])) i--
  if (i < 0) return null
  const end = i + 1
  if (text[i] === ')') {
    let depth = 0
    for (let j = i; j >= 0; j--) {
      if (text[j] === ')') depth++
      else if (text[j] === '(') {
        depth--
        if (depth === 0) {
          const before = text[j - 1]
          if (before && /[A-Za-z0-9_$?.]/.test(before)) return null
          return text.slice(j, end)
        }
      }
    }
    return null
  }
  if (/[A-Za-z0-9_$]/.test(text[i])) {
    let j = i
    while (j >= 0 && /[A-Za-z0-9_$]/.test(text[j])) j--
    const prev = text[j]
    if (prev === '.' || (prev === '?' && text[j - 1] === '?')) return null
    return text.slice(j + 1, end)
  }
  return null
}

/** Source-resolved `prop ?? literal` fallbacks in the function body. */
function collectBodyFallbacks(bodyText, bindings) {
  const fallbacks = new Map()
  if (!bodyText) return fallbacks
  const re = /\?\?\s*(?:'([^']*)'|"([^"]*)"|(true|false)|(-?\d+(?:\.\d+)?))/g
  let match
  while ((match = re.exec(bodyText))) {
    const value = match[1] ?? match[2] ?? match[3] ?? match[4]
    let operand = readLeftOperand(bodyText, match.index)
    if (!operand) continue
    operand = operand.trim()
    while (operand.startsWith('(') && operand.endsWith(')')) operand = operand.slice(1, -1).trim()
    operand = operand.replace(/\s+as\s+[\s\S]+$/, '').trim()
    const binding = bindings.get(operand)
    if (!binding) continue
    const values = fallbacks.get(binding.property) ?? []
    if (!values.includes(value)) values.push(value)
    fallbacks.set(binding.property, values)
  }
  return fallbacks
}

function inferLiteralType(value) {
  if (value === 'true' || value === 'false') return 'boolean'
  if (/^-?\d+(?:\.\d+)?$/.test(value)) return 'number'
  return 'string'
}

function describeConditionalDefault(name, values, partDoc) {
  const list = values.map((value) => `\`${value}\``).join(', ')
  const doc = partDoc ? ` Part source: ${partDoc}` : ''
  return `Source resolves \`${name}\` conditionally to ${list} depending on the render branch; no single fixed default.${doc}`
}

function functionBodyText(source, paramsEnd) {
  const brace = source.indexOf('{', paramsEnd)
  if (brace === -1) return ''
  const end = matchBracket(source, brace, '{', '}')
  return end === -1 ? '' : source.slice(brace, end + 1)
}

function findComponents(source) {
  const exported = new Set()
  for (const m of source.matchAll(/export\s+function\s+([A-Za-z_$][\w$]*)/g)) exported.add(m[1])
  for (const m of source.matchAll(/export\s*\{([\s\S]*?)\}/g)) {
    for (const entry of m[1].split(',')) {
      const name = entry
        .trim()
        .replace(/^type\s+/, '')
        .split(/\s+as\s+/)
        .pop()
        .trim()
      if (/^[A-Za-z_$][\w$]*$/.test(name)) exported.add(name)
    }
  }
  const components = []
  const re = /(?:export\s+)?function\s+([A-Za-z_$][\w$]*)\s*(?:<[^<>]*>)?\s*\(/g
  let m
  while ((m = re.exec(source))) {
    if (!exported.has(m[1])) continue
    const open = source.indexOf('(', m.index + m[0].length - 1)
    const close = matchBracket(source, open, '(', ')')
    if (close === -1) continue
    components.push({
      name: m[1],
      paramsText: source.slice(open + 1, close),
      bodyText: functionBodyText(source, close)
    })
  }
  return components
}

function mainParamsType(paramsText) {
  if (!paramsText) return null
  const destructure = paramsText.match(/\}\s*:\s*([\s\S]+)$/)
  if (destructure) return destructure[1].trim()
  const single = paramsText.match(/^\s*[A-Za-z_$][\w$]*\??\s*:\s*([\s\S]+)$/)
  if (single) return single[1].trim()
  return null
}

const STRING_LITERAL_UNION_RE = /^(?:'[^']*'|"[^"]*"|null|undefined)(?:\s*\|\s*(?:'[^']*'|"[^"]*"|null|undefined))*$/
const VARIANT_PROPS_RE =
  /^(?:NonNullable\s*<\s*)?VariantProps\s*<\s*typeof\s+([A-Za-z_$][\w$]*)\s*>\s*(?:\[\s*'([^']+)'\s*\])?\s*(?:>\s*)?$/

function valuesFromTypeText(typeText, fromFile, depth = 0) {
  if (depth > 5) return null
  const text = normalizeWhitespace(typeText)
  if (!text) return null
  if (text === 'boolean') return ['true', 'false']
  const variantMatch = text.match(VARIANT_PROPS_RE)
  if (variantMatch) {
    const resolved = resolveVariantAxes(variantMatch[1], fromFile, parseImports(readFile(fromFile) ?? '', fromFile))
    if (variantMatch[2]) return [...(resolved.axes.get(variantMatch[2]) ?? [])]
    const merged = new Set()
    for (const values of resolved.axes.values()) for (const value of values) merged.add(value)
    return [...merged]
  }
  if (STRING_LITERAL_UNION_RE.test(text)) return typeLiterals(text)
  if (text.includes('[')) return null
  const ref = text.match(/^[A-Za-z_$][\w$]*$/)
  if (ref) return resolveTypeLiterals(ref[0], fromFile, depth + 1)
  return null
}

function resolveTypeLiterals(name, fromFile, depth = 0) {
  if (depth > 5) return null
  const source = readFile(fromFile)
  if (!source) return null
  const local = parseTypeAliases(source).get(name)
  if (local != null) return valuesFromTypeText(local, fromFile, depth + 1)
  const imported = parseImports(source, fromFile).get(name)
  if (!imported) return null
  const moduleSource = readFile(imported.modulePath)
  if (!moduleSource) return null
  const target = parseTypeAliases(moduleSource).get(imported.imported)
  if (target == null) return null
  return valuesFromTypeText(target, imported.modulePath, depth + 1)
}

/* ------------------------------------------------------ component records */

function collectComponent(id) {
  const filePath = path.join(uiDir, `${id}.tsx`)
  const source = readFile(filePath)
  if (source == null) throw new Error(`cannot read ${id}.tsx`)
  const code = stripComments(source)
  const imports = parseImports(code, filePath)
  const cva = collectCvaAxes(code, filePath, imports)
  const partDocs = readPartDocs(source)
  const parts = []

  let components = findComponents(code)
  if (components.length === 0) {
    const target = id.replace(/[^a-z0-9]/g, '').toLowerCase()
    const re = /(?:export\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/g
    let m
    while ((m = re.exec(code))) {
      if (m[1].toLowerCase() !== target) continue
      const open = code.indexOf('(', m.index + m[0].length - 1)
      const close = matchBracket(code, open, '(', ')')
      if (close !== -1) {
        components = [
          {
            name: m[1],
            paramsText: code.slice(open + 1, close),
            bodyText: functionBodyText(code, close)
          }
        ]
      }
    }
  }

  for (const component of components) {
    const paramsType = mainParamsType(component.paramsText)
    const expanded = paramsType
      ? expandPropsType(paramsType, filePath)
      : { props: new Map(), variantAxes: new Map(), passThrough: [] }
    const defaults = collectParamDefaults(component.paramsText)
    const bindings = readDestructuredBindings(component.paramsText)
    const bodyFallbacks = collectBodyFallbacks(component.bodyText, bindings)
    const conditionalDefaults = new Map()
    const axisCandidates = new Map()

    // Inline parameter defaults win; then a single source `prop ?? literal`
    // fallback; conflicting fallbacks mean the effective default is branch
    // dependent and must not be flattened to one value.
    const resolveAxisDefault = (name) => {
      if (defaults.has(name)) return defaults.get(name)
      const fallbackValues = bodyFallbacks.get(name)
      if (!fallbackValues) return undefined
      if (fallbackValues.length === 1) return fallbackValues[0]
      conditionalDefaults.set(name, fallbackValues)
      return null
    }

    const addAxis = (name, values, origin, defaultHint) => {
      if (!name || values.length === 0) return
      const entry = axisCandidates.get(name) ?? {
        values: new Set(),
        default: defaultHint ?? null,
        origin
      }
      for (const value of values) entry.values.add(value)
      axisCandidates.set(name, entry)
    }

    for (const [name, entry] of expanded.variantAxes) {
      const sourceDefault = resolveAxisDefault(name)
      const axisDefault =
        sourceDefault !== undefined ? sourceDefault : (entry.default ?? cva.defaults.get(name) ?? null)
      addAxis(name, [...entry.values], 'cva', axisDefault)
    }

    for (const [name, member] of expanded.props) {
      if (!AXIS_PROP_ALLOWLIST.includes(name)) continue
      const values = valuesFromTypeText(member.typeText, filePath)
      if (!values || values.length === 0) continue
      const sourceDefault = resolveAxisDefault(name)
      const axisDefault =
        sourceDefault !== undefined ? sourceDefault : (defaults.get(name) ?? cva.defaults.get(name) ?? null)
      addAxis(name, values, 'props', axisDefault)
    }

    const apiProps = []
    if (API_OPT_IN.includes(id)) {
      for (const [name, member] of expanded.props) {
        if (API_PROP_DENY.includes(name)) continue
        const defaultValue = defaults.get(name)
        apiProps.push({
          name,
          type: member.typeText,
          default: defaultValue ?? null,
          required: !member.optional && defaultValue == null,
          description: member.description ?? null
        })
      }

      // A pass-through wrapper may redeclare vendor props with literal
      // defaults. Those destructured defaults are own source facts; the rest
      // of the vendor ComponentProps surface stays unexpanded.
      const isInlinePassThrough =
        paramsType != null &&
        /^React\.ComponentProps\s*</.test(paramsType) &&
        !paramsType.includes('&') &&
        expanded.passThrough.length > 0
      if (isInlinePassThrough) {
        for (const binding of bindings.values()) {
          if (binding.default == null) continue
          const name = binding.property
          if (API_PROP_DENY.includes(name)) continue
          if (expanded.props.has(name) || expanded.variantAxes.has(name)) continue
          if (apiProps.some((prop) => prop.name === name)) continue
          apiProps.push({
            name,
            type: inferLiteralType(binding.default),
            default: binding.default,
            required: false,
            description: 'Own prop destructured with a source default on a Base UI pass-through wrapper.'
          })
        }
      }

      for (const [name, entry] of expanded.variantAxes) {
        if (API_PROP_DENY.includes(name)) continue
        // Prefer the explicit prop declaration (for example TabsList's
        // `size?: TabsSize`) over the derived cva axis record.
        if (expanded.props.has(name)) continue
        const sourceDefault = resolveAxisDefault(name)
        const values = [...entry.values]
        const isBooleanAxis = values.length === 2 && values.includes('true') && values.includes('false')
        const conditional = conditionalDefaults.get(name)
        apiProps.push({
          name,
          type: isBooleanAxis ? 'boolean' : values.map((value) => `'${value}'`).join(' | '),
          default: sourceDefault !== undefined ? sourceDefault : (entry.default ?? cva.defaults.get(name) ?? null),
          required: false,
          description: conditional
            ? describeConditionalDefault(name, conditional, partDocs.get(component.name))
            : `cva() variant axis resolved from component source.`
        })
      }
    }

    parts.push({
      name: component.name,
      description: partDocs.get(component.name) ?? null,
      passThrough: expanded.passThrough.length > 0,
      inherited: expanded.passThrough.length > 0 ? 'ComponentProps (Base UI pass-through, not expanded)' : null,
      axisCandidates: [...axisCandidates].map(([name, entry]) => ({
        name,
        values: [...entry.values],
        default: entry.default ?? null,
        origin: entry.origin
      })),
      props: apiProps
    })
  }

  return {
    file: path.relative(root, filePath),
    parts: parts.filter((part) => part.axisCandidates.length > 0 || part.props.length > 0 || part.passThrough)
  }
}

/* ---------------------------------------------------------------- compare */

function summarizeDifference(expected, actual, pathLabel = '') {
  const differences = []
  const walk = (a, b, at) => {
    if (differences.length >= 20) return
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) {
        differences.push(`${at}: array length ${b.length} -> ${a.length}`)
        return
      }
      for (let i = 0; i < a.length; i++) walk(a[i], b[i], `${at}[${i}]`)
      return
    }
    if (a && b && typeof a === 'object' && typeof b === 'object') {
      const keys = new Set([...Object.keys(a), ...Object.keys(b)])
      for (const key of keys) walk(a[key], b[key], at ? `${at}.${key}` : key)
      return
    }
    if (JSON.stringify(a) !== JSON.stringify(b)) {
      differences.push(`${at}: ${JSON.stringify(b)} -> ${JSON.stringify(a)}`)
    }
  }
  walk(expected, actual, pathLabel)
  return differences
}

/* ------------------------------------------------------------------- main */

const componentFiles = fs
  .readdirSync(uiDir)
  .filter((file) => file.endsWith('.tsx') && !file.includes('.test.'))
  .map((file) => file.replace('.tsx', ''))
  .sort()

const missingOptIn = API_OPT_IN.filter((id) => !componentFiles.includes(id))
if (missingOptIn.length > 0) {
  console.error(`FAIL  API_OPT_IN names missing component source: ${missingOptIn.join(', ')}`)
  process.exit(1)
}

const components = {}
for (const id of componentFiles) components[id] = collectComponent(id)

const document = {
  $schemaVersion: 1,
  generator: 'scripts/generate-sheet-specs.mjs',
  source: 'src/components/ui',
  axesFrom: 'every exported part: cva() variants + defaultVariants, union-literal display props',
  api: {
    optIn: API_OPT_IN,
    ownPropsOnly: true,
    baseUiPassThrough: false,
    denyList: API_PROP_DENY,
    note: 'Base UI ComponentProps are marked per part and are not expanded; do not read a part with passThrough: true as a complete API.'
  },
  components
}

// Format with the repo's Prettier config so `prettier --check` and this
// generator agree, and so the committed JSON has a stable, reviewable shape.
const prettier = await import('prettier')
const output = await prettier.format(JSON.stringify(document, null, 2), {
  ...(await prettier.resolveConfig(outputPath)),
  parser: 'json'
})
const checkMode = process.argv.includes('--check')

if (checkMode) {
  let current = null
  try {
    current = fs.readFileSync(outputPath, 'utf8')
  } catch {
    console.error(`FAIL  ${path.relative(root, outputPath)} is missing. Run npm run generate:sheet-specs.`)
    process.exit(1)
  }
  if (current !== output) {
    let differences = []
    try {
      differences = summarizeDifference(JSON.parse(output), JSON.parse(current))
    } catch {
      differences = ['generated file is not valid JSON']
    }
    console.error(`FAIL  ${path.relative(root, outputPath)} is out of date (${differences.length} difference(s)):`)
    for (const difference of differences) console.error(`  - ${difference}`)
    console.error('  Run npm run generate:sheet-specs and commit the regenerated file.')
    process.exit(1)
  }
  console.log(`PASS  generated sheet spec data matches ${componentFiles.length} component sources`)
} else {
  fs.writeFileSync(outputPath, output)
  console.log(
    `WROTE ${path.relative(root, outputPath)} (${componentFiles.length} components, ${API_OPT_IN.length} API opt-in)`
  )
}
