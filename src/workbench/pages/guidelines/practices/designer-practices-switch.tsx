import { Switch, SwitchThumb } from '@/components/ui/switch'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  switch: {
    Layout: [
      {
        recommended: (
          <div className='flex items-center justify-between w-full max-w-md'>
            <span className='font-medium'>Receive notifications</span>
            <Switch defaultChecked size='default'>
              <SwitchThumb />
            </Switch>
          </div>
        ),
        discouraged: (
          <div className='flex items-center justify-between w-full max-w-md'>
            <span className='font-medium'>Do not receive notifications</span>
            <Switch defaultChecked={false} size='default'>
              <SwitchThumb />
            </Switch>
          </div>
        )
      }
    ]
  }
}
