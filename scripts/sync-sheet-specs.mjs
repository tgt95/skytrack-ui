#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Sheet spec sync guard. Fails when component source and
 * src/workbench/data/component-specs/component-specs.overrides.ts drift apart. Axes with `from`
 * take their values from component-specs.generated.json (see
 * scripts/generate-sheet-specs.mjs):
 *
 * 1. Coverage: every src/components/ui/*.tsx has a spec id.
 * 2. Axis drift: cva() variant axes and union-literal display props collected
 *    from source are compared with the declared `axes` (names, values, defaults).
 * 3. Preview coverage: a spec with `axes` has a renderConfiguredSpecimen case;
 *    a spec with `states` has a state renderer or declares `statePreview: false`
 *    with a `statePreviewNote` reason.
 * 4. Guide coverage lives in scripts/lint-ui-practices.mjs (unchanged).
 *
 * Exceptions are explicit spec fields: `axesFrom`/`axesNote` (whole spec) and a
 * per-axis `note` (one axis source cannot derive: part-level prop, vendor
 * pass-through, or visual-only token). Axes whose `values` are expressions
 * (e.g. BUTTON_VARIANTS) derive from the live config at module load, so their
 * value sets cannot drift.
 */

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.join(root, 'src')
const uiDir = path.join(srcDir, 'components/ui')
const specsPath = path.join(root, 'src/workbench/data/component-specs/component-specs.overrides.ts')
const generatedPath = path.join(root, 'src/workbench/data/component-specs/component-specs.generated.json')
const registryDir = path.join(root, 'src/workbench/pages/sheet/specimens/registry')

const generated = JSON.parse(fs.readFileSync(generatedPath, 'utf8'))

/** Props whose union-literal values are visual axes worth guarding. */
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

const failures = []
const fail = (message) => failures.push(message)

/* --------------------------------------------------------------- utilities */

const stripComments = (source) => source.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:])\/\/.*$/gm, '$1 ')

/** Lowercase words of an identifier or axis name, camelCase split apart. */
const words = (name) =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)

/** Index of the bracket matching the one at `start`, or -1. */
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

/** Splits a call argument list (or generic argument list) on top-level commas. */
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

/**
 * Reads the depth-1 `key: ...` entries of an object literal text.
 * Returns [{ key, value }] where value is the `{ ... }` slice when the value
 * is an object literal, else null.
 */
function readObjectEntries(objectText) {
  const entries = []
  let depth = 0
  let quote = null
  let i = 0
  const len = objectText.length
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
    // A quoted string at depth 1 followed by `:` is an object key. Quoted keys
    // are common for hyphenated cva values (`'icon-xs'`).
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

/** All string literals inside a text. */
function typeLiterals(text) {
  const out = []
  const re = /'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)"/g
  let m
  while ((m = re.exec(text))) out.push(m[1] ?? m[2])
  return out
}

/* ------------------------------------------------------------ module graph */

const fileCache = new Map()
function readFile(absPath) {
  if (!fileCache.has(absPath)) {
    try {
      fileCache.set(absPath, fs.readFileSync(absPath, 'utf8'))
    } catch {
      fileCache.set(absPath, null)
    }
  }
  return fileCache.get(absPath)
}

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

/** local name -> { imported, module path }, for one file. */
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

/** name -> type text, for `type X = ...` declarations (exported or not). */
function parseTypeAliases(source) {
  const aliases = new Map()
  const re = /(?:export\s+)?type\s+([A-Za-z_$][\w$]*)(?:\s*<[^>]*>)?\s*=\s*/g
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
      if (ch === '>' && source[i - 1] === '=') continue // `=>` in a function type
      if ('([{<'.includes(ch)) depth++
      else if (')]}>'.includes(ch)) depth--
      else if (ch === ';' && depth === 0) break
      else if (ch === '\n' && depth === 0) {
        // Long type aliases wrap after an operator (`... &`, `... |`) or start
        // the next line with one; those newlines do not end the declaration.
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

/* ------------------------------------------------------------ axis sources */

/** Parses `variants: { axis: { value: ... } }` out of a cva config text. */
function parseCvaConfig(configText) {
  const axes = new Map()
  const variantsIdx = configText.search(/\bvariants\s*:/)
  if (variantsIdx === -1) return axes
  const colon = configText.indexOf(':', variantsIdx)
  const braceStart = configText.indexOf('{', colon)
  if (braceStart === -1) return axes
  const braceEnd = matchBracket(configText, braceStart, '{', '}')
  if (braceEnd === -1) return axes
  for (const entry of readObjectEntries(configText.slice(braceStart, braceEnd + 1))) {
    if (!entry.value) continue
    const values = readObjectEntries(entry.value).map((v) => v.key)
    if (values.length === 0) continue
    const existing = axes.get(entry.key) ?? new Set()
    for (const value of values) existing.add(value)
    axes.set(entry.key, existing)
  }
  return axes
}

/**
 * Reads a cva-shaped config object (`{ variants: {...} }`) from a module.
 * Used to resolve the spec module's derived expressions (BUTTON_VARIANTS, ...)
 * so axis identity can be compared by real values, not just by name.
 */
function readConfigAxes(modulePath, variableName) {
  const source = readFile(modulePath)
  if (!source) return new Map()
  const re = new RegExp(`(?:export\\s+)?const\\s+${variableName}\\s*=\\s*\\{`)
  const match = re.exec(source)
  if (!match) return new Map()
  const brace = source.indexOf('{', match.index + match[0].length - 1)
  if (brace === -1) return new Map()
  const end = matchBracket(source, brace, '{', '}')
  if (end === -1) return new Map()
  return parseCvaConfig(stripComments(source.slice(brace, end + 1)))
}

const buttonConfigAxes = readConfigAxes(path.join(srcDir, 'lib/variants/button-variants.ts'), 'buttonVariantConfig')
const toggleConfigAxes = readConfigAxes(path.join(srcDir, 'lib/variants/toggle-variants.ts'), 'toggleVariantConfig')

/** Keys of a plain class map object, e.g. `CONTROL_SIZE_CLASSES`. */
function readObjectKeys(modulePath, variableName) {
  const source = readFile(modulePath)
  if (!source) return []
  const re = new RegExp(`(?:export\\s+)?const\\s+${variableName}\\s*(?::[^=]+)?=\\s*\\{`)
  const match = re.exec(source)
  if (!match) return []
  const brace = source.indexOf('{', match.index + match[0].length - 1)
  if (brace === -1) return []
  const end = matchBracket(source, brace, '{', '}')
  if (end === -1) return []
  return readObjectEntries(stripComments(source.slice(brace, end + 1))).map((entry) => entry.key)
}

const controlSizeKeys = readObjectKeys(path.join(srcDir, 'lib/control-sizes.ts'), 'CONTROL_SIZE_CLASSES')

/** Values of the expressions the spec module uses for `values:`. */
const DERIVED_AXIS_VALUES = new Map([
  ['BUTTON_VARIANTS', [...(buttonConfigAxes.get('variant') ?? [])]],
  ['BUTTON_SIZES', [...(buttonConfigAxes.get('size') ?? [])]],
  ['TOGGLE_VARIANTS', [...(toggleConfigAxes.get('variant') ?? [])]],
  ['TOGGLE_SIZES', [...(toggleConfigAxes.get('size') ?? [])]],
  ['CONTROL_SIZE_VALUES', controlSizeKeys]
])

/** Resolves an identifier used as a cva config to its object literal text. */
function resolveConfigText(name, fromFile, imports) {
  const localSource = readFile(fromFile)
  if (localSource) {
    const localRe = new RegExp(`(?:export\\s+)?(?:const|let|var)\\s+${name}\\s*=\\s*`)
    const localMatch = localRe.exec(localSource)
    if (localMatch) {
      const brace = localSource.indexOf('{', localMatch.index + localMatch[0].length - 1)
      if (brace !== -1) {
        const end = matchBracket(localSource, brace, '{', '}')
        if (end !== -1) return stripComments(localSource.slice(brace, end + 1))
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
  return end === -1 ? null : stripComments(moduleSource.slice(brace, end + 1))
}

/** cva axes referenced through `VariantProps<typeof X>` (optionally indexed). */
function resolveVariantAxes(localName, fromFile, imports, depth = 0) {
  if (depth > 4) return new Map()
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
        if (configArg.startsWith('{')) return parseCvaConfig(configArg)
        const nameMatch = configArg.match(/^[A-Za-z_$][\w$]*/)
        if (nameMatch) {
          const text = resolveConfigText(nameMatch[0], fromFile, imports)
          if (text != null) return parseCvaConfig(text)
        }
      }
    }
  }
  const imported = imports.get(localName)
  if (!imported) return new Map()
  const moduleSource = readFile(imported.modulePath)
  if (!moduleSource) return new Map()
  return resolveVariantAxes(
    imported.imported,
    imported.modulePath,
    parseImports(moduleSource, imported.modulePath),
    depth + 1
  )
}

/** Finds `cva(...)` calls in a file and merges their axes. */
function collectCvaAxes(source, fromFile, imports) {
  const axes = new Map()
  const merge = (other) => {
    for (const [axis, values] of other) {
      const existing = axes.get(axis) ?? new Set()
      for (const value of values) existing.add(value)
      axes.set(axis, existing)
    }
  }
  const re = /\bcva\s*\(/g
  let m
  while ((m = re.exec(source))) {
    const open = source.indexOf('(', m.index)
    const close = matchBracket(source, open, '(', ')')
    if (close === -1) continue
    const args = splitTopLevel(source.slice(open + 1, close))
    const configArg = (args[1] ?? '').trim()
    let configText = null
    if (configArg.startsWith('{')) configText = configArg
    else {
      const nameMatch = configArg.match(/^[A-Za-z_$][\w$]*/)
      if (nameMatch) configText = resolveConfigText(nameMatch[0], fromFile, imports)
    }
    if (configText != null) merge(parseCvaConfig(configText))
  }
  return axes
}

/** Props object text -> Map<prop, typeText> (depth-1 entries only). */
function readPropsObject(objectText) {
  const props = new Map()
  for (const match of objectText.matchAll(/(?:^|[{,;]|\n)\s*([A-Za-z_$][\w$]*)\??\s*:/g)) {
    const name = match[1]
    const typeStart = match.index + match[0].length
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
      if (ch === '>' && objectText[i - 1] === '=') continue // `=>` in a function type
      if ('([{<'.includes(ch)) depth++
      else if (')]}>'.includes(ch)) depth--
      else if ((ch === ',' || ch === ';') && depth === 0) break
      // TS object-type members are often newline-separated. At depth 0, a
      // newline whose next non-space token looks like `name?:` / `name:` ends
      // the current member (unless the type expression continues over the line).
      else if (ch === '\n' && depth === 0) {
        const rest = objectText.slice(i + 1)
        if (/^\s*[A-Za-z_$][\w$]*\??\s*:/.test(rest)) break
      }
    }
    const typeText = objectText.slice(typeStart, i).trim()
    if (typeText) props.set(name, typeText)
  }
  return props
}

/**
 * Expands a props type text into { props, variantAxes }.
 * Handles object literals, intersections, Omit<...>, VariantProps<typeof X>
 * (optionally indexed), and type aliases across module boundaries.
 */
function expandPropsType(typeText, fromFile, followImportedAliases = true) {
  const props = new Map()
  const variantAxes = new Map()
  const seen = new Set()

  const addVariantAxes = (target, other, excluded = new Set()) => {
    for (const [axis, values] of other) {
      if (excluded.has(axis)) continue
      const existing = target.get(axis) ?? new Set()
      for (const value of values) existing.add(value)
      target.set(axis, existing)
    }
  }

  const resolveAlias = (name, file, depth, targetProps, targetAxes) => {
    if (depth > 5) return
    const source = readFile(file)
    if (!source) return
    const local = parseTypeAliases(source).get(name)
    if (local != null) {
      expand(local, file, depth + 1, targetProps, targetAxes)
      return
    }
    if (!followImportedAliases) return
    const imported = parseImports(source, file).get(name)
    if (!imported) return
    const moduleSource = readFile(imported.modulePath)
    if (!moduleSource) return
    const target = parseTypeAliases(moduleSource).get(imported.imported)
    if (target != null) expand(target, imported.modulePath, depth + 1, targetProps, targetAxes)
  }

  const expand = (text, file, depth, targetProps, targetAxes) => {
    const cleaned = stripComments(text)
    const key = `${file}|${cleaned}`
    if (depth > 5 || seen.has(key)) return
    seen.add(key)
    // Keep newlines: `readPropsObject` uses them to detect TS object-type
    // member boundaries. Split on top-level `&` (intersections) first, then on
    // top-level `,`, so `ComponentProps<typeof X> & { a b }` yields each piece.
    const pieces = splitTopLevel(cleaned, '&').flatMap((p) => splitTopLevel(p, ','))
    for (const rawPart of pieces) {
      const part = rawPart.trim()
      if (!part) continue
      if (part.startsWith('{')) {
        const end = matchBracket(part, 0, '{', '}')
        if (end === -1) continue
        for (const [name, value] of readPropsObject(part.slice(0, end + 1))) targetProps.set(name, value)
        continue
      }
      const omitMatch = part.match(/^Omit\s*<\s*([\s\S]+?)\s*,([\s\S]+)>$/)
      if (omitMatch) {
        const excluded = new Set(typeLiterals(omitMatch[2]))
        const innerProps = new Map()
        const innerAxes = new Map()
        expand(omitMatch[1], file, depth + 1, innerProps, innerAxes)
        for (const [name, value] of innerProps) if (!excluded.has(name)) targetProps.set(name, value)
        addVariantAxes(targetAxes, innerAxes, excluded)
        continue
      }
      const variantMatch = part.match(/VariantProps\s*<\s*typeof\s+([A-Za-z_$][\w$]*)\s*>(?:\s*\[\s*'([^']+)'\s*\])?/)
      if (variantMatch) {
        const axes = resolveVariantAxes(variantMatch[1], file, parseImports(readFile(file) ?? '', file))
        const only = variantMatch[2]
        for (const [axis, values] of axes) {
          if (only && axis !== only) continue
          const existing = targetAxes.get(axis) ?? new Set()
          for (const value of values) existing.add(value)
          targetAxes.set(axis, existing)
        }
        continue
      }
      if (/^(React\.)?ComponentProps\s*</.test(part)) continue
      if (/^(Partial|Record|Array|NonNullable|React\.)</.test(part)) continue
      const genericAlias = part.match(/^([A-Za-z_$][\w$]*)\s*<[\s\S]*>$/)
      if (genericAlias) {
        resolveAlias(genericAlias[1], file, depth + 1, targetProps, targetAxes)
        continue
      }
      if (/^[A-Za-z_$][\w$]*$/.test(part)) {
        resolveAlias(part, file, depth + 1, targetProps, targetAxes)
      }
    }
  }

  expand(typeText, fromFile, 0, props, variantAxes)
  return { props, variantAxes }
}

/* ------------------------------------------------------- component collect */

/** Destructured default values, e.g. `size = 'default'`. */
function collectParamDefaults(paramsText) {
  const defaults = new Map()
  if (!paramsText) return defaults
  const re = /\b([A-Za-z_$][\w$]*)\s*=\s*'([^']*)'/g
  let m
  while ((m = re.exec(paramsText))) defaults.set(m[1], m[2])
  return defaults
}

/** The component declared for a file name (input.tsx -> Input). */
function findMainComponent(source, fileName) {
  const target = fileName
    .replace(/\.[jt]sx?$/, '')
    .replace(/[^a-z0-9]/g, '')
    .toLowerCase()
  const re = /(?:export\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/g
  let m
  while ((m = re.exec(source))) {
    if (m[1].toLowerCase() === target) {
      const open = source.indexOf('(', m.index + m[0].length - 1)
      const close = matchBracket(source, open, '(', ')')
      if (close === -1) return null
      return { name: m[1], paramsText: source.slice(open + 1, close) }
    }
  }
  return null
}

/** Names exported by the file, both inline and through a trailing export block. */
function exportedFunctionNames(source) {
  const names = new Set()
  for (const m of source.matchAll(/export\s+function\s+([A-Za-z_$][\w$]*)/g)) names.add(m[1])
  for (const m of source.matchAll(/export\s*\{([\s\S]*?)\}/g)) {
    for (const entry of m[1].split(',')) {
      const name = entry
        .trim()
        .replace(/^type\s+/, '')
        .split(/\s+as\s+/)
        .pop()
        .trim()
      if (/^[A-Za-z_$][\w$]*$/.test(name)) names.add(name)
    }
  }
  return names
}

/**
 * Every exported function in the file. A compound component such as Field or
 * Resizable exports its parts, and each part owns the axes it accepts:
 * `FieldRoot` contributes `orientation`, not a function named after the file.
 */
function findComponents(source) {
  const exported = exportedFunctionNames(source)
  const components = []
  const re = /(?:export\s+)?function\s+([A-Za-z_$][\w$]*)\s*(?:<[^<>]*>)?\s*\(/g
  let m
  while ((m = re.exec(source))) {
    if (!exported.has(m[1])) continue
    const open = source.indexOf('(', m.index + m[0].length - 1)
    const close = matchBracket(source, open, '(', ')')
    if (close === -1) continue
    components.push({ name: m[1], paramsText: source.slice(open + 1, close) })
  }
  return components
}

/** Annotation of the destructured (or single) props parameter. */
function mainParamsType(paramsText) {
  if (!paramsText) return null
  const destructure = paramsText.match(/\}\s*:\s*([\s\S]+)$/)
  if (destructure) return destructure[1].trim()
  const single = paramsText.match(/^\s*[A-Za-z_$][\w$]*\??\s*:\s*([\s\S]+)$/)
  if (single) return single[1].trim()
  return null
}

/** A type expression that is exactly a union of string literals (plus null). */
const STRING_LITERAL_UNION_RE = /^(?:'[^']*'|"[^"]*"|null|undefined)(?:\s*\|\s*(?:'[^']*'|"[^"]*"|null|undefined))*$/

/** `VariantProps<typeof X>` or `VariantProps<typeof X>['axis']`, optional NonNullable. */
const VARIANT_PROPS_RE =
  /^(?:NonNullable\s*<\s*)?VariantProps\s*<\s*typeof\s+([A-Za-z_$][\w$]*)\s*>\s*(?:\[\s*'([^']+)'\s*\])?\s*(?:>\s*)?$/

/**
 * Resolves union-literal values from a props type annotation. Handles:
 * - string-literal unions (`'a' | 'b'`),
 * - boolean (rendered as 'true' / 'false'),
 * - VariantProps<typeof X> (all axes merged) and VariantProps<...[ 'axis'>],
 * - aliases and imported aliases that resolve to any of the above.
 * Returns null when the shape is not statically resolvable. In particular an
 * indexed access such as `CodeBlockProps['size']` is not a value list: its
 * index key is a prop name, so it must not be read as one.
 */
function valuesFromTypeText(typeText, fromFile, depth = 0) {
  if (depth > 5) return null
  const text = typeText.trim()
  if (!text) return null
  if (text === 'boolean') return ['true', 'false']

  const variantMatch = text.match(VARIANT_PROPS_RE)
  if (variantMatch) {
    const axes = resolveVariantAxes(variantMatch[1], fromFile, parseImports(readFile(fromFile) ?? '', fromFile))
    if (variantMatch[2]) return [...(axes.get(variantMatch[2]) ?? [])]
    const merged = new Set()
    for (const values of axes.values()) for (const value of values) merged.add(value)
    return [...merged]
  }

  if (STRING_LITERAL_UNION_RE.test(text)) return typeLiterals(text)
  if (text.includes('[')) return null

  const ref = text.match(/^[A-Za-z_$][\w$]*$/)
  if (ref) return resolveTypeLiterals(ref[0], fromFile, depth + 1)
  return null
}

/** Type alias / imported type -> union-literal values. */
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

/**
 * Collects guarded axis candidates for one component file:
 * - every cva() variants object in the file (inline or imported config),
 * - union-literal (or boolean) allowlisted props of every exported component,
 * - VariantProps<typeof X> references in each component's props type.
 * Returns { source, axes: Map<name, {values, origins}>, parts, defaults }.
 * `axes` is the file-level union; `parts` keeps each component's own value sets
 * so two parts that name an axis differently cannot be merged into one.
 */
function collectComponentAxes(fileName) {
  const filePath = path.join(uiDir, fileName)
  const source = readFile(filePath)
  if (source == null) throw new Error(`cannot read ${fileName}`)
  const code = stripComments(source)
  const imports = parseImports(code, filePath)

  const axes = new Map()
  const addAxis = (name, values, origin) => {
    if (!name || values.length === 0) return
    const entry = axes.get(name) ?? { values: new Set(), origins: new Set() }
    for (const value of values) entry.values.add(value)
    entry.origins.add(origin)
    axes.set(name, entry)
  }

  for (const [axis, values] of collectCvaAxes(code, filePath, imports)) {
    addAxis(axis, [...values], 'cva')
  }

  let components = findComponents(code)
  if (components.length === 0) {
    const main = findMainComponent(code, fileName)
    if (main) components = [main]
  }

  const parts = []
  const defaults = new Map()
  for (const component of components) {
    const partAxes = new Map()
    const addPartAxis = (name, values, origin) => {
      if (!name || values.length === 0) return
      const entry = partAxes.get(name) ?? { values: new Set(), origins: new Set() }
      for (const value of values) entry.values.add(value)
      entry.origins.add(origin)
      partAxes.set(name, entry)
      addAxis(name, values, origin)
    }

    const paramsType = mainParamsType(component.paramsText)
    if (paramsType) {
      const { props, variantAxes } = expandPropsType(paramsType, filePath, false)

      for (const [axis, values] of variantAxes) addPartAxis(axis, [...values], 'cva')

      for (const [name, typeText] of props) {
        if (!AXIS_PROP_ALLOWLIST.includes(name)) continue
        let values = null
        const variantMatch = typeText.match(
          /VariantProps\s*<\s*typeof\s+([A-Za-z_$][\w$]*)\s*>(?:\s*\[\s*'([^']+)'\s*\])?/
        )
        if (variantMatch && !/^Omit\s*</.test(typeText)) {
          const resolved = resolveVariantAxes(variantMatch[1], filePath, imports)
          const only = variantMatch[2]
          if (only) {
            values = [...(resolved.get(only) ?? [])]
          } else {
            for (const [axis, axisValues] of resolved) addPartAxis(axis, [...axisValues], 'cva')
            values = null
          }
        }
        if (values == null && !variantMatch) {
          values = valuesFromTypeText(typeText, filePath) ?? []
        }
        if (values && values.length > 0) addPartAxis(name, values, 'props')
      }
    }

    const partDefaults = collectParamDefaults(component.paramsText)
    for (const [name, value] of partDefaults) {
      if (!defaults.has(name)) defaults.set(name, value)
    }

    parts.push({ name: component.name, axes: partAxes, defaults: partDefaults })
  }

  return { source: code, axes, parts, defaults }
}

/* ----------------------------------------------------------- spec parsing */

function sliceArrayItems(text, arrayStart) {
  const items = []
  let depth = 0
  let itemStart = -1
  let quote = null
  for (let i = arrayStart; i < text.length; i++) {
    const ch = text[i]
    if (quote) {
      if (ch === '\\') i++
      else if (ch === quote) quote = null
      continue
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch
      continue
    }
    if (ch === '[') depth++
    else if (ch === ']') {
      depth--
      if (depth === 0) break
    } else if (ch === '{') {
      if (depth === 1) itemStart = i
      depth++
    } else if (ch === '}') {
      depth--
      if (depth === 1 && itemStart !== -1) {
        items.push(text.slice(itemStart, i + 1))
        itemStart = -1
      }
    }
  }
  return items
}

function parseBracketed(text, keyword) {
  const idx = text.search(new RegExp(`\\b${keyword}\\s*:\\s*\\[`))
  if (idx === -1) return null
  const open = text.indexOf('[', idx)
  const close = matchBracket(text, open, '[', ']')
  if (close === -1) return null
  return text.slice(open + 1, close)
}

/** Generated axis candidates for one component, keyed by candidate name. */
function generatedAxisValues(id, axisName) {
  const [partName, candidateName] = axisName.includes('.') ? axisName.split('.', 2) : [undefined, axisName]
  const parts = generated.components[id]?.parts ?? []
  return parts
    .filter((part) => !partName || part.name === partName)
    .flatMap((part) => part.axisCandidates.filter((candidate) => candidate.name === candidateName))
}

function parseAxes(axisText, id) {
  if (axisText == null) return []
  const axes = []
  for (const item of sliceArrayItems(`[${axisText}]`, 0)) {
    const name = item.match(/\bname:\s*'([^']+)'/)?.[1]
    if (!name) continue
    // A per-axis `source` names the axis in component source when the display
    // name differs (e.g. "trigger variant" -> variant). A per-axis `note`
    // documents an axis that is genuinely not derivable from source.
    const source = item.match(/\bsource:\s*'([^']*)'/)?.[1]
    const from = item.match(/\bfrom:\s*'([^']+)'/)?.[1]
    const valuesText = parseBracketed(item, 'values')
    const valuesExpr = valuesText == null ? item.match(/\bvalues\s*:\s*([A-Za-z_$][\w$]*)/)?.[1] : null
    let values = valuesText
      ? [...valuesText.matchAll(/'([^']*)'|"([^"]*)"/g)].map((m) => m[1] ?? m[2])
      : (valuesExpr && DERIVED_AXIS_VALUES.get(valuesExpr)) || []
    // `from` takes the value list from the generated JSON. A missing generated
    // candidate is a real failure: composition would throw at runtime.
    if (from) {
      const candidates = generatedAxisValues(id, from)
      if (candidates.length === 0) fail(`${id}: axis "${name}" wants generated "${from}" but none exists`)
      else values = [...new Set(candidates.flatMap((candidate) => candidate.values))]
    }
    // `values: SOME_EXPRESSION` derives from the live config at module load;
    // it cannot drift. An empty `values: []` is a genuinely empty axis.
    const derived = valuesExpr != null || from != null
    const note = item.match(/\bnote:\s*'([^']*)'/)?.[1]
    axes.push({ name, values, derived, note, source, from })
  }
  return axes
}

function parseSpecs(specsContent) {
  const start = specsContent.indexOf('export const SPEC_OVERRIDES: ComponentSpecOverride[] = [')
  if (start === -1) {
    fail('Could not locate SPEC_OVERRIDES array in src/workbench/data/component-specs/component-specs.overrides.ts')
    return null
  }
  const eq = specsContent.indexOf('= [', start)
  if (eq === -1) {
    fail(
      'Could not locate SPEC_OVERRIDES array literal in src/workbench/data/component-specs/component-specs.overrides.ts'
    )
    return null
  }
  const open = eq + 2
  return sliceArrayItems(specsContent, open).map((item) => {
    const statesText = parseBracketed(item, 'states')
    const quoted = (key) => item.match(new RegExp(`\\b${key}:\\s*'([^']*)'`))?.[1]
    const id = item.match(/\bid:\s*'([^']+)'/)?.[1]
    return {
      id,
      hasAxes: /\baxes:\s*\[/.test(item),
      axes: parseAxes(parseBracketed(item, 'axes'), id),
      hasStates: statesText != null && /'[^']+'|"[^"]+"/.test(statesText),
      axesFrom: quoted('axesFrom'),
      axesNote: quoted('axesNote'),
      statePreview: /\bstatePreview:\s*false/.test(item),
      statePreviewNote: quoted('statePreviewNote')
    }
  })
}

/* ------------------------------------------------------- registry parsing */

function parseRegistry(registryContent) {
  const cases = new Set()
  for (const m of registryContent.matchAll(/\bcase\s+'([^']+)':/g)) cases.add(m[1])

  const statesRenderers = new Set()
  const keyRe = /^ {2}(?:'([^']+)'|([A-Za-z_$][\w$]*)):\s*\{$/gm
  let m
  while ((m = keyRe.exec(registryContent))) {
    const key = m[1] ?? m[2]
    const open = m.index + m[0].length - 1
    const close = matchBracket(registryContent, open, '{', '}')
    if (close === -1) continue
    const block = registryContent.slice(open, close + 1)
    if (/(^|\n) {4}states\s*:/.test(block)) statesRenderers.add(key)
  }
  return { cases, statesRenderers }
}

/* ------------------------------------------------------------------ checks */

const componentFiles = fs
  .readdirSync(uiDir)
  .filter((f) => f.endsWith('.tsx') && !f.includes('.test.'))
  .map((f) => f.replace('.tsx', ''))
  .sort()

// 1. Coverage: every component file has a spec id.
const specsContent = fs.readFileSync(specsPath, 'utf8')
const specs = parseSpecs(specsContent)
if (specs == null) {
  console.error(`FAIL  Component API sync check failed (${failures.length} issue(s)):`)
  console.error(failures.join('\n'))
  process.exit(1)
}
const specIds = specs.map((spec) => spec.id)
const missingComponents = componentFiles.filter((id) => !specIds.includes(id))
if (missingComponents.length > 0) {
  fail(
    `component-specs.overrides.ts is missing ${missingComponents.length} component(s):\n  - ${missingComponents.join('\n  - ')}`
  )
}

const specById = new Map(specs.map((spec) => [spec.id, spec]))

// 2. Axis drift: source candidates vs declared axes.
//
// Every exported component in a file contributes props axes, so compound parts
// (FieldRoot, ResizablePanel*) are found even when their name differs from the
// file. Identity rules:
// - an explicit `source` maps to that axis in the own component, or, when the
//   axis belongs to a composed component, to a named axis elsewhere;
// - without `source`, the axis must exist on this component by exact name, or
//   by an identical own value set under a different display name (WARN);
// - no cross-component fallback without `source`: otherwise an unrelated
//   component with a matching value set can hide a missing axis.
// Values are compared in both directions on every matched axis.

const collectedById = new Map()
/** axis name -> [{ id, values }] from every component source, for composed axes. */
const globalAxes = new Map()
for (const id of componentFiles) {
  try {
    const collected = collectComponentAxes(`${id}.tsx`)
    collectedById.set(id, collected)
    for (const [axisName, entry] of collected.axes) {
      if (!globalAxes.has(axisName)) globalAxes.set(axisName, [])
      globalAxes.get(axisName).push({ id, values: entry.values })
    }
  } catch (error) {
    fail(`${id}: could not collect source axes (${error.message})`)
  }
}

const valueSetsEqual = (a, b) => a.size === b.size && [...a].every((value) => b.has(value))
const warnings = []
const warn = (message) => warnings.push(message)

for (const id of componentFiles) {
  const spec = specById.get(id)
  if (!spec) continue
  const collected = collectedById.get(id)
  if (!collected) continue

  if (spec.axesFrom === 'none') {
    if (!spec.axesNote) fail(`${id}: axesFrom "none" requires an axesNote reason`)
    continue
  }
  if (spec.axesFrom === 'cva' || spec.axesFrom === 'props') {
    for (const [axis, entry] of [...collected.axes]) {
      if (!entry.origins.has(spec.axesFrom)) collected.axes.delete(axis)
    }
  }

  const sourceWords = new Set()
  for (const token of collected.source.match(/[A-Za-z_$][A-Za-z0-9_$]*/g) ?? []) {
    for (const word of words(token)) sourceWords.add(word)
  }

  const declaredAxes = spec.hasAxes ? spec.axes : []
  const claimedSourceAxes = new Set()
  const claimedParts = new Set()
  const claimedValuesByName = new Map()

  /** Best own part axis for a name: value-equal first, otherwise first named. */
  const ownPartAxis = (name, values) => {
    let named = null
    for (const part of collected.parts ?? []) {
      const entry = part.axes.get(name)
      if (!entry) continue
      if (!named) named = { part: part.name, entry }
      if (valueSetsEqual(entry.values, values)) return { part: part.name, entry }
    }
    return named
  }

  /** Own part axis whose value set equals the declared values, under any name. */
  const ownPartByValues = (values) => {
    for (const part of collected.parts ?? []) {
      for (const [name, entry] of part.axes) {
        if (valueSetsEqual(entry.values, values)) return { part: part.name, name, entry }
      }
    }
    return null
  }

  /** A flat source axis whose values exactly match a curated display axis. */
  const ownFlatByValues = (values) => {
    for (const [name, entry] of collected.axes) {
      if (valueSetsEqual(entry.values, values)) return { name, entry }
    }
    return null
  }

  /** A declared axis covers every own part that exposes that exact axis. */
  const claimMatchingOwnParts = (name, values) => {
    for (const part of collected.parts ?? []) {
      const entry = part.axes.get(name)
      if (entry && valueSetsEqual(entry.values, values)) claimedParts.add(`${part.name}|${name}`)
    }
  }

  for (const declared of declaredAxes) {
    // A per-axis note documents an underivable axis. With an explicit `source`
    // the mapping is still validated; the note only explains why it is curated.
    if (declared.note && !declared.source) continue

    const declaredValues = new Set(declared.values)
    let counterpart = null

    if (declared.source) {
      // Explicit mapping. Own component first, then any component that defines
      // the named axis (e.g. a popover trigger variant is Button's variant).
      const [sourcePart, sourceAxis] = declared.source.includes('.')
        ? declared.source.split('.', 2)
        : [undefined, declared.source]
      const own = sourcePart
        ? (() => {
            const part = collected.parts.find((entry) => entry.name === sourcePart)
            const entry = part?.axes.get(sourceAxis)
            return entry ? { part: sourcePart, entry } : null
          })()
        : ownPartAxis(sourceAxis, declaredValues)
      if (own) counterpart = { name: sourceAxis, values: own.entry.values, part: own.part }
      else if (!sourcePart) {
        const ownFlat = collected.axes.get(sourceAxis)
        if (ownFlat) counterpart = { name: declared.source, values: ownFlat.values }
        else {
          const candidates = globalAxes.get(sourceAxis) ?? []
          const pick = candidates.find((candidate) => valueSetsEqual(candidate.values, declaredValues)) ?? candidates[0]
          if (pick) counterpart = { name: sourceAxis, values: pick.values, cross: true, part: pick.id }
          else {
            fail(`${id}: axis "${declared.name}" declares source "${declared.source}" that no component source defines`)
            continue
          }
        }
      }
    } else {
      const own = ownPartAxis(declared.name, declaredValues)
      if (own) counterpart = { name: declared.name, values: own.entry.values, part: own.part }
      else {
        const ownFlat = collected.axes.get(declared.name)
        if (ownFlat) {
          counterpart = { name: declared.name, values: ownFlat.values }
        } else {
          // Same component only. A name mismatch is acceptable when the value
          // set is identical, for curated labels such as `item variant`.
          // A cross-component match requires an explicit `source` mapping.
          const ownByValues = ownPartByValues(declaredValues)
          const ownFlatMatch = ownByValues ? null : ownFlatByValues(declaredValues)
          if (ownByValues) {
            counterpart = {
              name: ownByValues.name,
              values: ownByValues.entry.values,
              part: ownByValues.part,
              byValues: true
            }
            warn(`${id}: axis "${declared.name}" matched own source axis "${counterpart.name}" by identical values`)
          } else if (ownFlatMatch) {
            counterpart = {
              name: ownFlatMatch.name,
              values: ownFlatMatch.entry.values,
              byValues: true
            }
            warn(`${id}: axis "${declared.name}" matched own source axis "${counterpart.name}" by identical values`)
          }
        }
      }
    }

    if (!counterpart) {
      // Name grounding for axes that are genuine pass-throughs of a vendor
      // ComponentProps type (e.g. Separator orientation). This is not a
      // value-set match: the axis name must still appear in this file.
      const axisWords = new Set(words(declared.name))
      const found = [...axisWords].every((word) => sourceWords.has(word))
      if (found) continue
      fail(`${id}: axis "${declared.name}" is declared but not found in source`)
      continue
    }

    if (counterpart.part != null) {
      claimedParts.add(`${counterpart.part}|${counterpart.name}`)
      claimMatchingOwnParts(counterpart.name, declaredValues)
    } else claimedSourceAxes.add(counterpart.name)

    // `values:` expressions derive from the live config; when they could not be
    // resolved there is nothing stable to compare.
    if (declared.derived && declaredValues.size === 0) continue

    for (const value of counterpart.values) {
      if (!declaredValues.has(value)) fail(`${id}: axis "${declared.name}" is missing value "${value}"`)
    }
    for (const value of declaredValues) {
      if (!counterpart.values.has(value)) {
        fail(`${id}: axis "${declared.name}" declares value "${value}" that source does not have`)
      }
    }

    if (!counterpart.cross) {
      const sourceDefault = counterpart.part != null
        ? collected.parts.find((part) => part.name === counterpart.part)?.defaults.get(counterpart.name) ??
          collected.defaults.get(counterpart.name)
        : collected.defaults.get(counterpart.name)
      if (sourceDefault != null && declared.default != null && declared.default !== sourceDefault) {
        fail(
          `${id}: axis "${declared.name}" default "${declared.default}" does not match source default "${sourceDefault}"`
        )
      }
    }
  }

  // Source -> spec: every collected source axis must be claimed by a spec axis.
  // Part axes are checked separately so a claim on one part cannot cover the
  // same axis name on a different part with a different value set.
  const partAxisNames = new Set()
  for (const part of collected.parts ?? []) {
    for (const [axisName, entry] of part.axes) {
      partAxisNames.add(axisName)
      if (claimedParts.has(`${part.name}|${axisName}`) || claimedSourceAxes.has(axisName)) continue
      for (const value of entry.values) {
        fail(`${id}: axis "${axisName}" on ${part.name} is missing value "${value}"`)
      }
    }
  }
  for (const [axisName, entry] of collected.axes) {
    if (claimedSourceAxes.has(axisName) || partAxisNames.has(axisName)) continue
    for (const value of entry.values) fail(`${id}: axis "${axisName}" is missing value "${value}"`)
  }
}

// 3. Preview coverage.
function listRegistryFiles(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const filePath = path.join(dir, entry.name)
      if (entry.isDirectory()) return listRegistryFiles(filePath)
      return /\.tsx?$/.test(entry.name) ? [filePath] : []
    })
}

const registryContent = listRegistryFiles(registryDir)
  .map((filePath) => fs.readFileSync(filePath, 'utf8'))
  .join('\n')
const { cases, statesRenderers } = parseRegistry(registryContent)

for (const spec of specs) {
  if (spec.hasAxes && !cases.has(spec.id)) {
    fail(`${spec.id}: declares axes but renderConfiguredSpecimen has no case '${spec.id}'`)
  }
  if (spec.hasStates && !statesRenderers.has(spec.id)) {
    if (!spec.statePreview) {
      fail(
        `${spec.id}: declares states but SPECIMENS has no states renderer; add one or set statePreview: false with a statePreviewNote`
      )
    } else if (!spec.statePreviewNote) {
      fail(`${spec.id}: statePreview: false requires a statePreviewNote reason`)
    }
  }
}

if (warnings.length > 0) {
  console.log(`WARN  ${warnings.length} axis name(s) matched by identical value sets instead of a shared name:`)
  for (const message of warnings) console.log(`  ${message}`)
}

if (failures.length > 0) {
  console.error(`FAIL  Component API sync check failed (${failures.length} issue(s)):`)
  console.error(failures.join('\n'))
  process.exitCode = 1
} else {
  console.log(
    `PASS  all ${componentFiles.length} UI components: coverage, axis drift, preview coverage, and spec fields are in sync`
  )
}
