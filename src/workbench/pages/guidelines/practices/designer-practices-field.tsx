import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import { FieldRoot, FieldLabel, FieldControl, FieldError } from '@/components/ui/field'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  field: {
    Behavior: [
      {
        recommended: (
          <FieldRoot invalid className='w-full max-w-md'>
            <FieldLabel>Maximum capacity</FieldLabel>
            <FieldControl
              type='number'
              defaultValue={550}
              aria-invalid='true'
              className='ring-2 ring-ring ring-offset-2 ring-offset-background'
            />
            <FieldError>Capacity cannot exceed 400 items.</FieldError>
          </FieldRoot>
        ),
        discouraged: (
          <div className='w-full max-w-md space-y-2'>
            <Alert variant='destructive'>
              <div className='grid min-w-0 flex-1 gap-1'>
                <AlertTitle>Unable to save</AlertTitle>
                <AlertDescription>Review the form fields.</AlertDescription>
              </div>
            </Alert>
            <FieldRoot>
              <FieldLabel>Maximum capacity</FieldLabel>
              <FieldControl type='number' defaultValue={550} />
            </FieldRoot>
          </div>
        )
      }
    ]
  }
}
