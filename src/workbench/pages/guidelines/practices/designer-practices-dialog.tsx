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

function DialogActionExample({ equalActions }: { equalActions: boolean }) {
  return (
    <div className='w-full max-w-sm rounded-(--radius) border border-border bg-background p-4 text-foreground shadow-sm'>
      <DialogHeader>
        <div className='h5 font-medium text-foreground'>Update project settings</div>
        <div className='text-muted-foreground'>Review the project details before saving.</div>
      </DialogHeader>
      <DialogFooter className='mt-4 flex-row justify-end gap-2'>
        <Button size='default' variant={equalActions ? 'default' : 'outline'}>
          Cancel
        </Button>
        <Button size='default'>Save changes</Button>
      </DialogFooter>
    </div>
  )
}

function DialogUnsavedChangesExample({ nestedConfirmation }: { nestedConfirmation: boolean }) {
  const [portalContainer, setPortalContainer] = React.useState<HTMLDivElement | null>(null)
  const [parentOpen, setParentOpen] = React.useState(true)
  const [confirmationOpen, setConfirmationOpen] = React.useState(true)

  return (
    <div
      ref={setPortalContainer}
      className='relative isolate min-h-56 w-full max-w-sm overflow-hidden rounded-(--radius) border border-border bg-background text-foreground shadow-sm [transform:translateZ(0)]'
    >
      {portalContainer && (
        <Dialog open={parentOpen} onOpenChange={setParentOpen} modal={false}>
          <DialogPortal container={portalContainer} className='relative z-10'>
            <DialogPopup className='!absolute !top-3 !left-3 !z-10 !w-[calc(100%-1.5rem)] !max-w-none !translate-x-0 !translate-y-0 p-3 shadow-sm'>
              <DialogHeader>
                <DialogTitle>Update document</DialogTitle>
                <DialogDescription>Changes have not been saved yet.</DialogDescription>
              </DialogHeader>
              {nestedConfirmation ? (
                <>
                  <p className='text-muted-foreground'>The draft stays open beneath a second confirmation.</p>
                  <Dialog open={confirmationOpen} onOpenChange={setConfirmationOpen}>
                    <DialogPortal container={portalContainer} className='relative z-50'>
                      <DialogBackdrop className='!absolute !inset-0 !z-20 !min-h-0 bg-background/60' />
                      <DialogViewport className='!absolute !inset-0 !z-20 flex items-center justify-center overflow-hidden p-3'>
                        <DialogPopup className='!absolute !top-1/2 !left-1/2 !z-30 !-translate-x-1/2 !-translate-y-1/2 w-[calc(100%-1.5rem)] max-w-sm p-3'>
                          <DialogHeader>
                            <DialogTitle>Discard changes?</DialogTitle>
                            <DialogDescription>Your unsaved edits will be lost.</DialogDescription>
                          </DialogHeader>
                          <DialogFooter className='flex-row justify-end gap-2'>
                            <DialogClose size='default' variant='outline'>
                              Keep editing
                            </DialogClose>
                            <DialogClose size='default' variant='destructive' onClick={() => setParentOpen(false)}>
                              Discard
                            </DialogClose>
                          </DialogFooter>
                        </DialogPopup>
                      </DialogViewport>
                    </DialogPortal>
                  </Dialog>
                </>
              ) : (
                <>
                  <div className='rounded-(--radius) border border-border bg-muted p-3'>
                    <p className='font-medium'>Discard unsaved changes?</p>
                    <p className='text-muted-foreground'>Review the consequence without opening another dialog.</p>
                  </div>
                  <DialogFooter className='flex-row justify-end gap-2'>
                    <DialogClose size='default' variant='outline'>
                      Keep editing
                    </DialogClose>
                    <DialogClose size='default' variant='destructive'>
                      Discard
                    </DialogClose>
                  </DialogFooter>
                </>
              )}
            </DialogPopup>
          </DialogPortal>
        </Dialog>
      )}
      {!parentOpen && (
        <Button
          size='default'
          variant='outline'
          className='absolute inset-x-3 top-3 z-40'
          onClick={() => {
            setConfirmationOpen(true)
            setParentOpen(true)
          }}
        >
          Show preview
        </Button>
      )}
    </div>
  )
}

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  dialog: {
    Layout: [
      {
        recommended: <DialogActionExample equalActions={false} />,
        discouraged: <DialogActionExample equalActions />
      },
      {
        recommended: <DialogUnsavedChangesExample nestedConfirmation={false} />,
        discouraged: <DialogUnsavedChangesExample nestedConfirmation />
      }
    ]
  }
}
