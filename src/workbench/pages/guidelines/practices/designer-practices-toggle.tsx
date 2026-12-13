import { PushPinIcon } from '@phosphor-icons/react'
import { Toggle } from '@/components/ui/toggle'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  toggle: {
    Layout: [
      {
        recommended: (
          <Toggle
            aria-label='Pin inspector panel'
            className='gap-1 px-2.5 py-1 border border-input data-pressed:bg-accent data-pressed:text-accent-foreground'
          >
            <PushPinIcon aria-hidden='true' />
            <span>Pin Panel</span>
          </Toggle>
        ),
        discouraged: (
          <Toggle className='px-2.5 py-1 border border-input'>
            <span>Unpin (Dynamic)</span>
          </Toggle>
        )
      }
    ]
  }
}
