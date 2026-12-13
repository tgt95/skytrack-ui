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
          <FieldRoot className='w-full max-w-md'>
            <FieldLabel>Completion (%)</FieldLabel>
            <NumberField className='w-full' defaultValue={50} min={0} max={100} step={5}>
              <NumberFieldGroup layout='vertical' className='w-full'>
                <NumberFieldDecrement aria-label='Decrease completion' />
                <NumberFieldInput inputMode='numeric' />
                <NumberFieldIncrement aria-label='Increase completion' />
              </NumberFieldGroup>
            </NumberField>
            <FieldDescription>0–100%, in 5% increments</FieldDescription>
          </FieldRoot>
        ),
        discouraged: (
          <FieldRoot className='w-full max-w-md'>
            <FieldLabel>Completion (%)</FieldLabel>
            <NumberField className='w-full' defaultValue={105}>
              <NumberFieldGroup showSteppers={false} className='w-full'>
                <NumberFieldInput inputMode='numeric' />
              </NumberFieldGroup>
            </NumberField>
          </FieldRoot>
        )
      }
    ]
  }
}
