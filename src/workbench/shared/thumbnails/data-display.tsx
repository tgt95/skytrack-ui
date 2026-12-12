import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { type DemoMeta } from '@/workbench/shared/demo'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DataTable, type DataTableColumnDef } from '@/components/ui/data-table'
import { Badge } from '@/components/ui/badge'
import { ChartContainer, ChartLegend, ChartLegendContent, type ChartConfig } from '@/components/ui/chart'

const thumbnailFlightData = [
  { month: 'Jan', planned: 18, completed: 14 },
  { month: 'Feb', planned: 22, completed: 19 },
  { month: 'Mar', planned: 25, completed: 21 },
  { month: 'Apr', planned: 20, completed: 17 },
  { month: 'May', planned: 29, completed: 26 },
  { month: 'Jun', planned: 32, completed: 28 }
]

const thumbnailFlightConfig = {
  completed: { label: 'Completed', color: 'var(--chart-1)' },
  planned: { label: 'Planned', color: 'var(--chart-2)' }
} satisfies ChartConfig

type ThumbnailCustomer = {
  id: string
  name: string
  email: string
  status: 'Active' | 'Invited'
  avatar?: string
}

const thumbnailCustomers: ThumbnailCustomer[] = [
  {
    id: 'C-1042',
    name: 'Luna Smith',
    email: 'luna@example.com',
    status: 'Active',
    avatar: '/images/avatars/Female/1.jpg'
  },
  {
    id: 'C-1043',
    name: 'Jovani Martins',
    email: 'jovani@example.com',
    status: 'Active',
    avatar: '/images/avatars/Male/1.jpg'
  },
  { id: 'C-1044', name: 'Bryana Schneider', email: 'bryana@example.com', status: 'Invited' }
]

const thumbnailCustomerColumns: DataTableColumnDef<ThumbnailCustomer>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
    cell: ({ row }) => <span className='font-medium'>{row.original.id}</span>
  },
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => (
      <div className='flex items-center gap-2'>
        <Avatar size='xs' aria-hidden='true'>
          {row.original.avatar && <AvatarImage src={row.original.avatar} alt='' />}
          <AvatarFallback>
            {row.original.name
              .split(' ')
              .map((part) => part[0])
              .join('')}
          </AvatarFallback>
        </Avatar>
        <span>{row.original.name}</span>
      </div>
    )
  },
  { accessorKey: 'email', header: 'Email' },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => (
      <Badge
        count={row.original.status}
        status={row.original.status === 'Active' ? 'success' : 'default'}
        size='sm'
        className='rounded-(--radius)'
      />
    )
  }
]

function DataDisplayThumbnail({ demo }: { demo: DemoMeta }) {
  if (demo.id === 'chart')
    return (
      <ChartContainer config={thumbnailFlightConfig} className='h-44 w-full max-w-md'>
        <BarChart accessibilityLayer data={thumbnailFlightData} margin={{ left: 4, right: 4, top: 4, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke='var(--border)' />
          <XAxis dataKey='month' tickLine={false} axisLine={false} tickMargin={6} />
          <YAxis width={28} tickLine={false} axisLine={false} />
          <ChartLegend verticalAlign='bottom' content={<ChartLegendContent />} />
          <Bar dataKey='planned' fill='var(--color-planned)' radius={0} />
          <Bar dataKey='completed' fill='var(--color-completed)' radius={0} />
        </BarChart>
      </ChartContainer>
    )
  if (demo.id === 'data-table')
    return (
      <DataTable
        data={thumbnailCustomers}
        columns={thumbnailCustomerColumns}
        getRowId={(customer) => customer.id}
        pageSize={3}
        size='md'
        className='gap-0 [&>div:last-child>p]:hidden'
        tableContainerClassName='max-h-48'
        renderSearch={() => null}
        renderColumnVisibility={() => null}
        renderPagination={() => null}
      />
    )
  return null
}

export { DataDisplayThumbnail }
