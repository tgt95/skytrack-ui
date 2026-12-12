import { HouseIcon, MapPinIcon } from '@phosphor-icons/react'
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset
} from '@/components/ui/sidebar'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

function SidebarLayoutPractice({ showTooltip }: { showTooltip: boolean }) {
  return (
    <SidebarProvider defaultOpen={false} className='relative h-24 min-h-0 w-full max-w-md overflow-hidden'>
      <Sidebar collapsible='icon' gapClassName='!h-full !min-h-0' containerClassName='!absolute !h-full'>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip={showTooltip ? 'Workspace overview' : undefined}>
                    <HouseIcon aria-hidden='true' />
                    {showTooltip ? <span>Workspace overview</span> : null}
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip={showTooltip ? 'Locations' : undefined}>
                    <MapPinIcon aria-hidden='true' />
                    {showTooltip ? <span>Locations</span> : null}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className='h-full min-h-0'>
        <p className='px-14 py-3'>Workspace overview</p>
      </SidebarInset>
    </SidebarProvider>
  )
}

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  sidebar: {
    Layout: [
      {
        recommended: <SidebarLayoutPractice showTooltip />,
        discouraged: <SidebarLayoutPractice showTooltip={false} />
      }
    ]
  }
}
