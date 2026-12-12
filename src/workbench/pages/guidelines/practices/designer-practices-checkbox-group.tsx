import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { CheckboxRoot as Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'checkbox-group': {
    Behavior: [
      {
        recommended: (
          <CheckboxGroup className='space-y-1.5' defaultValue={['activity']}>
            <label className='flex cursor-pointer items-center gap-2 font-medium'>
              <Checkbox indeterminate />
              <span>All report sections</span>
            </label>
            <div className='pl-5 space-y-1 text-muted-foreground'>
              <label className='flex cursor-pointer items-center gap-2'>
                <Checkbox checked />
                <span>Activity summary</span>
              </label>
            </div>
          </CheckboxGroup>
        ),
        discouraged: (
          <CheckboxGroup className='space-y-1 text-muted-foreground'>
            <label className='flex cursor-pointer items-center gap-2'>
              <Checkbox checked />
              <span>Activity summary</span>
            </label>
            <label className='flex cursor-pointer items-center gap-2'>
              <Checkbox />
              <span>Invoices</span>
            </label>
          </CheckboxGroup>
        )
      }
    ]
  }
}
