import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  avatar: {
    Behavior: [
      {
        recommended: (
          <div className='flex items-center gap-3'>
            <Avatar size='default'>
              <AvatarFallback>TC</AvatarFallback>
            </Avatar>
            <div>
              <div className='font-medium text-foreground'>Taylor Chen</div>
              <div className='text-muted-foreground'>Account owner</div>
            </div>
          </div>
        ),
        discouraged: (
          <div className='flex items-center gap-3'>
            <Avatar size='default'>
              <AvatarFallback className='bg-muted' />
            </Avatar>
            <div>
              <div className='font-medium text-foreground'>Taylor Chen</div>
              <div className='text-muted-foreground'>Account owner</div>
            </div>
          </div>
        )
      }
    ]
  }
}
