import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyMedia, EmptyTitle } from '@/components/ui/empty'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  empty: {
    Behavior: [
      {
        recommended: (
          <Empty size='sm' className='w-full max-w-56'>
            <EmptyMedia />
            <EmptyTitle>No missions scheduled</EmptyTitle>
            <EmptyDescription>Create a mission to start planning.</EmptyDescription>
          </Empty>
        ),
        discouraged: (
          <Empty size='sm' className='w-full max-w-56'>
            <EmptyMedia />
            <EmptyTitle>No data</EmptyTitle>
          </Empty>
        )
      },
      {
        recommended: (
          <Empty size='sm' className='w-full max-w-56'>
            <EmptyTitle>No saved views yet</EmptyTitle>
            <EmptyDescription>Save a view to reuse its filters.</EmptyDescription>
            <EmptyContent>
              <Button size='xs'>Save current view</Button>
            </EmptyContent>
          </Empty>
        ),
        discouraged: (
          <Empty size='sm' className='w-full max-w-56'>
            <EmptyTitle>No saved views yet</EmptyTitle>
            <EmptyDescription>You do not have access to saved views.</EmptyDescription>
            <EmptyContent>
              <Button size='xs' disabled>
                New saved view
              </Button>
            </EmptyContent>
          </Empty>
        )
      }
    ]
  }
}
