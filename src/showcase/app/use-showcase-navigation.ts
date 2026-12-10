import { useEffect, useState } from 'react'
import {
  demosMap,
  hasLegacyView,
  pathForView,
  readComponentFromUrl,
  readShowcasePanelFromUrl,
  readSheetPanelFromUrl,
  readToolsPanelFromUrl,
  readViewFromUrl,
  pathForTools,
  type ShowcasePanel,
  type SheetPanel,
  type ToolsPanel,
  type View
} from './registry'

export function useShowcaseNavigation() {
  const [view, setView] = useState<View>(readViewFromUrl)
  const [componentId, setComponentId] = useState<string | null>(readComponentFromUrl)
  const [showcasePanel, setShowcasePanel] = useState<ShowcasePanel>(readShowcasePanelFromUrl)
  const [sheetPanel, setSheetPanel] = useState<SheetPanel>(readSheetPanelFromUrl)
  const [toolsPanel, setToolsPanel] = useState<ToolsPanel | null>(readToolsPanelFromUrl)

  const navigateToView = (nextView: View) => {
    const url = new URL(window.location.href)
    url.pathname = pathForView(nextView, nextView === 'showcase' ? showcasePanel : sheetPanel)
    url.search = ''
    url.hash = ''
    window.history.pushState({ view: nextView }, '', url)
    setView(nextView)
    setComponentId(null)
    setToolsPanel(null)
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

  const selectShowcasePanel = (panel: ShowcasePanel) => {
    const url = new URL(window.location.href)
    url.pathname = pathForView('showcase', panel)
    url.search = ''
    url.hash = ''
    window.history.pushState({ view: 'showcase', panel }, '', url)
    setView('showcase')
    setComponentId(null)
    setShowcasePanel(panel)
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
  }

  useEffect(() => {
    const syncViewFromUrl = () => {
      setView(readViewFromUrl())
      setComponentId(readComponentFromUrl())
      setShowcasePanel(readShowcasePanelFromUrl())
      setSheetPanel(readSheetPanelFromUrl())
      setToolsPanel(readToolsPanelFromUrl())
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
      legacyView === 'tools' && legacyToolsPanel
        ? pathForTools(legacyToolsPanel)
        : pathForView(legacyView, legacyPanel, readComponentFromUrl())
    url.search = ''
    url.hash = ''
    window.history.replaceState({ view: legacyView }, '', url)
  }, [])

  return {
    view,
    componentId,
    showcasePanel,
    sheetPanel,
    toolsPanel,
    navigateToView,
    selectShowcasePanel,
    selectSheetPanel,
    openTool,
    returnToTools,
    navigateToComponent
  }
}
