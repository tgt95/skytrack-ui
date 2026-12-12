import { FieldRoot, FieldLabel, FieldDescription } from '@/components/ui/field'
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement
} from '@/components/ui/number-field'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'number-field': {
    Layout: [
      {
        recommended: (
          <FieldRoot className='w-full max-w-md space-y-1'>
            <FieldLabel className='font-medium'>Maximum capacity</FieldLabel>
            <NumberField defaultValue={60} min={10} max={120} step={10}>
              <NumberFieldGroup className='flex items-center rounded-(--radius) border border-input'>
                <NumberFieldInput className='w-full px-2 py-1' />
                <div className='flex flex-col border-l border-input'>
                  <NumberFieldIncrement className='px-1'>▴</NumberFieldIncrement>
                  <NumberFieldDecrement className='px-1'>▾</NumberFieldDecrement>
                </div>
              </NumberFieldGroup>
            </NumberField>
            <FieldDescription className='text-muted-foreground'>Min 10, max 120 (steps of 10)</FieldDescription>
          </FieldRoot>
        ),
        discouraged: (
          <div className='w-full max-w-md'>
            <NumberField defaultValue={60}>
              <NumberFieldGroup className='flex items-center rounded-(--radius) border border-input'>
                <NumberFieldInput className='w-full px-2 py-1' />
              </NumberFieldGroup>
            </NumberField>
          </div>
        )
      }
    ]
  }
}
