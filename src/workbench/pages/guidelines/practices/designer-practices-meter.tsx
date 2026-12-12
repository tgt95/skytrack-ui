import { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator } from '@/components/ui/meter'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  meter: {
    Layout: [
      {
        recommended: (
          <Meter value={78} className='w-full max-w-md'>
            <MeterLabel className='font-medium'>Storage usage</MeterLabel>
            <MeterValue className='font-medium' />
            <MeterTrack className='h-2 rounded-(--radius) bg-muted'>
              <MeterIndicator className='h-full rounded-(--radius) bg-primary' />
            </MeterTrack>
          </Meter>
        ),
        discouraged: (
          <Meter value={78} className='w-full max-w-md'>
            <MeterTrack className='h-2 rounded-(--radius) bg-muted'>
              <MeterIndicator className='h-full rounded-(--radius) bg-destructive' />
            </MeterTrack>
          </Meter>
        )
      }
    ]
  }
}
