import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import * as React from 'react'
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuPortal,
  ContextMenuPositioner,
  ContextMenuSeparator,
  ContextMenuTrigger
} from '@/components/ui/context-menu'

function ContextMenuPracticeExample({ deleteLast }: { deleteLast: boolean }) {
  const [container, setContainer] = React.useState<HTMLDivElement | null>(null)
  const [anchor, setAnchor] = React.useState<HTMLDivElement | null>(null)
  const [open, setOpen] = React.useState(true)

  return (
    <div
      ref={setContainer}
      className='relative isolate min-h-48 w-full max-w-md rounded-(--radius) border border-border bg-muted p-3 [transform:translateZ(0)]'
    >
      <ContextMenu open={Boolean(anchor) && open} onOpenChange={(nextOpen) => setOpen(nextOpen)}>
        <ContextMenuTrigger
          ref={setAnchor}
          className='flex min-h-10 w-full items-center rounded-(--radius) border border-border bg-background px-3 text-left text-foreground'
        >
          Record R-1042
        </ContextMenuTrigger>
        {container && anchor && (
          <ContextMenuPortal container={container}>
            <ContextMenuPositioner anchor={anchor} side='bottom' align='start' sideOffset={4}>
              <ContextMenuPopup className='w-48'>
                <ContextMenuItem>Edit record</ContextMenuItem>
                {deleteLast ? (
                  <>
                    <ContextMenuItem>Duplicate record</ContextMenuItem>
                    <ContextMenuSeparator />
                    <ContextMenuItem variant='destructive'>Delete record</ContextMenuItem>
                  </>
                ) : (
                  <>
                    <ContextMenuItem variant='destructive'>Delete record</ContextMenuItem>
                    <ContextMenuItem>Duplicate record</ContextMenuItem>
                  </>
                )}
              </ContextMenuPopup>
            </ContextMenuPositioner>
          </ContextMenuPortal>
        )}
      </ContextMenu>
    </div>
  )
}

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'context-menu': {
    Content: [
      {
        recommended: <ContextMenuPracticeExample deleteLast />,
        discouraged: <ContextMenuPracticeExample deleteLast={false} />
      }
    ]
  }
}
