import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { DataTable, type DataTableColumnDef } from '@/components/ui/data-table'

function NumericAlignmentExample({ align }: { align: 'right' | 'center' }) {
  const columns: DataTableColumnDef<AlignmentRow>[] = [
    { accessorKey: 'id', header: 'Record', enableSorting: false, enableHiding: false },
    { accessorKey: 'count', header: 'Rate (%)', meta: { align }, enableSorting: false, enableHiding: false }
  ]

  return (
    <DataTable
      data={alignmentRows}
      columns={columns}
      pageSize={3}
      searchPlaceholder='Search records'
      className='[&_table]:min-w-0'
    />
  )
}

const alignmentRows = [
  { id: 'R-1042', count: 1240.5 },
  { id: 'R-1043', count: 94 },
  { id: 'R-1044', count: 8.25 }
]

type AlignmentRow = (typeof alignmentRows)[number]

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'data-table': {
    Layout: [
      {
        recommended: <NumericAlignmentExample align='right' />,
        discouraged: <NumericAlignmentExample align='center' />
      }
    ]
  }
}
