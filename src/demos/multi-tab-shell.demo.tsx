import { useState, type CSSProperties } from 'react'
import {
  HouseIcon,
  XIcon,
  PlusIcon,
  FileTextIcon,
  PackageIcon,
  TruckIcon,
  CurrencyDollarIcon,
  PencilSimpleIcon,
  ProhibitIcon,
  ReceiptIcon
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardHeading, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton
} from '@/components/ui/sidebar'
import { Tabs, TabsList, TabsTab } from '@/components/ui/tabs'
import { PageHeader } from '@/components/ui/page-header'
import { ShellDemoBrand } from './shell-demo.shared'
import type { DemoMeta } from '@/workbench/shared/demo'

export function MultiTabShellMock() {
  const [activeTabId, setActiveTabId] = useState('order-9912')
  const [activeSubNav, setActiveSubNav] = useState('overview')
  const [tabs, setTabs] = useState([
    { id: 'home', label: 'Dashboard', icon: HouseIcon, closable: false },
    { id: 'cust-8839', label: 'Cust #8839 (Stark)', closable: true },
    { id: 'order-9912', label: 'Order #9912 (Acme)', closable: true }
  ])

  const subNavs = [
    { id: 'overview', label: 'Order Overview', icon: FileTextIcon },
    { id: 'items', label: 'Line Items (8)', icon: PackageIcon },
    { id: 'shipping', label: 'Fulfillment & Freight', icon: TruckIcon },
    { id: 'billing', label: 'Invoice & Escrow', icon: CurrencyDollarIcon }
  ]

  const closeTab = (id: string) => {
    const filtered = tabs.filter((tab) => tab.id !== id)
    setTabs(filtered)
    if (activeTabId === id && filtered.length > 0) setActiveTabId(filtered[filtered.length - 1].id)
  }

  const activeTab = tabs.find((tab) => tab.id === activeTabId)

  return (
    <div
      data-shell-demo-frame
      className='flex h-120 w-full flex-col overflow-hidden rounded-(--radius) border border-border bg-canvas text-foreground shadow-xs'
    >
      <header className='flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-3'>
        <div className='flex items-center gap-3'>
          <ShellDemoBrand name='Core Banking & ERP' />
          <Badge count='PROD-CLUSTER' status='success' />
        </div>
        <div className='flex items-center gap-3'>
          <span className='text-muted-foreground'>Entity: North America HQ</span>
          <Avatar>
            <AvatarFallback>OP</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <div className='flex shrink-0 items-center gap-2 overflow-x-auto border-b border-border bg-card px-3'>
        <Tabs value={activeTabId} onValueChange={(value) => setActiveTabId(String(value))}>
          <TabsList variant='filled' showIndicator={false}>
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <TabsTab key={tab.id} value={tab.id}>
                  {Icon && <Icon />}
                  {tab.label}
                </TabsTab>
              )
            })}
          </TabsList>
        </Tabs>
        {activeTab?.closable && (
          <Button
            variant='ghost'
            size='icon'
            onClick={() => closeTab(activeTabId)}
            aria-label={`Close ${activeTab.label}`}
          >
            <XIcon />
          </Button>
        )}
        <Button
          variant='ghost'
          size='icon'
          onClick={() => {
            const nextId = `order-${Math.floor(1000 + Math.random() * 9000)}`
            setTabs([...tabs, { id: nextId, label: `Order #${nextId.slice(6)}`, closable: true }])
            setActiveTabId(nextId)
          }}
          aria-label='Open new tab'
        >
          <PlusIcon />
        </Button>
      </div>

      <SidebarProvider
        className='min-h-0 flex-1 overflow-hidden'
        style={{ '--sidebar-width': '16rem' } as CSSProperties}
      >
        <Sidebar collapsible='none'>
          <SidebarHeader>
            <span>Record Sections</span>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {subNavs.map((sub) => {
                    const Icon = sub.icon
                    return (
                      <SidebarMenuItem key={sub.id}>
                        <SidebarMenuButton isActive={activeSubNav === sub.id} onClick={() => setActiveSubNav(sub.id)}>
                          <Icon />
                          <span>{sub.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <SidebarInset className='min-h-0 overflow-y-auto'>
          <PageHeader
            className='sticky top-0 z-20'
            title={
              <span className='flex items-center gap-2'>
                Order #9912 Details
                <Badge count='Processing' status='default' />
              </span>
            }
            toolbar={
              <div className='flex items-center gap-2'>
                <Button variant='outline'>
                  <PencilSimpleIcon />
                  Edit Order
                </Button>
                <Button variant='destructive'>
                  <ProhibitIcon />
                  Cancel
                </Button>
                <Button>
                  <ReceiptIcon />
                  Generate Invoice
                </Button>
              </div>
            }
          >
            <div className='flex items-center gap-4 text-muted-foreground'>
              <span>
                Customer: <strong className='text-foreground'>Acme Corp</strong>
              </span>
              <span>
                Order Total: <strong className='text-foreground'>$45,000.00 USD</strong>
              </span>
            </div>
          </PageHeader>

          <div className='grid grid-cols-1 gap-4 p-6 sm:grid-cols-2'>
            <Card size='md'>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Fulfillment Information</CardTitle>
                </CardHeading>
              </CardHeader>
              <CardContent className='space-y-3'>
                <div>Carrier: FedEx Freight Express</div>
                <div>Tracking Number: 7849-2910-4491</div>
                <div>Estimated Delivery: Nov 14, 2026</div>
              </CardContent>
            </Card>
            <Card size='md'>
              <CardHeader>
                <CardHeading>
                  <CardTitle>Financial Terms</CardTitle>
                </CardHeading>
              </CardHeader>
              <CardContent className='space-y-3'>
                <div>Payment Method: Wire Transfer (Net 30)</div>
                <div>Escrow ID: ESC-2026-99120</div>
                <div>Ledger Account: 1010-Accounts-Receivable</div>
              </CardContent>
            </Card>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

export const demo: DemoMeta = {
  id: 'multi-tab-shell',
  title: 'Multi-Tabbed Shell',
  description:
    'In-app tabbed workspace supporting intensive multitasking across multiple documents without state loss.',
  group: 'UI shell',
  variants: [{ name: 'Default', render: () => <MultiTabShellMock /> }]
}
