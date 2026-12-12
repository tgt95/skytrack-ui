import * as React from 'react'
import { DataTable, type DataTableColumnDef, type DataTableSize } from '@/components/ui/data-table'
import { Search } from '@/components/ui/search'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import { Toolbar, ToolbarButton, ToolbarGroup } from '@/components/ui/toolbar'
import searchToolbar from '@root/examples/compositions/data-table/search-toolbar/composition.json'
import tabsSearchToolbar from '@root/examples/compositions/data-table/tabs-search-toolbar/composition.json'

export type ComposerBlock = 'tabs' | 'search' | 'toolbar'
export type BackgroundToken = 'background' | 'card' | 'card-nested' | 'muted'

export type DataTableRecipe = {
  schemaVersion: 1
  id: string
  label: string
  primaryComponent: 'DataTable'
  controls: ComposerBlock[]
  backgroundToken: BackgroundToken
  tableSize: DataTableSize
}

type Customer = {
  id: string
  name: string
  email: string
  status: 'Active' | 'Invited'
  plan: 'Pro' | 'Starter'
}

export const CUSTOMER_ROWS: Customer[] = [
  { id: 'C-1042', name: 'Luna Smith', email: 'luna@example.com', status: 'Active', plan: 'Pro' },
  { id: 'C-1043', name: 'Jovani Martins', email: 'jovani@example.com', status: 'Active', plan: 'Starter' },
  { id: 'C-1044', name: 'Bryana Schneider', email: 'bryana@example.com', status: 'Invited', plan: 'Pro' },
  { id: 'C-1045', name: 'Kiana Olafsson', email: 'kiana@example.com', status: 'Active', plan: 'Pro' },
  { id: 'C-1046', name: 'Zackary Dubois', email: 'zackary@example.com', status: 'Active', plan: 'Starter' },
  { id: 'C-1047', name: 'Jayson Sinclair', email: 'jayson@example.com', status: 'Invited', plan: 'Starter' },
  { id: 'C-1048', name: 'Doug Dubois', email: 'doug@example.com', status: 'Active', plan: 'Pro' },
  { id: 'C-1049', name: 'Maya Chen', email: 'maya@example.com', status: 'Active', plan: 'Starter' }
]

const customerColumns: DataTableColumnDef<Customer>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'status', header: 'Status' },
  { accessorKey: 'plan', header: 'Plan' }
]

export const CANVAS_TOKENS: { value: BackgroundToken; label: string; className: string }[] = [
  { value: 'background', label: 'Background', className: 'bg-background' },
  { value: 'card', label: 'Card', className: 'bg-card' },
  { value: 'card-nested', label: 'Nested card', className: 'bg-card-nested' },
  { value: 'muted', label: 'Muted', className: 'bg-muted' }
]

export const BUILT_IN_RECIPES: DataTableRecipe[] = [
  searchToolbar as DataTableRecipe,
  tabsSearchToolbar as DataTableRecipe
]

function AddRecordAction({ onAdd }: { onAdd: () => void }) {
  return (
    <Toolbar aria-label='Customer actions'>
      <ToolbarGroup>
        <ToolbarButton onClick={onAdd}>Add record</ToolbarButton>
      </ToolbarGroup>
    </Toolbar>
  )
}

export function DataTableRecipePreview({ recipe }: { recipe: DataTableRecipe }) {
  const [rows, setRows] = React.useState(CUSTOMER_ROWS)
  const [segment, setSegment] = React.useState('all')
  const visibleRows = segment === 'all' ? rows : rows.filter((row) => row.status.toLowerCase() === segment)
  const token = CANVAS_TOKENS.find((item) => item.value === recipe.backgroundToken) ?? CANVAS_TOKENS[0]
  const addRecord = () => {
    const id = `C-${1100 + rows.length}`
    setRows((current) => [
      { id, name: 'New customer', email: 'new@example.com', status: 'Invited', plan: 'Starter' },
      ...current
    ])
  }

  const table = (
    <DataTable
      columns={customerColumns}
      data={visibleRows}
      size={recipe.tableSize}
      renderSearch={
        recipe.controls.includes('search')
          ? ({ table }) => (
              <Search
                aria-label='Search customers'
                placeholder='Search customers'
                value={String(table.state.globalFilter ?? '')}
                onValueChange={(value) => table.setGlobalFilter(value)}
                className='w-full max-w-xs'
              />
            )
          : () => null
      }
      renderColumnVisibility={
        recipe.controls.includes('toolbar') ? () => <AddRecordAction onAdd={addRecord} /> : () => null
      }
    />
  )

  return (
    <div className={`min-w-0 space-y-4 p-4 ${token.className}`}>
      {recipe.controls.includes('tabs') ? (
        <Tabs value={segment} onValueChange={setSegment}>
          <TabsList variant='line' aria-label='Customer status'>
            <TabsTab value='all'>All customers</TabsTab>
            <TabsTab value='active'>Active</TabsTab>
            <TabsTab value='invited'>Invited</TabsTab>
          </TabsList>
          <TabsPanel value={segment} className='min-w-0'>
            {table}
          </TabsPanel>
        </Tabs>
      ) : (
        table
      )}
    </div>
  )
}

function jsxString(value: string): string {
  return JSON.stringify(value)
}

export function generateDataTableJsx(recipe: DataTableRecipe): string {
  const imports = [
    "import * as React from 'react'",
    "import { DataTable, type DataTableColumnDef } from 'skytrack-ui/data-table'",
    recipe.controls.includes('search') ? "import { Search } from 'skytrack-ui/search'" : '',
    recipe.controls.includes('toolbar')
      ? "import { Toolbar, ToolbarButton, ToolbarGroup } from 'skytrack-ui/toolbar'"
      : '',
    recipe.controls.includes('tabs') ? "import { Tabs, TabsList, TabsPanel, TabsTab } from 'skytrack-ui/tabs'" : ''
  ].filter(Boolean)

  const tabs = recipe.controls.includes('tabs')
    ? `      <Tabs value={segment} onValueChange={setSegment}>
        <TabsList variant='line' aria-label='Customer status'>
          <TabsTab value='all'>All customers</TabsTab>
          <TabsTab value='active'>Active</TabsTab>
          <TabsTab value='invited'>Invited</TabsTab>
        </TabsList>
`
    : ''
  const tableIndent = recipe.controls.includes('tabs') ? '          ' : '      '
  const propertyIndent = `${tableIndent}  `
  const nestedIndent = `${propertyIndent}  `
  const search = recipe.controls.includes('search')
    ? `${propertyIndent}renderSearch={({ table }) => (
${nestedIndent}<Search
${nestedIndent}  aria-label='Search customers'
${nestedIndent}  placeholder='Search customers'
${nestedIndent}  value={String(table.state.globalFilter ?? '')}
${nestedIndent}  onValueChange={(value) => table.setGlobalFilter(value)}
${nestedIndent}  className='w-full max-w-xs'
${nestedIndent}/>
${propertyIndent})}
`
    : `${propertyIndent}renderSearch={() => null}\n`
  const toolbar = recipe.controls.includes('toolbar')
    ? `${propertyIndent}renderColumnVisibility={() => (
${nestedIndent}<Toolbar aria-label='Customer actions'>
${nestedIndent}  <ToolbarGroup>
${nestedIndent}    <ToolbarButton onClick={addRecord}>Add record</ToolbarButton>
${nestedIndent}  </ToolbarGroup>
${nestedIndent}</Toolbar>
${propertyIndent})}
`
    : `${propertyIndent}renderColumnVisibility={() => null}\n`
  const rowsDeclaration = recipe.controls.includes('toolbar')
    ? '  const [rows, setRows] = React.useState(initialRows)\n'
    : '  const rows = initialRows\n'
  const tabsState = recipe.controls.includes('tabs') ? "  const [segment, setSegment] = React.useState('all')\n" : ''
  const dataExpression = recipe.controls.includes('tabs')
    ? "  const visibleRows = segment === 'all' ? rows : rows.filter((row) => row.status.toLowerCase() === segment)\n"
    : ''
  const addRecord = recipe.controls.includes('toolbar')
    ? `  const addRecord = () => setRows((current) => [{
    id: 'C-' + (1100 + current.length),
    name: 'New customer',
    email: 'new@example.com',
    status: 'Invited',
    plan: 'Starter'
  }, ...current])
`
    : ''
  const componentName = `DataTableRecipe${recipe.id.replace(/[^a-zA-Z0-9]/g, '') || 'Sample'}`
  const backgroundClass =
    CANVAS_TOKENS.find((token) => token.value === recipe.backgroundToken)?.className ?? 'bg-background'

  return `${imports.join('\n')}

type Customer = {
  id: string
  name: string
  email: string
  status: 'Active' | 'Invited'
  plan: 'Pro' | 'Starter'
}

const initialRows: Customer[] = ${JSON.stringify(CUSTOMER_ROWS, null, 2)}

const columns: DataTableColumnDef<Customer>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'status', header: 'Status' },
  { accessorKey: 'plan', header: 'Plan' }
]

export function ${componentName}() {
${rowsDeclaration}${tabsState}${dataExpression}${addRecord}  return (
    <div className=${jsxString(`space-y-4 ${backgroundClass} p-4`)}>
${tabs}${recipe.controls.includes('tabs') ? "        <TabsPanel value={segment} className='min-w-0'>\n" : ''}${tableIndent}<DataTable
${propertyIndent}columns={columns}
${propertyIndent}data={${recipe.controls.includes('tabs') ? 'visibleRows' : 'rows'}}
${propertyIndent}size='${recipe.tableSize}'
${search}${toolbar}${tableIndent}/>
${recipe.controls.includes('tabs') ? '        </TabsPanel>\n      </Tabs>\n' : ''}
    </div>
  )
}
`
}
