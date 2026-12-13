import { ToggleGroup } from '@/components/ui/toggle-group'
import { Toggle } from '@/components/ui/toggle'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'toggle-group': {
    Layout: [
      {
        recommended: (
          <ToggleGroup aria-label='Content view' variant='segmented' size='default' defaultValue={['list']}>
            <Toggle value='list'>List</Toggle>
            <Toggle value='grid'>Grid</Toggle>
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
