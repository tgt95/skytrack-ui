import * as React from 'react'
import { DataTable, type DataTableColumnDef } from 'skytrack-ui/data-table'
import { Search } from 'skytrack-ui/search'
import { Tabs, TabsList, TabsPanel, TabsTab } from 'skytrack-ui/tabs'
import { Toolbar, ToolbarButton, ToolbarGroup } from 'skytrack-ui/toolbar'

type Customer = {
  id: string
  name: string
  email: string
  status: 'Active' | 'Invited'
  plan: 'Pro' | 'Starter'
}

const initialRows: Customer[] = [
  { id: 'C-1042', name: 'Luna Smith', email: 'luna@example.com', status: 'Active', plan: 'Pro' },
  { id: 'C-1043', name: 'Jovani Martins', email: 'jovani@example.com', status: 'Active', plan: 'Starter' },
  { id: 'C-1044', name: 'Bryana Schneider', email: 'bryana@example.com', status: 'Invited', plan: 'Pro' },
  { id: 'C-1045', name: 'Kiana Olafsson', email: 'kiana@example.com', status: 'Active', plan: 'Pro' },
  { id: 'C-1046', name: 'Zackary Dubois', email: 'zackary@example.com', status: 'Active', plan: 'Starter' },
  { id: 'C-1047', name: 'Jayson Sinclair', email: 'jayson@example.com', status: 'Invited', plan: 'Starter' },
  { id: 'C-1048', name: 'Doug Dubois', email: 'doug@example.com', status: 'Active', plan: 'Pro' },
  { id: 'C-1049', name: 'Maya Chen', email: 'maya@example.com', status: 'Active', plan: 'Starter' }
]

const columns: DataTableColumnDef<Customer>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'status', header: 'Status' },
  { accessorKey: 'plan', header: 'Plan' }
]

export function DataTableRecipe11() {
  const [rows, setRows] = React.useState(initialRows)
  const [segment, setSegment] = React.useState('all')
  const visibleRows = segment === 'all' ? rows : rows.filter((row) => row.status.toLowerCase() === segment)
  const addRecord = () =>
    setRows((current) => [
      {
        id: 'C-' + (1100 + current.length),
        name: 'New customer',
        email: 'new@example.com',
        status: 'Invited',
        plan: 'Starter'
      },
      ...current
    ])

  return (
    <div className='space-y-4 bg-background p-4'>
      <Tabs value={segment} onValueChange={setSegment}>
        <TabsList variant='line' aria-label='Customer status'>
          <TabsTab value='all'>All customers</TabsTab>
          <TabsTab value='active'>Active</TabsTab>
          <TabsTab value='invited'>Invited</TabsTab>
        </TabsList>
        <TabsPanel value={segment} className='min-w-0'>
          <DataTable
            columns={columns}
            data={visibleRows}
            size='md'
            renderSearch={({ table }) => (
              <Search
                aria-label='Search customers'
                placeholder='Search customers'
                value={String(table.state.globalFilter ?? '')}
                onValueChange={(value) => table.setGlobalFilter(value)}
                className='w-full max-w-xs'
              />
            )}
            renderColumnVisibility={() => (
              <Toolbar aria-label='Customer actions'>
                <ToolbarGroup>
                  <ToolbarButton onClick={addRecord}>Add record</ToolbarButton>
                </ToolbarGroup>
              </Toolbar>
            )}
          />
        </TabsPanel>
      </Tabs>
    </div>
  )
}
