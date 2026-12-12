import { Input } from '@/components/ui/input'
import { FieldRoot, FieldLabel } from '@/components/ui/field'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  input: {
    Layout: [
      {
        recommended: (
          <FieldRoot className='w-full max-w-md space-y-1.5'>
            <FieldLabel className='font-medium'>Display name</FieldLabel>
            <Input placeholder='e.g. AC-1042' size='default' />
          </FieldRoot>
        ),
        discouraged: (
          <div className='w-full max-w-md'>
            <Input placeholder='Display name' size='default' />
          </div>
        )
      }
    ]
  }
}
