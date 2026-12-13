import { useState, type ReactNode } from 'react'
import { ArrowsOutIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogViewport
} from '@/components/ui/dialog'

export function FullscreenPreview({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant='outline' size='sm' onClick={() => setOpen(true)}>
        <ArrowsOutIcon />
        Fullscreen
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogPortal>
          <DialogBackdrop />
          <DialogViewport className='grid p-2'>
            <DialogPopup className='top-2 left-2 h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] max-w-none translate-x-0 translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-none'>
              <header className='flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-3'>
                <DialogTitle>{title}</DialogTitle>
                <DialogClose variant='outline'>Close fullscreen</DialogClose>
              </header>
              <div className='flex min-h-0 min-w-0 flex-1 overflow-auto p-4 sm:p-6 [&_[data-shell-demo-frame]]:h-full'>
                {children}
              </div>
            </DialogPopup>
          </DialogViewport>
        </DialogPortal>
      </Dialog>
    </>
  )
}
