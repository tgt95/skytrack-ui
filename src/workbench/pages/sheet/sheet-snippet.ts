import generatedData from '@/workbench/data/component-specs/component-specs.generated.json'
import { componentGuidelinesBySlug } from '@/workbench/shared/guidelines'
import type { ComponentSpec } from '@/workbench/data/component-specs'

type ExportEntry = { prefix: string; values: string[]; types: string[] }
type ExportManifest = { subpaths: Record<string, ExportEntry> }
type CodeImport = { componentId: string; values?: string[]; types?: string[] }

type GeneratedAxis = { name: string; values: string[] }
type GeneratedPart = { name: string; props?: { name: string }[]; axisCandidates: GeneratedAxis[] }
type GeneratedComponent = { parts: GeneratedPart[] }

const GENERATED = generatedData as unknown as { components: Record<string, GeneratedComponent> }

const entryModules = import.meta.glob<{ default: ExportManifest }>('../../../lib/entries.json', { eager: true })
const exportManifest = Object.values(entryModules)[0]?.default

function publicSubpath(componentId: string): string {
  return componentGuidelinesBySlug[componentId]?.publicExport ?? `skytrack-ui/${componentId}`
}

function exportEntry(componentId: string): ExportEntry | undefined {
  return exportManifest?.subpaths[`./${componentId}`]
}

function pascalCase(value: string): string {
  return value
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((part) => `${part[0]?.toUpperCase() ?? ''}${part.slice(1)}`)
    .join('')
}

function propName(name: string, source?: string): string | null {
  if (source) {
    if (/^(trigger|close|action|link|item|list|tab|menu button|submenu button|indicator)\b/i.test(name)) return null
    return source
  }
  if (name.includes('(') || name.includes(' ') || name === 'state') return null
  return name
}

/**
 * Rendered tag for a generic snippet. Only a symbol the module exports may be
 * rendered, so a prefix the module does not export falls back to the exported
 * root-like value instead of an import the consumer cannot resolve.
 */
function genericTag(spec: ComponentSpec, entry: ExportEntry | undefined): string {
  const exported = entry?.values ?? []
  const candidates = [entry?.prefix, `${pascalCase(spec.id)}Root`, pascalCase(spec.id), pascalCase(spec.title)]
  const preferred = candidates.find((name): name is string => Boolean(name) && exported.includes(name!))
  if (preferred) return preferred
  const fallback = exported.find((name) => /^[A-Z][A-Za-z0-9]*$/.test(name))
  return fallback ?? pascalCase(spec.title)
}

function partPropNames(part: GeneratedPart): Set<string> {
  return new Set([...(part.props ?? []).map((prop) => prop.name), ...part.axisCandidates.map((axis) => axis.name)])
}

/** Axis values that only ever describe a boolean prop, e.g. `isActivated`. */
function isBooleanAxis(axis: { values: string[] }): boolean {
  return axis.values.length > 0 && axis.values.every((value) => value === 'true' || value === 'false')
}

function renderAttribute(name: string, axis: { values: string[] }, value: string): string {
  if (isBooleanAxis(axis)) return `${name}={${value}}`
  return `${name}='${value.replace(/&/g, '&amp;').replace(/'/g, '&apos;')}'`
}

/**
 * Generic prop snippet for a spec without a hand-authored `code` template.
 *
 * A prop is only emitted on the rendered tag when the generated component data
 * does not prove it belongs to a different part. The generic Sheet snippet has
 * no composition, so a part prop (ToolbarButton.isActivated, TabsList.variant)
 * must not be repeated on the root. Roots with no generated part keep a bare
 * tag: the Sheet cannot prove what the root accepts. Attributes are deduped by
 * name because two axes may map to the same prop (the root axis wins).
 */
function genericJsx(spec: ComponentSpec, settings: Record<string, string>): string {
  const tag = genericTag(spec, exportEntry(spec.id))
  const component = GENERATED.components[spec.id]
  const tagPart = component?.parts.find((part) => part.name === tag)
  const claimedElsewhere = new Set<string>()
  if (component) {
    for (const part of component.parts) {
      if (part.name === tag) continue
      for (const name of partPropNames(part)) claimedElsewhere.add(name)
    }
  }
  const tagProps = tagPart ? partPropNames(tagPart) : new Set<string>()

  const attributes = new Map<string, string>()
  for (const axis of spec.axes ?? []) {
    const name = propName(axis.name, axis.source)
    const value = settings[axis.name]
    if (!name || !value || value === 'all' || (axis.note && !axis.source)) continue
    if (component && !tagPart) continue
    if (!tagProps.has(name) && claimedElsewhere.has(name)) continue
    if (attributes.has(name)) continue
    attributes.set(name, renderAttribute(name, axis, value))
  }

  const rendered = [...attributes.values()]
  return `<${tag}${rendered.length ? ` ${rendered.join(' ')}` : ''} />`
}

function unique(values: string[]): string[] {
  return [...new Set(values)].sort()
}

export function buildSheetSnippet(
  spec: ComponentSpec,
  settings: Record<string, string>,
  extraImports: CodeImport[] = []
): string {
  const body = spec.code?.(settings) ?? genericJsx(spec, settings)
  const importsByPath = new Map<string, { values: Set<string>; types: Set<string> }>()
  const addImports = (componentId: string, values: string[], types: string[]) => {
    const path = publicSubpath(componentId)
    const current = importsByPath.get(path) ?? { values: new Set<string>(), types: new Set<string>() }
    values.forEach((name) => current.values.add(name))
    types.forEach((name) => current.types.add(name))
    importsByPath.set(path, current)
  }

  const primaryEntry = exportEntry(spec.id)
  if (primaryEntry) {
    const values = primaryEntry.values.filter((name) => new RegExp(`<${name}\\b|\\b${name}\\b`).test(body))
    const types = primaryEntry.types.filter((name) => new RegExp(`\\b${name}\\b`).test(body))
    // Fall back to the prefix only when it is a real export; never import a symbol the module lacks.
    const fallback = primaryEntry.values.includes(primaryEntry.prefix) ? [primaryEntry.prefix] : []
    addImports(spec.id, values.length || types.length ? values : fallback, types)
  }
  for (const item of [...(spec.codeImports ?? []), ...extraImports]) {
    addImports(item.componentId, item.values ?? [], item.types ?? [])
  }

  const importLines = [...importsByPath.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, names]) => {
      const values = unique([...names.values])
      const types = unique([...names.types])
      const parts = [...values, ...types.map((name) => `type ${name}`)]
      return `import { ${parts.join(', ')} } from '${path}'`
    })

  return [...importLines, '', body].join('\n')
}
