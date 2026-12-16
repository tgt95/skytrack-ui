import { type DemoMeta } from '@/workbench/shared/demo'

/**
 * Auto-registers every demo file. Members add `src/demos/<id>.demo.tsx`;
 * nobody edits this file to register a component.
 */
// Vite's import.meta.glob does not resolve aliases, so this pattern must stay
// relative and be recomputed if this file moves. Demos live outside showcase,
// which is why it climbs two levels. See docs/ARCHITECTURE.md for the full list
// of sanctioned relative patterns.
const modules = import.meta.glob<{ demo: DemoMeta }>('../../demos/*.demo.tsx', { eager: true })

export const GROUP_ORDER: DemoMeta['group'][] = [
  'Actions',
  'Forms',
  'Overlays',
  'Menus & Navigation',
  'Data Display',
  'Text Effects',
  'Layout',
  'Patterns',
  'UI shell'
]

const rawDemos = Object.values(modules)
  .map((m) => m.demo)
  .filter(Boolean)

const groupRank = (group: DemoMeta['group']) => {
  const index = GROUP_ORDER.indexOf(group)
  return index === -1 ? GROUP_ORDER.length : index
}

export const demos: DemoMeta[] = rawDemos.sort(
  (a, b) => groupRank(a.group) - groupRank(b.group) || a.title.localeCompare(b.title)
)

export const demosMap = demos.reduce<Record<string, DemoMeta>>((acc, d) => {
  acc[d.id] = d
  return acc
}, {})

export const VIEWS = [
  ['home', 'Home'],
  ['foundations', 'Foundations'],
  ['components', 'Components'],
  ['sheet', 'Sheet'],
  ['showcase', 'Showcase'],
  ['pattern', 'Patterns'],
  ['changelog', 'Changelogs'],
  ['tools', 'Tools']
] as const

export const TOP_LEVEL_VIEWS = [VIEWS[1], VIEWS[2], VIEWS[5], VIEWS[6], VIEWS[7]] as const
export const HOME_VIEWS = [VIEWS[1], VIEWS[2], VIEWS[4], VIEWS[5], VIEWS[6], VIEWS[7]] as const

/** `Overview` and `Dashboard` are two tabs of the merged `showcase` route, not routes of their own. */

export type View = (typeof VIEWS)[number][0]
export type Audience = 'designer' | 'developer'
export type FoundationPage = 'tokens' | 'color' | 'typography'
export type FoundationTokensTab = 'overview' | 'all-tokens'

export function pathForFoundationPage(page: FoundationPage): string {
  return `${BASE_PATH}/foundations/${page}`
}

export function pathForFoundationTokensTab(tab: FoundationTokensTab): string {
  return `${BASE_PATH}/foundations/tokens${tab === 'all-tokens' ? '/all-tokens' : ''}`
}

/**
 * The two showcases that share the merged `showcase` route. The filled tabs in the top nav
 * switch between them, the same way the components route separates its variants.
 */
export const SHOWCASE_PANELS = [
  ['overview', '01', 'Overview'],
  ['dashboard', '02', 'Dashboard']
] as const

export type ShowcasePanel = (typeof SHOWCASE_PANELS)[number][0]

export type SheetPanel = 'reference'
export type ToolsPanel = 'sheet' | 'token-picker' | 'token-guide' | 'composer' | 'contrast-checker'

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '')

function currentRoutePath(): string {
  const pathname = window.location.pathname
  const appPath = BASE_PATH && pathname.startsWith(BASE_PATH) ? pathname.slice(BASE_PATH.length) : pathname
  return appPath.replace(/\/$/, '') || '/'
}

export function pathForView(view: View, _panel?: ShowcasePanel | SheetPanel, componentId?: string | null): string {
  const routes: Record<View, string> = {
    home: '/',
    components: componentId ? `/components/${encodeURIComponent(componentId)}` : '/components',
    sheet: '/components/sheet/reference',
    showcase: '/showcase',
    foundations: '/foundations',
    pattern: '/patterns',
    changelog: '/changelogs',
    tools: '/tools'
  }
  return `${BASE_PATH}${routes[view]}`
}

export function pathForCompositions(): string {
  return `${BASE_PATH}/components/compositions`
}

export function pathForTools(panel?: ToolsPanel): string {
  const route =
    panel === 'sheet'
      ? '/tools/sheet'
      : panel === 'token-picker'
        ? '/tools/token-picker'
        : panel === 'token-guide'
          ? '/tools/token-guide'
          : panel === 'composer'
            ? '/tools/composer'
            : panel === 'contrast-checker'
              ? '/tools/contrast-checker'
              : '/tools'
  return `${BASE_PATH}${route}`
}

/** Legacy routes that now resolve to the merged `showcase` route. */
const LEGACY_VIEW_ALIASES: Record<string, ShowcasePanel> = {
  'style-overview': 'overview',
  dashboard: 'dashboard'
}

export function readComponentFromUrl(): string | null {
  const routeId = currentRoutePath().match(/^\/components\/([^/]+)$/)?.[1]
  if (routeId === 'compositions') return null
  const id = routeId ? decodeURIComponent(routeId) : new URLSearchParams(window.location.search).get('component')
  return id && demosMap[id] ? id : null
}

export function readCompositionsPageFromUrl(): boolean {
  return currentRoutePath() === '/components/compositions'
}

export function readFoundationPageFromUrl(): FoundationPage {
  const path = currentRoutePath()
  if (path === '/foundations/color') return 'color'
  if (path === '/foundations/typography') return 'typography'
  return 'tokens'
}

export function readFoundationTokensTabFromUrl(): FoundationTokensTab {
  return currentRoutePath() === '/foundations/tokens/all-tokens' ||
    currentRoutePath() === '/tools/token-browser' ||
    currentRoutePath() === '/tools/design-tokens'
    ? 'all-tokens'
    : 'overview'
}

/**
 * The merged showcase route. The two legacy routes (`style-overview`, `dashboard`) resolve to it,
 * so old links keep working.
 */
export function readViewFromUrl(): View {
  const params = new URLSearchParams(window.location.search)
  const pathname = currentRoutePath()
  if (pathname === '/tools/token-browser' || pathname === '/tools/design-tokens') return 'foundations'
  const legacyTokenPicker =
    pathname === '/components/sheet/picker' ||
    pathname === '/sheet/picker' ||
    ((pathname === '/components/sheet' || pathname === '/sheet') &&
      (params.get('panel') === 'picker' || params.get('isTokenPickerOpen') === 'true'))
  if (legacyTokenPicker) return 'tools'

  const route = params.get('view')
  if (route && route in LEGACY_VIEW_ALIASES) return 'showcase'
  if (route && VIEWS.some(([id]) => id === route)) return route as View

  if (pathname === '/') return 'home'
  if (/^\/components\/showcase(?:\/|$)/.test(pathname) || /^\/showcase(?:\/|$)/.test(pathname)) return 'showcase'
  if (/^\/components\/sheet(?:\/|$)/.test(pathname) || /^\/sheet(?:\/|$)/.test(pathname)) return 'sheet'
  if (pathname === '/foundations' || pathname.startsWith('/foundations/')) return 'foundations'
  if (pathname === '/patterns') return 'pattern'
  if (pathname === '/changelogs') return 'changelog'
  if (
    pathname === '/tools' ||
    pathname === '/tools/sheet' ||
    pathname === '/tools/token-picker' ||
    pathname === '/tools/composer' ||
    pathname === '/tools/contrast-checker' ||
    pathname === '/tools/token-guide'
  ) {
    return 'tools'
  }
  if (/^\/components(?:\/|$)/.test(pathname)) return 'components'
  return 'components'
}

export function readToolsPanelFromUrl(): ToolsPanel | null {
  const pathname = currentRoutePath()
  const params = new URLSearchParams(window.location.search)
  if (pathname === '/tools/sheet') return 'sheet'
  if (pathname === '/tools/token-guide') return 'token-guide'
  if (pathname === '/tools/composer') return 'composer'
  if (pathname === '/tools/contrast-checker') return 'contrast-checker'
  if (
    pathname === '/tools/token-picker' ||
    pathname === '/components/sheet/picker' ||
    pathname === '/sheet/picker' ||
    ((pathname === '/components/sheet' || pathname === '/sheet') &&
      (params.get('panel') === 'picker' || params.get('isTokenPickerOpen') === 'true'))
  ) {
    return 'token-picker'
  }
  return null
}

/**
 * Which of the two showcases the merged route shows. The old routes carry their showcase in the
 * `view` param, so `?view=dashboard` still lands on the dashboard.
 */
export function readShowcasePanelFromUrl(): ShowcasePanel {
  const params = new URLSearchParams(window.location.search)
  const legacy = LEGACY_VIEW_ALIASES[params.get('view') ?? '']
  if (legacy) return legacy
  if (currentRoutePath() === '/components/showcase/dashboard' || currentRoutePath() === '/showcase/dashboard') {
    return 'dashboard'
  }
  return params.get('panel') === 'dashboard' ? 'dashboard' : 'overview'
}

export function readSheetPanelFromUrl(): SheetPanel {
  return 'reference'
}

/** True when the URL still points at one of the routes merged into `showcase`. */
export function hasLegacyView(): boolean {
  const params = new URLSearchParams(window.location.search)
  const path = currentRoutePath()
  return (
    ['view', 'component', 'panel', 'isTokenPickerOpen'].some((key) => params.has(key)) ||
    /^\/components\/showcase(?:\/|$)/.test(path) ||
    /^\/showcase\/(?:overview|dashboard)$/.test(path) ||
    /^\/sheet(?:\/|$)/.test(path) ||
    path === '/components/sheet/picker' ||
    path === '/tools/design-tokens' ||
    path === '/tools/token-browser'
  )
}
