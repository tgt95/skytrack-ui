import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@/components/ui/sidebar'
import { TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import { VariantBlock, type DemoMeta } from '@/workbench/shared/demo'
import { Sheet } from '@/workbench/pages/sheet'
import { OverviewStyle } from '@/workbench/pages/overview/style'
import { OverviewDashboard } from '@/workbench/pages/overview/dashboard'
import { PatternsPage } from '@/workbench/pages/patterns'
import { ChangelogPage } from '@/workbench/pages/changelog'
import { ToolsPage } from '@/workbench/pages/tools'
import { TokenGuide } from '@/workbench/pages/tools/token-guide'
import { ComposerPage } from '@/workbench/pages/composer'
import { FoundationsPage } from '@/workbench/pages/foundations'
import { HomePage } from '@/workbench/pages/home'
import {
  ComponentGuidelineSheet,
  designerGuidelinesBySlug,
  designerPracticesBySlug,
  guidelinesBySlug
} from '@/workbench/pages/guidelines'
import { DesignerGuidelineSheet } from '@/workbench/pages/guidelines/designer-guideline-sheet'
import {
  GROUP_ORDER,
  demosMap,
  type Audience,
  type FoundationPage,
  type FoundationTokensTab,
  type ToolsPanel,
  type View
} from '@/workbench/shell/registry'
import { ComponentsCatalog } from '@/workbench/pages/catalog'
import { PageCompositions } from '@/workbench/pages/compositions'
import { TokenPicker } from '@/workbench/pages/tools/token-picker'
import { PageBreadcrumbs } from '@/workbench/shell/page-breadcrumbs'
import { GridFrame } from '@/workbench/shell/grid-frame'
import { PageHeader } from '@/workbench/shell/page-header'

type AppRouteContentProps = {
  view: View
  componentId: string | null
  compositionsPage: boolean
  toolsPanel: ToolsPanel | null
  foundationPage: FoundationPage
  foundationTokensTab: FoundationTokensTab
  audience: Audience
  query: string
  dark: boolean
  filtered: DemoMeta[]
  onNavigateToComponent: (id: string | null) => void
  onNavigateToCompositions: () => void
  onNavigateToView: (view: View) => void
  onNavigateToTool: (panel: ToolsPanel) => void
  onNavigateToFoundationPage: (page: FoundationPage) => void
  onNavigateToFoundationTokensTab: (tab: FoundationTokensTab) => void
  onBackToTools: () => void
  onClearSearch: () => void
  onOpenTokenPicker: () => void
}

export function AppRouteContent({
  view,
  componentId,
  compositionsPage,
  toolsPanel,
  foundationPage,
  foundationTokensTab,
  audience,
  query,
  dark,
  filtered,
  onNavigateToComponent,
  onNavigateToCompositions,
  onNavigateToView,
  onNavigateToTool,
  onNavigateToFoundationPage,
  onNavigateToFoundationTokensTab,
  onBackToTools,
  onClearSearch,
  onOpenTokenPicker
}: AppRouteContentProps) {
  const renderAudienceContent = (selectedAudience: Audience) => {
    if (view === 'components') {
      if (!componentId) {
        return <ComponentsCatalog filtered={filtered} onSelectComponent={onNavigateToComponent} />
      }

      const demo = demosMap[componentId]
      const developerGuideline = guidelinesBySlug[demo.id]
      const designerGuideline = designerGuidelinesBySlug[demo.id]

      return (
        <div className='mx-auto w-full max-w-7xl px-6 sm:px-8'>
          {selectedAudience === 'designer' && designerGuideline ? (
            <DesignerGuidelineSheet
              guideline={designerGuideline}
              demo={demo}
              allDemos={demosMap}
              practices={designerPracticesBySlug[demo.id]}
            />
          ) : developerGuideline ? (
            <ComponentGuidelineSheet guideline={developerGuideline} demo={demo} allDemos={demosMap} />
          ) : (
            <div className='grid gap-4'>
              {demo.variants.map((variant) => (
                <VariantBlock key={variant.name} name={variant.name}>
                  {variant.render()}
                </VariantBlock>
              ))}
            </div>
          )}
        </div>
      )
    }

    if (view === 'changelog') return <ChangelogPage />
    return null
  }

  return (
    <div className='flex min-h-0 flex-1'>
      {view === 'home' && <HomePage dark={dark} onNavigate={onNavigateToView} />}
      {view === 'foundations' && (
        <FoundationsPage
          activePage={foundationPage}
          activeTokensTab={foundationTokensTab}
          onSelectPage={onNavigateToFoundationPage}
          onSelectTokensTab={onNavigateToFoundationTokensTab}
          onOpenTokenPicker={onOpenTokenPicker}
        />
      )}
      {view === 'components' && (
        <Sidebar
          data-showcase-sidebar
          collapsible='offcanvas'
          className='bg-card'
          gapClassName='h-[calc(100svh-3.5rem)]'
          containerClassName='top-14 h-[calc(100svh-3.5rem)]'
        >
          <SidebarContent>
            <SidebarGroup>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    size='default'
                    isActive={!componentId && !compositionsPage}
                    onClick={() => onNavigateToComponent(null)}
                  >
                    All components
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton size='default' isActive={compositionsPage} onClick={onNavigateToCompositions}>
                    Compositions
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
            {GROUP_ORDER.map((group) => {
              const items = filtered.filter((demo) => demo.group === group)
              if (!items.length) return null
              return (
                <SidebarGroup key={group}>
                  <SidebarGroupLabel size='default'>{group}</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {items.map((demo) => (
                        <SidebarMenuItem key={demo.id}>
                          <SidebarMenuButton
                            size='default'
                            isActive={componentId === demo.id}
                            onClick={() => onNavigateToComponent(demo.id)}
                          >
                            <span className='min-w-0 truncate'>{demo.title}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              )
            })}
          </SidebarContent>
        </Sidebar>
      )}
      {view === 'components' && (
        <div className='flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto'>
          <PageHeader
            top={
              componentId ? (
                <PageBreadcrumbs
                  items={[
                    { label: 'Components', href: '/components', onClick: () => onNavigateToComponent(null) },
                    { label: demosMap[componentId].title }
                  ]}
                />
              ) : compositionsPage ? (
                <PageBreadcrumbs
                  items={[
                    { label: 'Components', href: '/components', onClick: () => onNavigateToComponent(null) },
                    { label: 'Page compositions' }
                  ]}
                />
              ) : undefined
            }
            title={
              componentId ? demosMap[componentId].title : compositionsPage ? 'Page compositions' : 'All components'
            }
            description={
              compositionsPage
                ? 'Reusable page sections built with SkyTrack UI components.'
                : componentId
                  ? audience === 'designer'
                    ? (designerGuidelinesBySlug[componentId]?.description ?? demosMap[componentId].description)
                    : demosMap[componentId].description
                  : 'Browse by category or search for a component to view its examples and guidance.'
            }
          />
          <GridFrame>
            <main className={`min-w-0 flex-1 pb-24 ${compositionsPage ? 'bg-background' : ''}`}>
              {compositionsPage ? (
                <PageCompositions />
              ) : (
                <>
                  <TabsPanel value='designer' className='min-w-0 outline-none'>
                    {renderAudienceContent('designer')}
                  </TabsPanel>
                  <TabsPanel value='developer' className='min-w-0 outline-none'>
                    {renderAudienceContent('developer')}
                  </TabsPanel>
                </>
              )}
            </main>
          </GridFrame>
        </div>
      )}
      {view === 'pattern' && <PatternsPage query={query} audience={audience} onClearSearch={onClearSearch} />}
      {view === 'changelog' && <ChangelogPage />}
      {view === 'tools' && (
        <main className='flex min-w-0 min-h-0 flex-1 flex-col'>
          {toolsPanel === 'sheet' ? (
            <Sheet onBackToTools={onBackToTools} />
          ) : toolsPanel === 'token-picker' ? (
            <TokenPicker onBackToTools={onBackToTools} />
          ) : toolsPanel === 'token-guide' ? (
            <TokenGuide onBack={onBackToTools} />
          ) : toolsPanel === 'composer' ? (
            <ComposerPage onBackToTools={onBackToTools} />
          ) : (
            <ToolsPage onOpenTool={onNavigateToTool} />
          )}
        </main>
      )}
      {view !== 'components' &&
        view !== 'pattern' &&
        view !== 'foundations' &&
        view !== 'home' &&
        view !== 'tools' &&
        view !== 'changelog' && (
          <div className='flex min-w-0 flex-1 flex-col'>
            <PageHeader
              top={
                <PageBreadcrumbs
                  items={[{ label: 'Home', href: '/', onClick: () => onNavigateToView('home') }, { label: 'Showcase' }]}
                />
              }
              title='Showcase'
            >
              <TabsList variant='line' aria-label='Showcase style' className='border-b-0'>
                <TabsTab value='overview'>Style 1</TabsTab>
                <TabsTab value='dashboard'>Style 2</TabsTab>
              </TabsList>
            </PageHeader>
            <TabsPanel value='overview' className='min-w-0 outline-none bg-(--canvas)'>
              <GridFrame>
                <main className='mx-auto w-full max-w-7xl px-8 py-10'>
                  <OverviewStyle />
                </main>
              </GridFrame>
            </TabsPanel>
            <TabsPanel value='dashboard' className='min-w-0 outline-none bg-canvas'>
              <GridFrame>
                <main className='mx-auto w-full max-w-7xl px-8 py-10'>
                  <OverviewDashboard />
                </main>
              </GridFrame>
            </TabsPanel>
            <TabsPanel value='reference' className='min-w-0 outline-none bg-canvas'>
              <Sheet className='bg-canvas' onBackToTools={onBackToTools} />
            </TabsPanel>
          </div>
        )}
    </div>
  )
}
