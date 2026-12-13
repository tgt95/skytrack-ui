import generatedData from './component-specs.generated.json'
import { SPEC_OVERRIDES } from './component-specs.overrides'

/**
 * Sheet spec data — every component's variant axes, states and physical sizes.
 *
 * Facts (axis values, cva defaults, API props) live in
 * component-specs.generated.json and are regenerated from component source by
 * scripts/generate-sheet-specs.mjs. Judgment data (grouping, states, copy,
 * ordering, curated subsets) lives in component-specs.overrides.ts. This module
 * composes the two and keeps the public ComponentSpec shape.
 */

export type ComponentGroup =
  'Actions' | 'Forms' | 'Overlays' | 'Menus & Navigation' | 'Data Display' | 'Text Effects' | 'Layout'

export type Axis = {
  /** Prop name as written in code, e.g. `variant`, `size`, `side`. */
  name: string
  /** Generated values; omit when `from` supplies them. */
  values: string[]
  /** The cva default; shaded in the list. Omit to take the generated default. */
  default?: string
  /**
   * Generated axis candidate to take `values` and `default` from, e.g.
   * `trigger variant` -> `variant` or `CardTitle.size` for a named part.
   * Omit for curated axes that source cannot express.
   */
  from?: string
  /**
   * Source axis this one maps to when the display name differs, e.g.
   * `trigger variant` -> `variant` or `title size` -> `CardTitle.size`.
   * Omit when the names already match.
   */
  source?: string
  /** Why this axis cannot be derived from component source (guard escape hatch). */
  note?: string
}

export type ComponentSpec = {
  id: string
  title: string
  group: ComponentGroup
  axes?: Axis[]
  /** Non-exclusive interaction or validation cases the styles cover. */
  states?: string[]
  /** False when `states` are documented but have no live state renderer. */
  statePreview?: boolean
  /** One-line reason shown next to a documentation-only state list. */
  statePreviewNote?: string
  /** Physical sizing, in px, when the component has real size tokens. */
  sizes?: string
  /** JSX for a composed example when a generic prop snippet would be misleading. */
  code?: (settings: Record<string, string>) => string
  /** Extra package exports used by the composed `code` snippet. */
  codeImports?: { componentId: string; values?: string[]; types?: string[] }[]
  note?: string
}

/** Authored axis: `from` axes may omit `values` and `default`. */
export type AxisOverride = Omit<Axis, 'values'> & { values?: string[] }

/** Authored spec; composition fills `values` and generated defaults. */
export type ComponentSpecOverride = Omit<ComponentSpec, 'axes'> & { axes?: AxisOverride[] }

type GeneratedAxisCandidate = {
  name: string
  values: string[]
  default: string | null
  origin: 'cva' | 'props'
}

type GeneratedComponent = {
  file: string
  parts: { name: string; axisCandidates: GeneratedAxisCandidate[] }[]
}

type GeneratedData = {
  $schemaVersion: number
  components: Record<string, GeneratedComponent>
}

const GENERATED = generatedData as unknown as GeneratedData

const sameValues = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((value, index) => value === b[index])

/**
 * Fills a curated axis from its generated candidate. A generated axis exists
 * only for facts every part agrees on; a disagreement is a data bug, not a
 * reason to silently widen the Sheet.
 */
function resolveAxis(componentId: string, axis: AxisOverride): Axis {
  if (!axis.from) {
    if (!axis.values) {
      throw new Error(`component-specs: ${componentId} axis "${axis.name}" needs values or a generated "from"`)
    }
    return { ...axis, values: axis.values }
  }
  const component = GENERATED.components[componentId]
  if (!component) {
    throw new Error(`component-specs: no generated data for "${componentId}"`)
  }
  const [partName, axisName] = axis.from.includes('.') ? axis.from.split('.', 2) : [undefined, axis.from]
  const candidates = component.parts
    .filter((part) => !partName || part.name === partName)
    .flatMap((part) => part.axisCandidates.filter((candidate) => candidate.name === axisName))
  if (candidates.length === 0) {
    throw new Error(`component-specs: ${componentId} axis "${axis.name}" needs generated "${axis.from}"`)
  }
  const [first] = candidates
  for (const candidate of candidates) {
    if (!sameValues(candidate.values, first.values)) {
      throw new Error(
        `component-specs: ${componentId} axis "${axis.name}" has conflicting generated value sets for "${axis.from}"`
      )
    }
  }
  const defaults = [...new Set(candidates.map((candidate) => candidate.default).filter((value) => value != null))]
  if (defaults.length > 1) {
    throw new Error(
      `component-specs: ${componentId} axis "${axis.name}" has conflicting generated defaults for "${axis.from}"`
    )
  }
  const resolved: Axis = { ...axis, values: axis.values ?? [...first.values] }
  const resolvedDefault = axis.default ?? defaults[0]
  if (resolvedDefault != null) resolved.default = resolvedDefault
  else delete resolved.default
  return resolved
}

export const SPECS: ComponentSpec[] = SPEC_OVERRIDES.map((spec) => ({
  ...spec,
  axes: spec.axes?.map((axis) => resolveAxis(spec.id, axis))
}))
