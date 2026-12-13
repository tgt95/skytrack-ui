import { HouseIcon, UsersIcon, GearSixIcon, SquaresFourIcon } from '@phosphor-icons/react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarInset
} from '@/components/ui/sidebar'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

function GroupedNavigation() {
  return (
    <SidebarProvider className='relative h-32 min-h-0 w-full overflow-hidden' defaultOpen>
      <Sidebar collapsible='none' className='w-36 text-xs'>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>
                    <HouseIcon />
                    <span>Overview</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <UsersIcon />
                    <span>Accounts</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>System</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <GearSixIcon />
                    <span>Settings</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className='min-w-0 p-3'>
        <div className='flex items-center gap-1 text-xs text-muted-foreground'>
          <SquaresFourIcon /> Workspace menu
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

function FlatNavigation() {
  return (
    <SidebarProvider className='relative h-32 min-h-0 w-full overflow-hidden' defaultOpen>
      <Sidebar collapsible='none' className='w-36 text-xs'>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {['Overview', 'Accounts', 'Settings', 'Reports', 'Billing', 'Users'].map((label) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton>
                      <SquaresFourIcon />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className='min-w-0 p-3'>
        <div className='text-xs text-muted-foreground'>Unsorted destinations</div>
      </SidebarInset>
    </SidebarProvider>
  )
}

function PersistentBreadcrumbs() {
  return (
    <div className='flex h-10 w-full items-center border-b border-border px-3'>
      <Breadcrumb>
        <BreadcrumbList className='text-xs'>
          <BreadcrumbItem>
            <BreadcrumbLink href='#'>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href='#'>Sales</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Active Deals</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  )
}

function MissingBreadcrumbs() {
  return (
    <div className='flex h-10 w-full items-center border-b border-border px-3 text-xs text-muted-foreground'>
      Active Deal
    </div>
  )
}

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'left-nav-shell': {
    Behavior: [
      { recommended: <GroupedNavigation />, discouraged: <FlatNavigation /> },
      { recommended: <PersistentBreadcrumbs />, discouraged: <MissingBreadcrumbs /> }
    ]
  }
}
