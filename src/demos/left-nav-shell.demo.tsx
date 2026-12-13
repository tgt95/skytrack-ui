import { useState, type CSSProperties } from 'react'
import {
  HouseIcon,
  TrendUpIcon,
  UsersIcon,
  ReceiptIcon,
  GearSixIcon,
  BellIcon,
  QuestionIcon,
  PlusIcon,
  FunnelIcon,
  CheckCircleIcon,
  ClockIcon
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardHeading, CardTitle, CardToolbar } from '@/components/ui/card'
import { Search } from '@/components/ui/search'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
  SidebarTrigger
} from '@/components/ui/sidebar'
import { Meter, MeterTrack, MeterIndicator } from '@/components/ui/meter'
import { DataTable, type DataTableColumnDef } from '@/components/ui/data-table'
import { PageHeader } from '@/components/ui/page-header'
import { ShellDemoBrand } from './shell-demo.shared'
import type { DemoMeta } from '@/workbench/shared/demo'

type Deal = {
  name: string
  value: string
  stage: string
  status: 'warning' | 'default' | 'success'
  variant?: 'default' | 'outline'
}

const dealColumns: DataTableColumnDef<Deal>[] = [
  { accessorKey: 'name', header: 'Opportunity', cell: ({ row }) => row.original.name },
  { accessorKey: 'value', header: 'Value', cell: ({ row }) => row.original.value },
  {
    accessorKey: 'stage',
    header: 'Stage',
    cell: ({ row }) => <Badge count={row.original.stage} status={row.original.status} variant={row.original.variant} />
  }
]

export function LeftNavShellMock() {
  const [activeItem, setActiveItem] = useState('deals')

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: HouseIcon },
    { id: 'deals', label: 'Sales & Deals', icon: TrendUpIcon, count: '14' },
    { id: 'accounts', label: 'Accounts', icon: UsersIcon },
    { id: 'invoices', label: 'Invoices', icon: ReceiptIcon },
    { id: 'settings', label: 'Settings', icon: GearSixIcon }
  ]

  const deals: Deal[] = [
    { name: 'Acme Cloud Migration', value: '$120,000', stage: 'In Review', status: 'warning' },
    { name: 'Globex Security Rollout', value: '$85,000', stage: 'Negotiation', status: 'default' },
    { name: 'Stark Industries SLA', value: '$240,000', stage: 'Closed Won', status: 'success' },
    { name: 'Wayne Systems Expansion', value: '$60,000', stage: 'Proposal Sent', status: 'default', variant: 'outline' }
  ]

  const breadcrumbs = (
    <Breadcrumb>
      <BreadcrumbList>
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
  )

  return (
    <div
      data-shell-demo-frame
      className='flex h-120 w-full flex-col overflow-hidden rounded-(--radius) border border-border bg-canvas text-foreground shadow-xs'
    >
      <header className='flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-3'>
        <div className='flex items-center gap-3'>
          <ShellDemoBrand name='SkyTrack CRM' />
          <Badge count='Enterprise' variant='outline' />
        </div>
        <div className='w-80'>
          <Search placeholder='Search deals, accounts...' />
        </div>
        <div className='flex items-center gap-2'>
          <Button variant='ghost' size='icon' aria-label='Notifications'>
            <BellIcon />
          </Button>
          <Button variant='ghost' size='icon' aria-label='Help'>
            <QuestionIcon />
          </Button>
          <Avatar>
            <AvatarFallback>AV</AvatarFallback>
          </Avatar>
          <span>Alex Vance</span>
        </div>
      </header>

      <SidebarProvider
        className='relative min-h-0 flex-1 overflow-hidden'
        style={{ '--sidebar-width': '16rem' } as CSSProperties}
      >
        <Sidebar collapsible='icon' gapClassName='h-full' containerClassName='absolute inset-y-0 h-full'>
          <SidebarHeader>
            <SidebarTrigger />
            <span>Navigation</span>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton
                          isActive={activeItem === item.id}
                          onClick={() => setActiveItem(item.id)}
                          tooltip={item.label}
                        >
                          <Icon />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                        {item.count && <SidebarMenuBadge>{item.count}</SidebarMenuBadge>}
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <SidebarInset className='flex min-h-0 flex-1 flex-col overflow-hidden'>
          <PageHeader
            breadcrumbs={breadcrumbs}
            title='Active Deals'
            toolbar={
              <div className='flex items-center gap-2'>
                <Button variant='outline'>
                  <FunnelIcon />
                  Filter
                </Button>
                <Button>
                  <PlusIcon />
                  New Deal
                </Button>
              </div>
            }
          />

          <div className='grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-y-auto p-6 lg:grid-cols-3'>
            <Card size='md' className='min-h-0 overflow-hidden lg:col-span-2'>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Pipeline Opportunities</CardTitle>
                  <CardToolbar>Showing 4 of 14</CardToolbar>
                </CardHeading>
              </CardHeader>
              <CardContent>
                <DataTable
                  columns={dealColumns}
                  data={deals}
                  size='lg'
                  renderSearch={() => null}
                  renderColumnVisibility={() => null}
                  renderPagination={() => null}
                  showRowCount={false}
                />
              </CardContent>
            </Card>

            <Card size='md' className='justify-between'>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Quarter Target</CardTitle>
                  <CardToolbar>
                    <Badge count='84%' status='success' />
                  </CardToolbar>
                </CardHeading>
                <div>
                  <p className='text-2xl font-semibold'>$505,000</p>
                  <p className='text-muted-foreground'>Goal: $600,000 (18 days remaining)</p>
                </div>
              </CardHeader>
              <CardContent>
                <Meter value={84} aria-label='Quarter target progress'>
                  <MeterTrack>
                    <MeterIndicator />
                  </MeterTrack>
                </Meter>
              </CardContent>
              <Alert variant='success' role='status'>
                <CheckCircleIcon />
                <div>
                  <AlertTitle>Win Rate: 68.4%</AlertTitle>
                  <AlertDescription>+4.2% increase compared to last month</AlertDescription>
                </div>
              </Alert>
            </Card>
          </div>

          <footer className='flex h-10 shrink-0 items-center justify-between border-t border-border bg-card px-3'>
            <div className='flex items-center gap-2'>
              <Badge dot status='success' />
              Connected · US-East Gateway (24ms)
            </div>
            <div className='flex items-center gap-2'>
              <ClockIcon />
              Synced just now · v2026.4
            </div>
          </footer>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

export const demo: DemoMeta = {
  id: 'left-nav-shell',
  title: 'Left Navigation Shell',
  description: 'Fixed vertical left navigation optimized for deep enterprise CRM, ERP, and CMS hierarchies.',
  group: 'UI shell',
  variants: [{ name: 'Default', render: () => <LeftNavShellMock /> }]
}
