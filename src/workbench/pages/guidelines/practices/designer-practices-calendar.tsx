import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Calendar } from '@/components/ui/calendar'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  calendar: {
    Behavior: [
      {
        recommended: (
          <div className='flex items-center justify-center rounded-(--radius) border border-border p-3'>
            <Calendar
              mode='single'
              selected={new Date(2026, 9, 31)}
              disabled={(date) => date < new Date(2026, 9, 31)}
              showOutsideDays
            />
          </div>
        ),
        discouraged: (
          <div className='flex items-center justify-center rounded-(--radius) border border-border p-3'>
            <Calendar mode='single' selected={new Date(2026, 9, 31)} showOutsideDays />
          </div>
        )
      }
    ]
  }
}
