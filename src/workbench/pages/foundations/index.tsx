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
import type { FoundationPage, FoundationTokensTab } from '@/workbench/shell/registry'
import { ColorPage } from './color'
import { TokensPage } from './tokens'
import { TypographyPage } from './typography'

const FOUNDATION_PAGES: { id: FoundationPage; label: string }[] = [
  { id: 'tokens', label: 'Tokens' },
  { id: 'color', label: 'Color' },
  { id: 'typography', label: 'Typography' }
]

export function FoundationsPage({
  activePage,
  activeTokensTab,
  onSelectPage,
  onSelectTokensTab,
  onOpenTokenPicker
}: {
  activePage: FoundationPage
  activeTokensTab: FoundationTokensTab
  onSelectPage: (page: FoundationPage) => void
  onSelectTokensTab: (tab: FoundationTokensTab) => void
  onOpenTokenPicker: () => void
}) {
  return (
    <div className='flex min-h-0 min-w-0 flex-1'>
      <Sidebar
        data-showcase-sidebar
        collapsible='offcanvas'
        className='bg-card'
        gapClassName='h-[calc(100svh-3.5rem)]'
        containerClassName='top-14 h-[calc(100svh-3.5rem)]'
      >
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel size='default'>Foundations</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {FOUNDATION_PAGES.map((page) => (
                  <SidebarMenuItem key={page.id}>
                    <SidebarMenuButton
                      size='default'
                      isActive={activePage === page.id}
                      onClick={() => onSelectPage(page.id)}
                    >
                      {page.label}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      <main className='min-w-0 flex-1 overflow-y-auto'>
        {activePage === 'tokens' && (
          <TokensPage
            activeTab={activeTokensTab}
            onSelectTab={onSelectTokensTab}
            onOpenColorPage={() => onSelectPage('color')}
            onOpenTokenPicker={onOpenTokenPicker}
          />
        )}
        {activePage === 'color' && (
          <ColorPage
            onOpenTokensPage={() => {
              onSelectPage('tokens')
              onSelectTokensTab('overview')
            }}
          />
        )}
        {activePage === 'typography' && <TypographyPage />}
      </main>
    </div>
  )
}
