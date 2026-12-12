import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Badge } from '@/components/ui/badge'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  badge: {
    Behavior: [
      {
        recommended: (
          <div className='flex items-center gap-2'>
            <Badge status='error' count={1429} maxCount={99} />
            <span className='text-muted-foreground'>Alarms capped cleanly (99+)</span>
          </div>
        ),
        discouraged: (
          <div className='flex items-center gap-2'>
            <Badge status='error' count={1429} maxCount={9999} />
            <span className='text-muted-foreground'>Uncapped digits distort badge</span>
          </div>
        )
      }
    ]
  }
}
