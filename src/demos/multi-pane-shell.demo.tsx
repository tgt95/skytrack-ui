import { useState, type CSSProperties } from 'react'
import {
  TrayIcon,
  PaperPlaneTiltIcon,
  ClockCounterClockwiseIcon,
  CheckCircleIcon,
  DotsThreeVerticalIcon,
  PaperclipIcon
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardHeading, CardTitle, CardToolbar } from '@/components/ui/card'
import { Search } from '@/components/ui/search'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge
} from '@/components/ui/sidebar'
import { PageHeader } from '@/components/ui/page-header'
import { ShellDemoBrand } from './shell-demo.shared'
import type { DemoMeta } from '@/workbench/shared/demo'

export function MultiPaneShellMock() {
  const [selectedFolder, setSelectedFolder] = useState('inbox')
  const [selectedTicketId, setSelectedTicketId] = useState('INV-2026-001')

  const folders = [
    { id: 'inbox', label: 'Open Invoices', count: '14', icon: TrayIcon },
    { id: 'review', label: 'Pending Review', count: '3', icon: ClockCounterClockwiseIcon },
    { id: 'sent', label: 'Dispatched', icon: PaperPlaneTiltIcon },
    { id: 'paid', label: 'Reconciled', icon: CheckCircleIcon }
  ]

  const items = [
    {
      id: 'INV-2026-001',
      title: 'Invoice #INV-2026-001 discrepancy',
      customer: 'Acme Corp',
      amount: '$18,500.00',
      status: 'Paid',
      statusType: 'success' as const,
      time: '12m ago',
      priority: 'High'
    },
    {
      id: 'INV-2026-002',
      title: 'Subscription renewal - Global license',
      customer: 'Globex Ltd',
      amount: '$42,000.00',
      status: 'Pending',
      statusType: 'warning' as const,
      time: '1h ago',
      priority: 'Urgent'
    },
    {
      id: 'INV-2026-003',
      title: 'Late fee dispute and tax calculation',
      customer: 'Initech Systems',
      amount: '$6,420.00',
      status: 'Under Audit',
      statusType: 'default' as const,
      variant: 'outline' as const,
      time: '3h ago',
      priority: 'Normal'
    }
  ]

  const activeItem = items.find((item) => item.id === selectedTicketId) ?? items[0]

  return (
    <div
      data-shell-demo-frame
      className='flex h-120 w-full flex-col overflow-hidden rounded-(--radius) border border-border bg-canvas text-foreground shadow-xs'
    >
      <header className='flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-3'>
        <div className='flex items-center gap-3'>
          <ShellDemoBrand name='Invoice Desk' />
        </div>
        <div className='w-80'>
          <Search placeholder='Search invoice #, customer ID, or tag...' />
        </div>
        <Avatar>
          <AvatarFallback>AS</AvatarFallback>
        </Avatar>
      </header>

      <SidebarProvider
        className='min-h-0 flex-1 overflow-hidden'
        style={{ '--sidebar-width': '16rem' } as CSSProperties}
      >
        <Sidebar collapsible='none'>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Queues</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {folders.map((folder) => {
                    const Icon = folder.icon
                    return (
                      <SidebarMenuItem key={folder.id}>
                        <SidebarMenuButton
                          isActive={selectedFolder === folder.id}
                          onClick={() => setSelectedFolder(folder.id)}
                        >
                          <Icon />
                          <span>{folder.label}</span>
                        </SidebarMenuButton>
                        {folder.count && <SidebarMenuBadge>{folder.count}</SidebarMenuBadge>}
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <section className='flex w-80 shrink-0 flex-col overflow-hidden border-r border-border'>
          <div className='flex shrink-0 items-center justify-between border-b border-border p-3'>
            <div className='text-xs sub-heading'>Items ({items.length})</div>
          </div>
          <ul className='m-0 flex-1 list-none divide-y divide-border overflow-y-auto p-0'>
            {items.map((item) => (
              <li key={item.id}>
                <Button
                  onClick={() => setSelectedTicketId(item.id)}
                  aria-pressed={selectedTicketId === item.id}
                  variant={selectedTicketId === item.id ? 'secondary' : 'ghost'}
                  className='h-auto w-full justify-start whitespace-normal text-left py-3'
                >
                  <div className='flex w-full min-w-0 flex-col items-stretch space-y-2'>
                    <div className='flex items-center justify-between gap-2 pb-2 border-b border-border'>
                      <div className='text-xs sub-heading'>{item.id}</div>
                      <div className='text-xs text-muted-foreground'>{item.time}</div>
                    </div>
                    <div className='flex w-full min-w-0 flex-col items-stretch gap-1'>
                      <div>{item.title}</div>
                      <div className='flex items-center justify-between gap-2'>
                        <div className='text-muted-foreground'>{item.customer}</div>
                        <Badge
                          count={item.status}
                          status={item.statusType}
                          variant={'variant' in item ? item.variant : undefined}
                        />
                      </div>
                    </div>
                  </div>
                </Button>
              </li>
            ))}
          </ul>
        </section>

        <SidebarInset className='min-h-0 overflow-y-auto'>
          <PageHeader
            className='sticky top-0 z-20'
            title={
              <span className='flex items-center gap-2'>
                {activeItem.title}
                <Badge
                  className='shrink-0'
                  count={activeItem.priority}
                  status={activeItem.priority === 'Urgent' ? 'error' : 'default'}
                  variant={activeItem.priority === 'Urgent' ? 'default' : 'outline'}
                />
              </span>
            }
            toolbar={
              <div className='flex items-center gap-2'>
                <Button variant='outline'>Approve</Button>
                <Button variant='ghost' size='icon' aria-label='More options'>
                  <DotsThreeVerticalIcon />
                </Button>
              </div>
            }
          >
            <p className='text-muted-foreground'>
              Account: <span className='font-medium text-foreground'>{activeItem.customer}</span> · Created{' '}
              {activeItem.time}
            </p>
          </PageHeader>

          <div className='grid gap-4 p-6'>
            <Card size='md'>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Invoice Summary</CardTitle>
                </CardHeading>
              </CardHeader>
              <CardContent className='grid grid-cols-2 gap-4'>
                <div>
                  <p className='text-muted-foreground'>Billed Amount</p>
                  <p className='text-xl font-semibold'>{activeItem.amount}</p>
                </div>
                <div>
                  <p className='text-muted-foreground'>Audit Status</p>
                  <Badge
                    count={activeItem.status}
                    status={activeItem.statusType}
                    variant={'variant' in activeItem ? activeItem.variant : undefined}
                  />
                </div>
                <dl className='col-span-2 m-0 grid gap-3 border-t border-border pt-4'>
                  <div>
                    <dt className='text-muted-foreground'>Tax ID</dt>
                    <dd className='m-0'>US-9482104-X</dd>
                  </div>
                  <div>
                    <dt className='text-muted-foreground'>Payment Terms</dt>
                    <dd className='m-0'>Net 30 (ACH)</dd>
                  </div>
                  <div>
                    <dt className='text-muted-foreground'>Billing Contact</dt>
                    <dd className='m-0'>billing@acme.com</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            <Card size='md'>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Line Items &amp; Billing</CardTitle>
                  <CardToolbar>
                    <Button variant='outline'>
                      <PaperclipIcon />
                      PDF Receipt
                    </Button>
                  </CardToolbar>
                </CardHeading>
              </CardHeader>
              <CardContent className='space-y-3'>
                <div className='flex justify-between border-b border-border py-3'>
                  <span>1. Enterprise Cloud Subscription (Annual)</span>
                  <span className='font-semibold'>$15,000.00</span>
                </div>
                <div className='flex justify-between border-b border-border py-3'>
                  <span>2. Premium Support Tier (24/7 Response)</span>
                  <span className='font-semibold'>$3,500.00</span>
                </div>
                <div className='flex justify-between font-semibold'>
                  <span>Total Reconciled</span>
                  <span>{activeItem.amount}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

export const demo: DemoMeta = {
  id: 'multi-pane-shell',
  title: 'Multi-Pane / Three-Column Shell',
  description:
    'Three-column master-detail layout enabling rapid triage, search, and deep inspection without page context loss.',
  group: 'UI shell',
  variants: [{ name: 'Default', render: () => <MultiPaneShellMock /> }]
}
