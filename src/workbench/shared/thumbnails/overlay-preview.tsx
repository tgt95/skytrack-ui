import { type DemoMeta } from '@/workbench/shared/demo'

export function OverlayThumbnail({ demo }: { demo: DemoMeta }) {
  const isModal = demo.id === 'dialog' || demo.id === 'alert-dialog'
  const isDrawer = demo.id === 'drawer'
  const isToast = demo.id === 'toast'
  const isTooltip = demo.id === 'tooltip'
  const isPopover = demo.id === 'popover'
  const label = isModal ? (demo.id === 'dialog' ? 'Dialog' : 'Discard changes?') : demo.title

  return (
    <div
      aria-hidden='true'
      className='relative flex h-44 w-full max-w-md items-center justify-center overflow-hidden border border-border bg-muted/25 p-0'
    >
      <div className='absolute inset-0 border border-border/70 bg-background/70' />
      {!isToast && !isTooltip && !isPopover && !isDrawer && <div className='absolute inset-5 bg-background/55' />}
      {isModal && (
        <div className='relative z-10 w-44 border border-primary/60 bg-card p-3 shadow-lg'>
          <div className='mb-3 h-2 w-20 bg-foreground/70' />
          <div className='mb-2 h-1.5 w-full bg-muted-foreground/40' />
          <div className='mb-3 h-1.5 w-3/4 bg-muted-foreground/30' />
          <div className='flex justify-end gap-2'>
            <span className='h-2 w-8 bg-muted' />
            <span className='h-2 w-9 bg-primary/80' />
          </div>
        </div>
      )}
      {isDrawer && (
        <div className='absolute inset-y-5 right-5 z-10 w-36 border-l border-primary/50 bg-card p-3 shadow-lg'>
          <div className='mb-4 h-2 w-16 bg-foreground/70' />
          <div className='space-y-2'>
            <div className='h-1.5 w-full bg-muted-foreground/35' />
            <div className='h-1.5 w-4/5 bg-muted-foreground/30' />
            <div className='h-1.5 w-3/4 bg-muted-foreground/30' />
          </div>
        </div>
      )}
      {isPopover && (
        <>
          <div className='relative z-10 h-7 w-20 border border-input bg-background' />
          <div className='absolute left-1/2 top-7 z-20 w-36 -translate-x-1/2 border border-border bg-popover p-3 shadow-lg'>
            <div className='mb-2 h-1.5 w-16 bg-foreground/60' />
            <div className='h-1.5 w-full bg-muted-foreground/30' />
          </div>
        </>
      )}
      {isTooltip && (
        <>
          <div className='relative z-10 h-7 w-20 border border-input bg-background' />
          <div className='absolute left-1/2 top-7 z-20 -translate-x-1/2 bg-foreground px-3 py-2 text-[10px] text-background shadow-lg'>
            Helpful hint
          </div>
        </>
      )}
      {isToast && (
        <div className='absolute bottom-7 right-7 z-10 w-44 border border-border bg-card p-3 shadow-lg'>
          <div className='mb-2 h-2 w-20 bg-foreground/70' />
          <div className='h-1.5 w-full bg-muted-foreground/35' />
        </div>
      )}
      {!isModal && !isDrawer && !isToast && !isTooltip && !isPopover && (
        <div className='relative z-10 w-36 border border-primary/50 bg-card p-3 shadow-lg'>
          <div className='mb-2 h-2 w-16 bg-foreground/70' />
          <div className='h-1.5 w-full bg-muted-foreground/35' />
        </div>
      )}
      <span className='sr-only'>{label} open over the demo surface</span>
    </div>
  )
}
