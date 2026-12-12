import { InlineEdit, InlineEditTrigger, InlineEditInput } from '@/components/ui/inline-edit'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'inline-edit': {
    Layout: [
      {
        recommended: (
          <InlineEdit defaultValue='Quarterly Review'>
            <InlineEditTrigger className='group flex items-center gap-1.5 rounded-(--radius) p-1.5 hover:bg-muted/60 font-medium'>
              <span>Quarterly Review</span>
              <span className='text-muted-foreground opacity-60 group-hover:opacity-100'>✎</span>
            </InlineEditTrigger>
            <InlineEditInput className='rounded-(--radius) border border-input px-2 py-1' />
          </InlineEdit>
        ),
        discouraged: (
          <InlineEdit defaultValue='Quarterly Review'>
            <InlineEditTrigger className='rounded-none p-0 hover:bg-transparent font-medium'>
              <span>Quarterly Review</span>
            </InlineEditTrigger>
            <InlineEditInput className='rounded-(--radius) border border-input px-2 py-1' />
          </InlineEdit>
        )
      }
    ]
  }
}
