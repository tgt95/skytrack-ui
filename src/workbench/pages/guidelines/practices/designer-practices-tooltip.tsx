import {
  Tooltip,
  TooltipTrigger,
  TooltipPopup,
  TooltipProvider,
  TooltipPortal,
  TooltipPositioner
} from '@/components/ui/tooltip'
import { Button } from '@/components/ui/button'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  tooltip: {
    Layout: [
      {
        recommended: (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button size='default' variant='outline'>
                    ＋
                  </Button>
                }
              />
              <TooltipPortal>
                <TooltipPositioner sideOffset={8}>
                  <TooltipPopup className='bg-popover text-popover-foreground border border-border px-2 py-1 shadow-sm'>
                    Add item (W)
                  </TooltipPopup>
                </TooltipPositioner>
              </TooltipPortal>
            </Tooltip>
          </TooltipProvider>
        ),
        discouraged: (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button size='default' variant='outline'>
                    ℹ
                  </Button>
                }
              />
              <TooltipPortal>
                <TooltipPositioner sideOffset={8}>
                  <TooltipPopup className='bg-popover text-popover-foreground border border-border p-2 space-y-1 shadow-sm'>
                    <div>Need assistance?</div>
                    <a href='#' className='text-primary underline block'>
                      Read Documentation
                    </a>
                  </TooltipPopup>
                </TooltipPositioner>
              </TooltipPortal>
            </Tooltip>
          </TooltipProvider>
        )
      }
    ]
  }
}
