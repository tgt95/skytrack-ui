import { useEffect, useState } from 'react'
import {
  demosMap,
  hasLegacyView,
  pathForView,
  readComponentFromUrl,
  pathForCompositions,
  readCompositionsPageFromUrl,
  readShowcasePanelFromUrl,
  readSheetPanelFromUrl,
  readToolsPanelFromUrl,
  readViewFromUrl,
  pathForTools,
  pathForFoundationPage,
  pathForFoundationTokensTab,
  readFoundationPageFromUrl,
  readFoundationTokensTabFromUrl,
  type ShowcasePanel,
  type FoundationPage,
  type FoundationTokensTab,
  type SheetPanel,
  type ToolsPanel,
  type View
} from '@/workbench/shell/registry'

export function useWorkbenchNavigation() {
  const [view, setView] = useState<View>(readViewFromUrl)
  const [componentId, setComponentId] = useState<string | null>(readComponentFromUrl)
  const [compositionsPage, setCompositionsPage] = useState<boolean>(readCompositionsPageFromUrl)
  const [showcasePanel, setShowcasePanel] = useState<ShowcasePanel>(readShowcasePanelFromUrl)
  const [sheetPanel, setSheetPanel] = useState<SheetPanel>(readSheetPanelFromUrl)
  const [toolsPanel, setToolsPanel] = useState<ToolsPanel | null>(readToolsPanelFromUrl)
  const [foundationPage, setFoundationPage] = useState<FoundationPage>(readFoundationPageFromUrl)
  const [foundationTokensTab, setFoundationTokensTab] = useState<FoundationTokensTab>(readFoundationTokensTabFromUrl)

  const navigateToView = (nextView: View) => {
    const url = new URL(window.location.href)
    url.pathname = pathForView(nextView, nextView === 'showcase' ? showcasePanel : sheetPanel)
    url.search = ''
    url.hash = ''
    window.history.pushState({ view: nextView }, '', url)
    setView(nextView)
    setComponentId(null)
    setCompositionsPage(false)
    setToolsPanel(null)
    if (nextView === 'foundations') {
      setFoundationPage('tokens')
      setFoundationTokensTab('overview')
    }
  }

  const openTool = (panel: ToolsPanel) => {
    const url = new URL(window.location.href)
    url.pathname = pathForTools(panel)
    url.search = ''
    url.hash = ''
    window.history.pushState({ view: 'tools', panel }, '', url)
    setView('tools')
    setComponentId(null)
    setToolsPanel(panel)
  }

  const returnToTools = () => {
    const url = new URL(window.location.href)
    url.pathname = pathForTools()
    url.search = ''
    url.hash = ''
    window.history.pushState({ view: 'tools' }, '', url)
    setView('tools')
    setToolsPanel(null)
  }

  const navigateToFoundationPage = (page: FoundationPage) => {
    const url = new URL(window.location.href)
    url.pathname = pathForFoundationPage(page)
    url.search = ''
    url.hash = ''
    window.history.pushState({ view: 'foundations', page }, '', url)
    setView('foundations')
    setComponentId(null)
    setToolsPanel(null)
    setFoundationPage(page)
    if (page === 'tokens') setFoundationTokensTab('overview')
  }

  const navigateToFoundationTokensTab = (tab: FoundationTokensTab) => {
    const url = new URL(window.location.href)
    url.pathname = pathForFoundationTokensTab(tab)
    url.search = ''
    url.hash = ''
    window.history.pushState({ view: 'foundations', page: 'tokens', tab }, '', url)
    setView('foundations')
    setComponentId(null)
    setToolsPanel(null)
    setFoundationPage('tokens')
    setFoundationTokensTab(tab)
  }

  const selectSheetPanel = (panel: SheetPanel) => {
    const url = new URL(window.location.href)
    url.pathname = pathForView('sheet', panel)
    url.search = ''
    url.hash = ''
    window.history.pushState({ view: 'sheet', panel }, '', url)
    setView('sheet')
    setComponentId(null)
    setSheetPanel(panel)
  }

  const navigateToComponent = (id: string | null) => {
    const nextComponentId = id && demosMap[id] ? id : null
    const url = new URL(window.location.href)
    url.pathname = pathForView('components', undefined, nextComponentId)
    url.search = ''
    url.hash = ''
    window.history.pushState({ view: 'components', component: nextComponentId }, '', url)
    setView('components')
    setComponentId(nextComponentId)
    setCompositionsPage(false)
  }

  const navigateToCompositions = () => {
    const url = new URL(window.location.href)
    url.pathname = pathForCompositions()
    url.search = ''
    url.hash = ''
    window.history.pushState({ view: 'components', page: 'compositions' }, '', url)
    setView('components')
    setComponentId(null)
    setCompositionsPage(true)
  }

  useEffect(() => {
    const syncViewFromUrl = () => {
      setView(readViewFromUrl())
      setComponentId(readComponentFromUrl())
      setCompositionsPage(readCompositionsPageFromUrl())
      setShowcasePanel(readShowcasePanelFromUrl())
      setSheetPanel(readSheetPanelFromUrl())
      setToolsPanel(readToolsPanelFromUrl())
      setFoundationPage(readFoundationPageFromUrl())
      setFoundationTokensTab(readFoundationTokensTabFromUrl())
    }
    window.addEventListener('popstate', syncViewFromUrl)
    return () => window.removeEventListener('popstate', syncViewFromUrl)
  }, [])

  useEffect(() => {
    if (!hasLegacyView()) return
    const url = new URL(window.location.href)
    const legacyView = readViewFromUrl()
    const legacyToolsPanel = readToolsPanelFromUrl()
    const legacyPanel = legacyView === 'showcase' ? readShowcasePanelFromUrl() : readSheetPanelFromUrl()
    url.pathname =
      legacyView === 'foundations' &&
      legacyView === readViewFromUrl() &&
      readFoundationTokensTabFromUrl() === 'all-tokens'
        ? pathForFoundationTokensTab('all-tokens')
        : legacyView === 'tools' && legacyToolsPanel
          ? pathForTools(legacyToolsPanel)
          : pathForView(legacyView, legacyPanel, readComponentFromUrl())
    url.search = ''
    url.hash = ''
    window.history.replaceState({ view: legacyView }, '', url)
  }, [])

  return {
    view,
    componentId,
    compositionsPage,
    showcasePanel,
    sheetPanel,
    toolsPanel,
    foundationPage,
    foundationTokensTab,
    navigateToView,
    selectSheetPanel,
    openTool,
    returnToTools,
    navigateToFoundationPage,
    navigateToFoundationTokensTab,
    navigateToComponent,
    navigateToCompositions
  }
}
