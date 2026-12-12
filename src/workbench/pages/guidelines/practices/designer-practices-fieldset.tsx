import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { FieldRoot, FieldLabel, FieldControl } from '@/components/ui/field'
import { FieldsetRoot, FieldsetLegend } from '@/components/ui/fieldset'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  fieldset: {
    Behavior: [
      {
        recommended: (
          <FieldsetRoot className='w-full max-w-md rounded-(--radius) border border-border p-2.5'>
            <FieldsetLegend className='font-semibold'>Location settings</FieldsetLegend>
            <FieldRoot>
              <FieldLabel>Session timeout</FieldLabel>
              <FieldControl defaultValue='30 minutes' />
            </FieldRoot>
            <FieldRoot>
              <FieldLabel>Language</FieldLabel>
              <FieldControl defaultValue='English' />
            </FieldRoot>
          </FieldsetRoot>
        ),
        discouraged: (
          <div className='w-full max-w-md space-y-3'>
            <FieldRoot>
              <FieldLabel>Session timeout</FieldLabel>
              <FieldControl defaultValue='30 minutes' />
            </FieldRoot>
            <FieldRoot>
              <FieldLabel>Language</FieldLabel>
              <FieldControl defaultValue='English' />
            </FieldRoot>
          </div>
        )
      }
    ]
  }
}
