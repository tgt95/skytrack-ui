import * as React from 'react'
import { ScrollArea, ScrollAreaViewport, ScrollAreaContent } from '@/components/ui/scroll-area'
import {
  ToastAction,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastRoot,
  ToastTitle,
  ToastViewport,
  createToastManager,
  useToastManager
} from '@/components/ui/toast'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

function ToastPractice({ items }: { items: ToastPreviewItem[] }) {
  const manager = React.useMemo(() => createToastManager(), [])
  const [container, setContainer] = React.useState<HTMLDivElement | null>(null)

  React.useEffect(() => {
    for (const { action, ...toast } of items) {
      manager.add({
        ...toast,
        timeout: 0,
        actionProps: action ? { children: 'Undo', onClick: () => manager.close(toast.id) } : undefined
      })
    }
    return () => items.forEach((item) => manager.close(item.id))
  }, [items, manager])

  return (
    <ToastProvider toastManager={manager} timeout={0}>
      <div ref={setContainer} className='relative min-h-28 w-full max-w-sm'>
        {container ? (
          <ToastPortal container={container}>
            <ToastViewport className='relative inset-auto z-auto mx-0 min-h-28 w-full max-w-sm flex-col gap-2 p-0'>
              <ToastPracticeItems />
            </ToastViewport>
          </ToastPortal>
        ) : null}
      </div>
    </ToastProvider>
  )
}

function ToastPracticeItems() {
  const { toasts } = useToastManager()

  return toasts.map((toast) => (
    <ToastRoot key={toast.id} toast={toast} layout='flat' className='relative inset-auto h-auto w-full max-w-sm'>
      <ToastContent>
        <div className='flex min-w-0 flex-1 flex-col gap-1'>
          <ToastTitle className='text-base' />
          <ToastDescription className='text-base' />
        </div>
        {toast.actionProps ? <ToastAction size='default' /> : null}
      </ToastContent>
    </ToastRoot>
  ))
}

function NotificationHistoryPractice() {
  return (
    <div className='w-full max-w-sm rounded-(--radius) border border-border bg-background p-4 text-foreground'>
      <h3 className='h4'>Notification history</h3>
      <ScrollArea className='mt-3 h-24 w-full'>
        <ScrollAreaViewport className='h-full'>
          <ScrollAreaContent className='space-y-3 p-2 text-base leading-normal'>
            <div className='border-b border-border pb-3'>
              <p className='font-medium'>Record deleted</p>
              <p className='text-muted-foreground'>Undo is no longer available.</p>
            </div>
            <div>
              <p className='font-medium'>Changes saved</p>
              <p className='text-muted-foreground'>Settings were updated.</p>
            </div>
          </ScrollAreaContent>
        </ScrollAreaViewport>
      </ScrollArea>
    </div>
  )
}

function ToastCompetitionPractice() {
  return (
    <div className='w-full max-w-sm space-y-2'>
      {COMPETING_TOASTS.map((toast) => (
        <ToastPractice key={toast.id} items={[toast]} />
      ))}
    </div>
  )
}

const SHORT_UNDO_TOASTS: ToastPreviewItem[] = [
  {
    id: 'undo-record-deletion',
    title: 'Record deleted',
    description: 'The record was removed from the workspace.',
    type: 'success',
    action: true
  }
]

const LONG_TOASTS: ToastPreviewItem[] = [
  {
    id: 'long-system-message',
    title: 'System update',
    description:
      'A record changed in another session and synchronized with the server. Review the full change history and assignment details before proceeding.',
    type: 'warning'
  }
]

const COMPETING_TOASTS: ToastPreviewItem[] = [
  { id: 'toast-one', title: 'Record updated', description: 'Assignment changed.', type: 'success' },
  { id: 'toast-two', title: 'Sync complete', description: 'Workspace is up to date.', type: 'success' },
  { id: 'toast-three', title: 'Review needed', description: 'A new update is available.', type: 'warning' }
]

type ToastPreviewItem = { id: string; title: string; description: string; type: string; action?: boolean }

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  toast: {
    Layout: [
      {
        recommended: <ToastPractice items={SHORT_UNDO_TOASTS} />,
        discouraged: <ToastPractice items={LONG_TOASTS} />
      },
      {
        recommended: <NotificationHistoryPractice />,
        discouraged: <ToastCompetitionPractice />
      }
    ]
  }
}
