import { Textarea } from '@/components/ui/textarea'
import { FieldDescription, FieldLabel, FieldRoot } from '@/components/ui/field'
import type { DemoMeta } from '@/workbench/shared/demo'

export const demo: DemoMeta = {
  id: 'textarea',
  title: 'Textarea',
  description: 'A multi-line text field for longer messages and notes.',
  group: 'Forms',
  variants: [
    {
      name: 'Default',
      render: () => (
        <FieldRoot className='w-72'>
          <FieldLabel htmlFor='mission-notes'>Mission notes</FieldLabel>
          <Textarea id='mission-notes' placeholder='Add details about this mission…' />
          <FieldDescription>Include details the next operator should know.</FieldDescription>
        </FieldRoot>
      )
    },
    {
      name: 'States',
      render: () => (
        <div className='grid w-72 gap-3'>
          <Textarea aria-label='Default notes' placeholder='Default' />
          <Textarea aria-label='Filled notes' defaultValue='Survey the north ridge.' />
          <Textarea aria-label='Disabled notes' placeholder='Disabled' disabled />
          <Textarea aria-label='Invalid notes' placeholder='Invalid' aria-invalid='true' />
        </div>
      )
    }
  ]
}
