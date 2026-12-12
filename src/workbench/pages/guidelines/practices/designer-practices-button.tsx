import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Button } from '@/components/ui/button'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  button: {
    Layout: [
      {
        recommended: (
          <div className='flex flex-wrap items-center justify-center gap-2'>
            <Button variant='default'>Save</Button>
            <Button variant='outline'>Cancel</Button>
          </div>
        ),
        discouraged: (
          <div className='flex flex-wrap items-center justify-center gap-2'>
            <Button variant='default'>Save</Button>
            <Button variant='default'>Cancel</Button>
          </div>
        )
      }
    ]
  }
}
