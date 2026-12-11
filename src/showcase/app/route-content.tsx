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
import { TabsPanel } from '@/components/ui/tabs'
import { VariantBlock, type DemoMeta } from '../demo'
import { Sheet } from '../sheet'
import { OverviewStyle } from '../overview-style'
import { OverviewDashboard } from '../overview-dashboard'
import { PatternsPage } from '../pattern-library'
import { ChangelogPage } from '../changelog'
import { ToolsPage } from '../tools'
import { TokenGuide } from '../tools/token-guide'
import { FoundationsPage } from '../foundations'
import { HomePage } from '../home-page'
import {
  ComponentGuidelineSheet,
  designerGuidelinesBySlug,
  designerPracticesBySlug,
  guidelinesBySlug
} from '../component-guidelines'
import { DesignerGuidelineSheet } from '../component-guidelines/designer-guideline-sheet'
import {
  GROUP_ORDER,
  demosMap,
  type Audience,
  type FoundationPage,
  type FoundationTokensTab,
  type ToolsPanel,
  type View
} from './registry'
import { ComponentsCatalog } from '../components-catalog'
import { TokenPicker } from '../token-picker'
import { PageBreadcrumbs } from './page-breadcrumbs'
import { ShowcaseGridFrame } from './showcase-grid-frame'
import { PageHeader } from './page-header'

type AppRouteContentProps = {
  view: View
  componentId: string | null
  toolsPanel: ToolsPanel | null
  foundationPage: FoundationPage
  foundationTokensTab: FoundationTokensTab
  audience: Audience
  query: string
  dark: boolean
  filtered: DemoMeta[]
  onNavigateToComponent: (id: string | null) => void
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
  toolsPanel,
  foundationPage,
  foundationTokensTab,
  audience,
  query,
  dark,
  filtered,
  onNavigateToComponent,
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
                  <SidebarMenuButton size='default' isActive={!componentId} onClick={() => onNavigateToComponent(null)}>
                    All components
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
              ) : undefined
            }
            title={componentId ? demosMap[componentId].title : 'All components'}
            description={
              componentId
                ? audience === 'designer'
                  ? (designerGuidelinesBySlug[componentId]?.description ?? demosMap[componentId].description)
                  : demosMap[componentId].description
                : 'Browse by category or search for a component to view its examples and guidance.'
            }
          />
          <ShowcaseGridFrame>
            <main className='min-w-0 flex-1'>
              <TabsPanel value='designer' className='min-w-0 outline-none'>
                {renderAudienceContent('designer')}
              </TabsPanel>
              <TabsPanel value='developer' className='min-w-0 outline-none'>
                {renderAudienceContent('developer')}
              </TabsPanel>
            </main>
          </ShowcaseGridFrame>
        </div>
      )}
      {view === 'pattern' && <PatternsPage query={query} audience={audience} onClearSearch={onClearSearch} />}
      {view === 'changelog' && <ChangelogPage />}
      {view === 'tools' && (
        <main className='flex min-w-0 min-h-0 flex-1 flex-col'>
          {toolsPanel === 'sheet' ? (
            <Sheet className='bg-canvas' onBackToTools={onBackToTools} />
          ) : toolsPanel === 'token-picker' ? (
            <TokenPicker onBackToTools={onBackToTools} />
          ) : toolsPanel === 'token-guide' ? (
            <TokenGuide onBack={onBackToTools} />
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
            <TabsPanel value='overview' className='min-w-0 outline-none bg-(--canvas)'>
              <div className='flex min-w-0 flex-1 flex-col'>
                <PageHeader
                  top={
                    <PageBreadcrumbs
                      items={[
                        { label: 'Home', href: '/', onClick: () => onNavigateToView('home') },
                        { label: 'Overview' }
                      ]}
                    />
                  }
                  title='Overview'
                />
                <ShowcaseGridFrame>
                  <main className='mx-auto w-full max-w-7xl px-8 py-10'>
                    <OverviewStyle />
                  </main>
                </ShowcaseGridFrame>
              </div>
            </TabsPanel>
            <TabsPanel value='dashboard' className='min-w-0 outline-none'>
              <div className='flex min-w-0 flex-1 flex-col'>
                <PageHeader
                  top={
                    <PageBreadcrumbs
                      items={[
                        { label: 'Home', href: '/', onClick: () => onNavigateToView('home') },
                        { label: 'Dashboard' }
                      ]}
                    />
                  }
                  title='Dashboard'
                />
                <ShowcaseGridFrame>
                  <main className='mx-auto w-full max-w-7xl px-8 py-10'>
                    <OverviewDashboard />
                  </main>
                </ShowcaseGridFrame>
              </div>
            </TabsPanel>
            <TabsPanel value='reference' className='min-w-0 outline-none bg-canvas'>
              <Sheet className='bg-canvas' onBackToTools={onBackToTools} />
            </TabsPanel>
          </div>
        )}
    </div>
  )
}
