import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { SidebarProvider } from '@/components/ui/sidebar'
import { Tabs } from '@/components/ui/tabs'
import { resetDocumentScroll } from '@/lib/dom/reset-document-scroll'
import { AppCommandPalette } from '@/workbench/shell/command-palette'
import { AppHeader } from '@/workbench/shell/app-header'
import { AppRouteContent } from './route-content'
import { demos, type Audience } from '@/workbench/shell/registry'
import { useWorkbenchNavigation } from './use-workbench-navigation'

export function App() {
  const navigation = useWorkbenchNavigation()
  const [activeShowcasePanel, setActiveShowcasePanel] = useState(navigation.showcasePanel)
  const [dark, setDark] = useState(() => localStorage.getItem('skytrack-ui-theme') === 'dark')
  const [query, setQuery] = useState('')
  const [audience, setAudience] = useState<Audience>('designer')
  const [commandOpen, setCommandOpen] = useState(false)
  const [commandQuery, setCommandQuery] = useState('')

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return normalizedQuery
      ? demos.filter(
          (demo) =>
            demo.title.toLowerCase().includes(normalizedQuery) ||
            demo.id.toLowerCase().includes(normalizedQuery) ||
            demo.description.toLowerCase().includes(normalizedQuery)
        )
      : demos
  }, [query])

  const openSearchDialog = () => {
    setCommandQuery('')
    setCommandOpen(true)
  }

  useEffect(() => {
    const handleSearchShortcut = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return
      event.preventDefault()
      openSearchDialog()
    }
    window.addEventListener('keydown', handleSearchShortcut)
    return () => window.removeEventListener('keydown', handleSearchShortcut)
  }, [])

  useEffect(() => {
    document.body.dataset.showcaseView =
      navigation.view === 'showcase'
        ? activeShowcasePanel === 'overview'
          ? 'style-overview'
          : 'dashboard'
        : navigation.view
    return () => {
      delete document.body.dataset.showcaseView
    }
  }, [navigation.view, activeShowcasePanel])

  useLayoutEffect(resetDocumentScroll, [
    navigation.view,
    navigation.componentId,
    navigation.compositionsPage,
    activeShowcasePanel,
    navigation.sheetPanel
  ])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('skytrack-ui-theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <SidebarProvider className='min-h-screen w-full flex-col bg-background'>
      <Tabs
        value={
          navigation.view === 'showcase'
            ? activeShowcasePanel
            : navigation.view === 'sheet'
              ? navigation.sheetPanel
              : audience
        }
        onValueChange={(value) => {
          if (value === 'overview' || value === 'dashboard') setActiveShowcasePanel(value)
          else if (value === 'reference') navigation.selectSheetPanel(value)
          else setAudience(value as Audience)
        }}
        className='min-h-screen w-full min-w-0 flex-1 gap-0'
      >
        <AppHeader
          view={navigation.view}
          componentId={navigation.componentId}
          query={query}
          onQueryChange={setQuery}
          onClearQuery={() => setQuery('')}
          onNavigate={navigation.navigateToView}
          onOpenSearch={openSearchDialog}
          dark={dark}
          onToggleTheme={() => setDark((current) => !current)}
        />
        <AppRouteContent
          view={navigation.view}
          componentId={navigation.componentId}
          compositionsPage={navigation.compositionsPage}
          toolsPanel={navigation.toolsPanel}
          foundationPage={navigation.foundationPage}
          foundationTokensTab={navigation.foundationTokensTab}
          audience={audience}
          query={query}
          dark={dark}
          filtered={filtered}
          onNavigateToComponent={navigation.navigateToComponent}
          onNavigateToCompositions={navigation.navigateToCompositions}
          onNavigateToView={navigation.navigateToView}
          onNavigateToTool={navigation.openTool}
          onNavigateToFoundationPage={navigation.navigateToFoundationPage}
          onNavigateToFoundationTokensTab={navigation.navigateToFoundationTokensTab}
          onBackToTools={navigation.returnToTools}
          onClearSearch={() => setQuery('')}
          onOpenTokenPicker={() => navigation.openTool('token-picker')}
        />
      </Tabs>
      <AppCommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        query={commandQuery}
        onQueryChange={setCommandQuery}
        onClearComponentFilter={() => setQuery('')}
        onNavigateToComponent={navigation.navigateToComponent}
        onNavigateToTool={navigation.openTool}
        onNavigateToFoundationTokensTab={navigation.navigateToFoundationTokensTab}
      />
    </SidebarProvider>
  )
}
