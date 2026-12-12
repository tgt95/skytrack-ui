import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Button } from '@/components/ui/button'

function AlertDialogPracticeExample({ equalActions }: { equalActions: boolean }) {
  return (
    <div className='w-full max-w-sm rounded-(--radius) border border-border bg-background p-4 shadow-sm'>
      <div className='space-y-1.5'>
        <h4 className='font-medium text-foreground'>Delete this project?</h4>
        <p className='text-base text-muted-foreground'>
          This action cannot be undone. All project data will be permanently removed.
        </p>
      </div>
      <div className='mt-4 flex justify-end gap-2'>
        <Button size='default' variant={equalActions ? 'destructive' : 'outline'}>
          Cancel
        </Button>
        <Button size='default' variant='destructive'>
          Delete project
        </Button>
      </div>
    </div>
  )
}

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'alert-dialog': {
    Layout: [
      {
        recommended: <AlertDialogPracticeExample equalActions={false} />,
        discouraged: <AlertDialogPracticeExample equalActions />
      }
    ]
  }
}
