import type { ComponentSpec } from '@/workbench/data/component-specs'

export type SheetUrlState = {
  componentId: string | null
  axes: Record<string, string>
  state?: string
}

const isSizeAxis = (name: string) => name.toLowerCase().includes('size')

export function readSheetUrl(search: string, specs: readonly ComponentSpec[]): SheetUrlState {
  const params = new URLSearchParams(search)
  const componentId = params.get('component')
  const spec = specs.find((item) => item.id === componentId)
  if (!spec) return { componentId: null, axes: {} }

  const axes = Object.fromEntries(
    (spec.axes ?? []).flatMap((axis) => {
      const value = params.get(`axis.${axis.name}`)
      const valid = value != null && (axis.values.includes(value) || (isSizeAxis(axis.name) && value === 'all'))
      return valid ? [[axis.name, value]] : []
    })
  )
  const state = params.get('state')
  return {
    componentId,
    axes,
    state: state && spec.states?.includes(state) ? state : spec.states?.[0]
  }
}

export function createSheetUrl(currentUrl: string, state: SheetUrlState, specs: readonly ComponentSpec[]): string {
  const url = new URL(currentUrl)
  for (const key of [...url.searchParams.keys()]) {
    if (key === 'component' || key === 'state' || key.startsWith('axis.')) url.searchParams.delete(key)
  }
  url.searchParams.set('view', 'sheet')

  const spec = specs.find((item) => item.id === state.componentId)
  if (!spec) {
    url.hash = ''
    return `${url.pathname}${url.search}${url.hash}`
  }

  url.searchParams.set('component', spec.id)
  for (const axis of spec.axes ?? []) {
    const value = state.axes[axis.name] ?? (isSizeAxis(axis.name) ? 'all' : (axis.default ?? axis.values[0]))
    if (axis.values.includes(value) || (isSizeAxis(axis.name) && value === 'all')) {
      url.searchParams.set(`axis.${axis.name}`, value)
    }
  }
  const selectedState = state.state && spec.states?.includes(state.state) ? state.state : spec.states?.[0]
  if (selectedState) url.searchParams.set('state', selectedState)
  url.hash = spec.id
  return `${url.pathname}${url.search}${url.hash}`
}

export function replaceSheetUrl(state: SheetUrlState, specs: readonly ComponentSpec[]): void {
  const nextUrl = createSheetUrl(window.location.href, state, specs)
  window.history.replaceState(window.history.state, '', nextUrl)
}
