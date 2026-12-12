import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Dropzone } from '@/components/ui/dropzone'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  dropzone: {
    Behavior: [
      {
        recommended: (
          <div className='w-full max-w-md space-y-2'>
            <Dropzone
              className='min-h-32 p-4'
              hint='Drop files here or browse. Max 50 MB.'
              buttonLabel='Browse files'
            />
            <div className='text-muted-foreground'>Supported formats: CSV, PDF, PNG</div>
          </div>
        ),
        discouraged: (
          <div className='w-full max-w-md space-y-2'>
            <Dropzone className='min-h-32 p-4' hint='Drop files here' buttonLabel='Browse files' />
          </div>
        )
      }
    ]
  }
}
