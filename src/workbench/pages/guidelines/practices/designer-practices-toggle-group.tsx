import { ToggleGroup } from '@/components/ui/toggle-group'
import { Toggle } from '@/components/ui/toggle'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'toggle-group': {
    Layout: [
      {
        recommended: (
          <ToggleGroup
            defaultValue={['list']}
            className='flex rounded-(--radius) border border-border p-0.5 bg-muted/40'
          >
            <Toggle
              value='list'
              size='default'
              className='px-2.5 py-1 rounded-sm data-pressed:bg-background data-pressed:shadow-xs'
            >
              List
            </Toggle>
            <Toggle
              value='grid'
              size='default'
              className='px-2.5 py-1 rounded-sm data-pressed:bg-background data-pressed:shadow-xs'
            >
              Grid
            </Toggle>
          </ToggleGroup>
        ),
        discouraged: (
          <ToggleGroup defaultValue={['opt1']} className='flex gap-1'>
            <Toggle value='opt1' size='default' aria-label={undefined}>
              <span>◇</span>
            </Toggle>
            <Toggle value='opt2' size='default' aria-label={undefined}>
              <span>⬡</span>
            </Toggle>
          </ToggleGroup>
        )
      }
    ]
  }
}
