import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleTrigger, CollapsiblePanel } from '@/components/ui/collapsible'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  collapsible: {
    Behavior: [
      {
        recommended: (
          <Collapsible defaultOpen={false} className='w-full max-w-md space-y-1.5'>
            <CollapsibleTrigger
              render={
                <Button variant='ghost' size='default'>
                  Show advanced settings
                </Button>
              }
            />
            <CollapsiblePanel className='space-y-1 pt-1 text-muted-foreground'>
              <div>Sync interval: 500 ms</div>
              <div>Status updates: Enabled</div>
            </CollapsiblePanel>
          </Collapsible>
        ),
        discouraged: (
          <Collapsible
            defaultOpen={false}
            className='w-full max-w-md border border-destructive/30 p-2 rounded-(--radius) space-y-1.5'
          >
            <div className='text-destructive font-medium'>Required approval (Hidden)</div>
            <CollapsibleTrigger
              render={
                <Button variant='ghost' size='default'>
                  Reveal required authorization
                </Button>
              }
            />
            <CollapsiblePanel className='space-y-1 pt-1 text-muted-foreground'>
              <div>Mandatory manager sign-off required before submit</div>
            </CollapsiblePanel>
          </Collapsible>
        )
      }
    ]
  }
}
