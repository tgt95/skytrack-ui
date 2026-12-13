import { useState } from 'react'
import { DownloadSimpleIcon, FunnelIcon, BellIcon, CalendarBlankIcon, ArrowUpRightIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardHeading, CardTitle, CardToolbar } from '@/components/ui/card'
import { Search } from '@/components/ui/search'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { Tabs, TabsList, TabsTab } from '@/components/ui/tabs'
import { DataTable, type DataTableColumnDef } from '@/components/ui/data-table'
import { PageHeader } from '@/components/ui/page-header'
import { ShellDemoBrand } from './shell-demo.shared'
import type { DemoMeta } from '@/workbench/shared/demo'

type Segment = {
  segment: string
  target: string
  actual: string
  progress: string
  status: 'success' | 'warning'
}

const segmentColumns: DataTableColumnDef<Segment>[] = [
  { accessorKey: 'segment', header: 'Segment', cell: ({ row }) => row.original.segment },
  { accessorKey: 'target', header: 'Q4 Target', cell: ({ row }) => row.original.target },
  { accessorKey: 'actual', header: 'Actual Revenue', cell: ({ row }) => row.original.actual },
  {
    accessorKey: 'progress',
    header: 'Attainment',
    cell: ({ row }) => <Badge count={row.original.progress} status={row.original.status} />
  }
]

export function TopNavShellMock() {
  const [activeTab, setActiveTab] = useState('revenue')

  const navLinks = [
    { id: 'overview', label: 'Overview' },
    { id: 'revenue', label: 'Revenue Report' },
    { id: 'cohorts', label: 'Cohorts' },
    { id: 'funnels', label: 'Conversion' },
    { id: 'integrations', label: 'Integrations' }
  ]

  const segmentRows: Segment[] = [
    { segment: 'Enterprise Tier', target: '$650,000', actual: '$712,400', progress: '109%', status: 'success' },
    { segment: 'Mid-Market Core', target: '$380,000', actual: '$395,100', progress: '104%', status: 'success' },
    { segment: 'SMB Self-Serve', target: '$220,000', actual: '$208,200', progress: '94%', status: 'warning' },
    { segment: 'Startup Pilot', target: '$50,000', actual: '$62,800', progress: '125%', status: 'success' }
  ]

  const breadcrumbs = (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href='#'>Analytics</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href='#'>Finance</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Revenue Report (Q4 2026)</BreadcrumbPage>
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
          <ShellDemoBrand name='Metrix BI' />
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList variant='pill'>
              {navLinks.map((link) => (
                <TabsTab key={link.id} value={link.id}>
                  {link.label}
                </TabsTab>
              ))}
            </TabsList>
          </Tabs>
        </div>
        <div className='flex items-center gap-2'>
          <div className='w-64'>
            <Search placeholder='Search reports...' />
          </div>
          <Button variant='ghost' size='icon' aria-label='Notifications'>
            <BellIcon />
          </Button>
          <Avatar>
            <AvatarFallback>MB</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <div className='flex min-h-0 flex-1 flex-col overflow-y-auto'>
        <PageHeader
          className='sticky top-0 z-20'
          breadcrumbs={breadcrumbs}
          title='Revenue Report (Q4 2026)'
          toolbar={
            <div className='flex items-center gap-2'>
              <span className='flex items-center gap-2 text-muted-foreground'>
                <CalendarBlankIcon />
                Oct 1 – Dec 31, 2026
              </span>
              <Button variant='outline'>
                <FunnelIcon />
                Filters
              </Button>
              <Button>
                <DownloadSimpleIcon />
                Export CSV
              </Button>
            </div>
          }
        />

        <div className='grid grid-cols-1 gap-4 p-6 sm:grid-cols-3'>
          <Card size='md'>
            <CardHeader>
              <CardHeading>
                <CardTitle>Total ARR</CardTitle>
                <CardToolbar>
                  <Badge
                    count={
                      <>
                        <ArrowUpRightIcon /> +18.4%
                      </>
                    }
                    status='success'
                  />
                </CardToolbar>
              </CardHeading>
            </CardHeader>
            <CardContent>
              <span className='text-2xl font-semibold'>$1,378,500</span>
            </CardContent>
          </Card>
          <Card size='md'>
            <CardHeader>
              <CardHeading>
                <CardTitle>Net Retention Rate (NDR)</CardTitle>
              </CardHeading>
            </CardHeader>
            <CardContent className='flex items-baseline justify-between'>
              <span className='text-2xl font-semibold'>118.2%</span>
              <Badge count='Top Decile' status='success' />
            </CardContent>
          </Card>
          <Card size='md'>
            <CardHeader>
              <CardHeading>
                <CardTitle>Average Contract Value</CardTitle>
              </CardHeading>
            </CardHeader>
            <CardContent className='flex items-baseline justify-between'>
              <span className='text-2xl font-semibold'>$42,800</span>
              <span className='text-muted-foreground'>+8% YoY</span>
            </CardContent>
          </Card>
        </div>

        <Card size='md' className='mx-6 mb-6 overflow-hidden'>
          <CardHeader>
            <CardHeading>
              <CardTitle>Customer Segment Performance</CardTitle>
              <CardToolbar>Updated 10m ago</CardToolbar>
            </CardHeading>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={segmentColumns}
              data={segmentRows}
              size='lg'
              renderSearch={() => null}
              renderColumnVisibility={() => null}
              renderPagination={() => null}
              showRowCount={false}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export const demo: DemoMeta = {
  id: 'top-nav-shell',
  title: 'Top Navigation Shell',
  description:
    'Full-width horizontal navigation for data-dense analytics dashboards, reporting suites, and wide grids.',
  group: 'UI shell',
  variants: [{ name: 'Default', render: () => <TopNavShellMock /> }]
}
