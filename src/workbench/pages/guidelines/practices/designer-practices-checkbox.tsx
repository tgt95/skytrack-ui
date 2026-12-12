import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { CheckboxRoot as Checkbox } from '@/components/ui/checkbox'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  checkbox: {
    Behavior: [
      {
        recommended: (
          <label className='flex cursor-pointer items-center gap-2 font-medium'>
            <Checkbox defaultChecked />
            <span>Enable automatic recovery</span>
          </label>
        ),
        discouraged: (
          <div className='flex items-center gap-2 font-medium'>
            <Checkbox defaultChecked />
            <span className='select-none pointer-events-none text-muted-foreground'>Enable automatic recovery</span>
          </div>
        )
      }
    ]
  }
}
