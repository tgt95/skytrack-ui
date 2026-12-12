import { Progress, ProgressLabel, ProgressValue, ProgressTrack, ProgressIndicator } from '@/components/ui/progress'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  progress: {
    Layout: [
      {
        recommended: (
          <Progress value={null} className='w-full max-w-md'>
            <ProgressLabel className='font-medium'>Uploading files · progress unavailable</ProgressLabel>
            <ProgressValue className='font-medium' />
            <ProgressTrack className='h-2 rounded-(--radius) bg-muted'>
              <ProgressIndicator className='rounded-(--radius) data-indeterminate:w-1/3 motion-safe:animate-pulse' />
            </ProgressTrack>
          </Progress>
        ),
        discouraged: (
          <Progress value={99} className='w-full max-w-md'>
            <ProgressLabel className='font-medium'>Uploading files (stalled at 99%)</ProgressLabel>
            <ProgressValue className='font-medium' />
            <ProgressTrack className='h-2 rounded-(--radius) bg-muted'>
              <ProgressIndicator className='rounded-(--radius)' />
            </ProgressTrack>
          </Progress>
        )
      }
    ]
  }
}
