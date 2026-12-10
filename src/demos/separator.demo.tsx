import { Separator } from '@/components/ui/separator'
import { PlusIcon, StarIcon } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider
} from '@/components/ui/sidebar'
import type { DemoMeta } from '@/showcase/demo'

const links = ['Home', 'Pricing', 'Blog', 'Support']

function SectionSeparatorPreview({ shadowPosition }: { shadowPosition: 'top' | 'bottom' }) {
  const workspaces = [
    { name: 'Tuan’s workspace', role: 'Admin' },
    { name: 'Survey operations', role: 'Member' },
    { name: 'Coastal mapping', role: 'Viewer' }
  ]

  return (
    <SidebarProvider className='relative min-h-0 w-full max-w-80 overflow-hidden'>
      <Sidebar
        collapsible='none'
        aria-label='Workspace navigation'
        className='!h-auto min-h-0 w-full max-w-80 border border-sidebar-border'
      >
        <SidebarContent className='gap-0 overflow-hidden'>
          <SidebarGroup>
            <SidebarGroupLabel className='text-xs sub-heading'>Starred</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <StarIcon aria-hidden='true' />
                    <span>Starred</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <Separator variant='section' shadowPosition={shadowPosition} className='border-sidebar-border' />
          <SidebarGroup>
            <div className='flex items-center gap-1'>
              <SidebarGroupLabel className='flex-1 text-xs sub-heading'>Workspaces</SidebarGroupLabel>
              <SidebarGroupAction aria-label='Add workspace'>
                <PlusIcon aria-hidden='true' />
              </SidebarGroupAction>
            </div>
            <SidebarGroupContent>
              <SidebarMenu>
                {workspaces.map((workspace, index) => (
                  <SidebarMenuItem key={workspace.name}>
                    {index > 0 && <Separator className='bg-sidebar-border' />}
                    <SidebarMenuButton>
                      <span>{workspace.name}</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge render={<Badge variant='outline' />}>{workspace.role}</SidebarMenuBadge>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}

export const demo: DemoMeta = {
  id: 'separator',
  title: 'Separator',
  description: 'A separator element accessible to screen readers.',
  group: 'Layout',
  variants: [
    {
      name: 'Vertical',
      render: () => (
        <div className='flex items-center gap-4 text-nowrap'>
          {links.map((l) => (
            <a key={l} href='#' className='text-sm text-foreground hover:underline underline-offset-2'>
              {l}
            </a>
          ))}
          <Separator orientation='vertical' className='h-4' />
          <a href='#' className='text-sm text-foreground hover:underline underline-offset-2'>
            Log in
          </a>
          <a href='#' className='text-sm text-foreground hover:underline underline-offset-2'>
            Sign up
          </a>
        </div>
      )
    },
    {
      name: 'Horizontal',
      render: () => (
        <div className='flex w-60 flex-col gap-4 text-sm'>
          <div>SkyTrack Pro</div>
          <Separator />
          <div>Cloud analytics</div>
        </div>
      )
    },
    {
      name: 'Section · top shadow',
      render: () => <SectionSeparatorPreview shadowPosition='top' />
    },
    {
      name: 'Section · bottom shadow',
      render: () => <SectionSeparatorPreview shadowPosition='bottom' />
    }
  ]
}
