import { FieldRoot, FieldLabel, FieldControl } from '@/components/ui/field'
import {
  PreviewCard,
  PreviewCardTrigger,
  PreviewCardPopup,
  PreviewCardPortal,
  PreviewCardPositioner
} from '@/components/ui/preview-card'
import { Button } from '@/components/ui/button'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'preview-card': {
    Layout: [
      {
        recommended: (
          <PreviewCard>
            <PreviewCardTrigger href='#' className='text-primary underline'>
              View profile: Jordan Lee
            </PreviewCardTrigger>
            <PreviewCardPortal>
              <PreviewCardPositioner sideOffset={8}>
                <PreviewCardPopup className='w-64 rounded-(--radius) border border-border bg-card p-3 shadow-md space-y-1'>
                  <div className='font-semibold'>Jordan Lee</div>
                  <div className='text-muted-foreground'>Operations manager · 4 years</div>
                </PreviewCardPopup>
              </PreviewCardPositioner>
            </PreviewCardPortal>
          </PreviewCard>
        ),
        discouraged: (
          <PreviewCard>
            <PreviewCardTrigger href='#' className='text-primary underline'>
              Team member profile
            </PreviewCardTrigger>
            <PreviewCardPortal>
              <PreviewCardPositioner sideOffset={8}>
                <PreviewCardPopup className='w-64 border border-border bg-card p-3 space-y-2 shadow-md'>
                  <FieldRoot>
                    <FieldLabel>Notes</FieldLabel>
                    <FieldControl placeholder='Add a note...' />
                  </FieldRoot>
                  <Button className='w-full'>Save notes</Button>
                </PreviewCardPopup>
              </PreviewCardPositioner>
            </PreviewCardPortal>
          </PreviewCard>
        )
      }
    ]
  }
}
