import { useState, type CSSProperties } from 'react'
import {
  CloudIcon,
  TerminalWindowIcon,
  QuestionIcon,
  BellIcon,
  CpuIcon,
  HardDrivesIcon,
  ShareNetworkIcon,
  ShieldCheckIcon,
  PlusIcon,
  ArrowClockwiseIcon
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardHeading, CardTitle, CardToolbar } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge
} from '@/components/ui/sidebar'
import { Tabs, TabsList, TabsTab } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { DataTable, type DataTableColumnDef } from '@/components/ui/data-table'
import { PageHeader } from '@/components/ui/page-header'
import type { DemoMeta } from '@/workbench/shared/demo'

type VM = {
  id: string
  name: string
  zone: string
  type: string
  ip: string
  state: 'Running' | 'Stopped'
}

export function CombinedShellMock() {
  const [selectedModule, setSelectedModule] = useState('compute')
  const [selectedNav, setSelectedNav] = useState('vms')
  const [, setSelectedVm] = useState('api-prod-01')

  const modules = [
    { id: 'compute', label: 'Compute Engine' },
    { id: 'storage', label: 'Cloud Storage' },
    { id: 'network', label: 'Virtual Networks' },
    { id: 'security', label: 'IAM & Security' }
  ]

  const computeNav = [
    { id: 'vms', label: 'Virtual Machines', count: '3', icon: CpuIcon },
    { id: 'disks', label: 'Disks & Volumes', icon: HardDrivesIcon },
    { id: 'load-balancers', label: 'Load Balancers', icon: ShareNetworkIcon },
    { id: 'security-groups', label: 'Security Groups', icon: ShieldCheckIcon }
  ]

  const vms: VM[] = [
    {
      id: 'api-prod-01',
      name: 'api-prod-01',
      zone: 'us-east-1a',
      type: 'c6g.xlarge',
      ip: '54.210.12.8',
      state: 'Running'
    },
    {
      id: 'worker-pool-04',
      name: 'worker-pool-04',
      zone: 'us-east-1b',
      type: 'm6i.large',
      ip: '54.210.14.90',
      state: 'Running'
    },
    {
      id: 'db-replica-02',
      name: 'db-replica-02',
      zone: 'us-east-1c',
      type: 'r6g.2xlarge',
      ip: '10.0.4.15',
      state: 'Stopped'
    }
  ]

  const vmColumns: DataTableColumnDef<VM>[] = [
    {
      accessorKey: 'name',
      header: 'Name',
      cell: ({ row }) => (
        <button type='button' className='hover:underline cursor-pointer' onClick={() => setSelectedVm(row.original.id)}>
          {row.original.name}
        </button>
      )
    },
    {
      accessorKey: 'zone',
      header: 'Zone',
      cell: ({ row }) => <>{row.original.zone}</>
    },
    {
      accessorKey: 'state',
      header: 'State',
      cell: ({ row }) => (
        <div className='flex items-center gap-1.5'>
          <Badge dot status={row.original.state === 'Running' ? 'success' : 'default'} />
          <span>{row.original.state}</span>
        </div>
      )
    },
    {
      accessorKey: 'ip',
      header: 'Public IP',
      cell: ({ row }) => <>{row.original.ip}</>
    }
  ]

  return (
    <div className='flex h-120 w-full flex-col overflow-hidden rounded-(--radius) border border-border bg-canvas text-foreground shadow-xs'>
      {/* 1. Global Strategic Topbar with App/Module Switcher */}
      <header className='flex shrink-0 items-center justify-between border-b border-border bg-card px-3 h-14'>
        <div className='flex items-center gap-3'>
          <div className='flex items-center gap-1.5'>
            <div className='flex size-8 items-center justify-center rounded-[12px] bg-info/10 text-info'>
              <CloudIcon className='size-4' weight='duotone' />
            </div>
            <span className='h4'>SkyCloud</span>
          </div>

          <Separator orientation='vertical' className='h-auto self-stretch' />

          <div className='hidden md:block'>
            <Tabs value={selectedModule} onValueChange={setSelectedModule} className='w-auto'>
              <TabsList variant='pill'>
                {modules.map((m) => (
                  <TabsTab key={m.id} value={m.id}>
                    {m.label}
                  </TabsTab>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Global Tools */}
        <div className='flex items-center gap-2'>
          {/* <div flex items-center gap-1 rounded-(--radius) border border-border px-2 py-1 text-[11px] text-muted-foreground'> */}
          <Badge status='default' count='us-east-1' />
          <div className='flex items-center gap-1'>
            <Button size='icon' variant='ghost' title='Cloud Shell' aria-label='Cloud Shell'>
              <TerminalWindowIcon />
            </Button>
            <Button size='icon' variant='ghost' title='Documentation' aria-label='Documentation'>
              <QuestionIcon />
            </Button>
            <Button size='icon' variant='ghost' title='Alerts' aria-label='Alerts'>
              <BellIcon />
            </Button>
          </div>
          <Avatar>
            <AvatarImage src='/images/avatars/Male/3.jpg' alt='' />
            <AvatarFallback>J</AvatarFallback>
          </Avatar>
        </div>
      </header>

      {/* 2. Lower Body: In-flow Contextual SubNav + Workspace & Detail Panel */}
      <SidebarProvider className='min-h-0 h-full overflow-auto' style={{ '--sidebar-width': '16rem' } as CSSProperties}>
        {/* Left SubNav for Active Module */}
        <Sidebar collapsible='none'>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Compute Services</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {computeNav.map((item) => {
                    const Icon = item.icon
                    const isCurrent = selectedNav === item.id
                    return (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton isActive={isCurrent} onClick={() => setSelectedNav(item.id)}>
                          <Icon />
                          <span>{item.label}</span>
                          {item.count && <SidebarMenuBadge>{item.count}</SidebarMenuBadge>}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        {/* Main Contextual Workspace Area */}
        <div className='flex flex-col w-full min-h-0 h-full'>
          {/* Workspace Action Header */}
          <PageHeader
            title={
              <span className='flex items-center gap-2'>
                Instances
                <Badge count='3 registered' variant='outline' />
              </span>
            }
            toolbar={
              <div className='flex items-center gap-2'>
                <Button variant='outline'>
                  <ArrowClockwiseIcon />
                  Refresh
                </Button>
                <Button>
                  <PlusIcon />
                  Launch Instance
                </Button>
              </div>
            }
          />

          {/* 2-Panel Layout: Instances Grid + Contextual Detail Panel */}
          <div className='grid grid-cols-1 gap-3 p-6'>
            {/* Left: Instances Data Table */}
            <Card size='md' className='col-span-2'>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Virtual Machines</CardTitle>
                  <CardToolbar>
                    <Badge count={`${vms.length} registered`} variant='outline' />
                  </CardToolbar>
                </CardHeading>
              </CardHeader>
              <CardContent>
                <DataTable
                  size='lg'
                  columns={vmColumns}
                  data={vms}
                  renderSearch={() => null}
                  renderColumnVisibility={() => null}
                  renderPagination={() => null}
                  showRowCount={false}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </SidebarProvider>
    </div>
  )
}

export const demo: DemoMeta = {
  id: 'combined-shell',
  title: 'Combined / Hybrid Shell',
  description:
    'Hybrid top-and-left shell separating macro strategic suite switcher from module-level tactical navigation.',
  group: 'UI shell',
  variants: [
    {
      name: 'Default',
      render: () => <CombinedShellMock />
    }
  ]
}
