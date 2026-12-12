import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogViewport
} from '@/components/ui/dialog'
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerPopup,
  DrawerPortal,
  DrawerTitle,
  DrawerViewport
} from '@/components/ui/drawer'

function DrawerResponsiveExample({ centeredDialog }: { centeredDialog: boolean }) {
  const [container, setContainer] = React.useState<HTMLDivElement | null>(null)
  const [open, setOpen] = React.useState(true)

  return (
    <div
      ref={setContainer}
      className='relative isolate h-64 w-full max-w-xs overflow-hidden rounded-(--radius) border border-border bg-muted [transform:translateZ(0)]'
    >
      <div className='absolute inset-x-0 top-0 z-10 border-b border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground'>
        Narrow viewport · activity details
      </div>
      {container &&
        (centeredDialog ? (
          <Dialog open={open} onOpenChange={setOpen} modal={false}>
            <DialogPortal container={container}>
              <DialogBackdrop className='!absolute !inset-0 !min-h-0 bg-foreground/20' />
              <DialogViewport className='!absolute !inset-0 flex items-center justify-center overflow-hidden p-3'>
                <DialogPopup className='!absolute !top-1/2 !left-1/2 !z-50 !-translate-x-1/2 !-translate-y-1/2 w-[calc(100%-1.5rem)] max-w-sm p-3'>
                  <DialogHeader>
                    <DialogTitle>Activity summary</DialogTitle>
                    <DialogDescription>Recent updates for this item.</DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose size='default'>Close</DialogClose>
                  </DialogFooter>
                </DialogPopup>
              </DialogViewport>
            </DialogPortal>
          </Dialog>
        ) : (
          <Drawer
            open={open}
            onOpenChange={setOpen}
            modal={false}
            swipeDirection='down'
            snapPoints={['148px', 1]}
            defaultSnapPoint='148px'
          >
            <DrawerPortal container={container}>
              <DrawerBackdrop className='!absolute !inset-0 !min-h-0 bg-foreground/20' />
              <DrawerViewport side='bottom' className='!absolute !inset-0 !z-auto overflow-hidden'>
                <DrawerPopup side='bottom' className='!max-h-full !rounded-t-(--radius) !border-b !px-4 !py-3'>
                  <DrawerContent>
                    <DrawerTitle>Activity summary</DrawerTitle>
                    <DrawerDescription>Recent updates for this item.</DrawerDescription>
                    <DrawerClose size='default' className='self-start'>
                      Close
                    </DrawerClose>
                  </DrawerContent>
                </DrawerPopup>
              </DrawerViewport>
            </DrawerPortal>
          </Drawer>
        ))}
      {!open && (
        <Button
          size='default'
          variant='outline'
          className='absolute inset-x-3 top-12 z-[60]'
          onClick={() => setOpen(true)}
        >
          Show preview
        </Button>
      )}
    </div>
  )
}

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  drawer: {
    Behavior: [
      {
        recommended: <DrawerResponsiveExample centeredDialog={false} />,
        discouraged: <DrawerResponsiveExample centeredDialog />
      }
    ]
  }
}
