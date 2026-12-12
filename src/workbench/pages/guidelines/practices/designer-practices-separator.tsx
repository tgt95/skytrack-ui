import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  separator: {
    Layout: [
      {
        recommended: (
          <div className='flex items-center gap-2 border border-border p-1.5 rounded-(--radius)'>
            <Button size='default' variant='ghost'>
              Undo
            </Button>
            <Button size='default' variant='ghost'>
              Redo
            </Button>
            <Separator orientation='vertical' className='h-4 w-px bg-border mx-2' />
            <Button size='default' variant='destructive'>
              Delete
            </Button>
          </div>
        ),
        discouraged: (
          <div className='flex items-center gap-2 border border-border p-1.5 rounded-(--radius)'>
            <Button size='default' variant='ghost'>
              Undo
            </Button>
            <Separator orientation='vertical' className='h-4 w-px bg-border mx-1' />
            <Button size='default' variant='ghost'>
              Redo
            </Button>
            <Separator orientation='vertical' className='h-4 w-px bg-border mx-1' />
            <Button size='default' variant='ghost'>
              Export
            </Button>
          </div>
        )
      }
    ]
  }
}
