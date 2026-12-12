import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Alert, AlertTitle, AlertDescription, AlertAction } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  alert: {
    Behavior: [
      {
        recommended: (
          <Alert variant='warning' className='w-full max-w-sm'>
            <div className='grid min-w-0 flex-1 gap-1'>
              <AlertTitle>Connection interrupted</AlertTitle>
              <AlertDescription>Using a backup connection.</AlertDescription>
              <AlertAction className='ml-0 mt-2 self-start'>
                <Button size='default' variant='outline'>
                  Retry connection
                </Button>
              </AlertAction>
            </div>
          </Alert>
        ),
        discouraged: (
          <Alert variant='warning' className='w-full max-w-sm'>
            <div className='grid min-w-0 flex-1 gap-1'>
              <AlertTitle>Connection interrupted</AlertTitle>
              <AlertDescription>No recovery action is available.</AlertDescription>
            </div>
          </Alert>
        )
      }
    ]
  }
}
