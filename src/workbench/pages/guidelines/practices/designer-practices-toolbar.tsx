import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/components/ui/toolbar'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  toolbar: {
    Layout: [
      {
        recommended: (
          <Toolbar className='flex items-center gap-1 border border-border p-1 rounded-(--radius) bg-card'>
            <ToolbarButton className='px-2 py-0.5 hover:bg-muted'>Select</ToolbarButton>
            <ToolbarButton className='px-2 py-0.5 hover:bg-muted'>Draw</ToolbarButton>
            <ToolbarSeparator className='h-3.5 w-px bg-border mx-0.5' />
            <ToolbarButton className='px-2 py-0.5 hover:bg-destructive/10 text-destructive'>Delete</ToolbarButton>
          </Toolbar>
        ),
        discouraged: (
          <Toolbar className='flex items-center gap-1 border border-border p-1 rounded-(--radius)'>
            <ToolbarButton className='p-0.5'>A</ToolbarButton>
            <ToolbarButton className='p-0.5'>B</ToolbarButton>
            <ToolbarButton className='p-0.5'>C</ToolbarButton>
            <ToolbarButton className='p-0.5'>D</ToolbarButton>
          </Toolbar>
        )
      }
    ]
  }
}
