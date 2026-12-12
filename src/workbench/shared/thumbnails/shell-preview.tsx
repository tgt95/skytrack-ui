import { type DemoMeta } from '@/workbench/shared/demo'

export function ComponentPlaceholder({ demo }: { demo: DemoMeta }) {
  const frame = 'flex h-44 w-full max-w-md overflow-hidden border border-border bg-background text-[8px]'
  const line = 'h-1.5 bg-muted-foreground/40'
  const active = 'h-1.5 bg-primary/80'

  if (demo.id === 'left-nav-shell')
    return (
      <div aria-hidden='true' className={frame}>
        <aside className='w-1/4 space-y-3 border-r border-border bg-muted/20 p-3'>
          <div className='h-2 w-3/4 bg-foreground/60' />
          <div className='h-3 bg-primary/20' />
          <div className={line} />
          <div className={line} />
        </aside>
        <div className='flex-1 p-4'>
          <div className='mb-4 h-2 w-1/3 bg-foreground/60' />
          <div className='grid grid-cols-2 gap-2'>
            <div className='h-12 border border-border bg-muted/15' />
            <div className='h-12 border border-border bg-muted/15' />
          </div>
          <div className='mt-3 h-10 border border-border bg-muted/15' />
        </div>
      </div>
    )

  if (demo.id === 'top-nav-shell')
    return (
      <div aria-hidden='true' className={`${frame} flex-col`}>
        <div className='flex h-8 items-center gap-4 border-b border-border bg-muted/20 px-3'>
          <div className='h-2 w-12 bg-foreground/60' />
          <div className={active + ' w-10'} />
          <div className={line + ' w-10'} />
          <div className={line + ' w-10'} />
          <div className='ml-auto h-3 w-8 bg-primary/50' />
        </div>
        <div className='flex-1 p-4'>
          <div className='mb-3 h-2 w-1/3 bg-foreground/60' />
          <div className='grid grid-cols-3 gap-2'>
            <div className='h-12 border border-border' />
            <div className='h-12 border border-border' />
            <div className='h-12 border border-border' />
          </div>
        </div>
      </div>
    )

  if (demo.id === 'combined-shell')
    return (
      <div aria-hidden='true' className={`${frame} flex-col`}>
        <div className='flex h-7 items-center gap-3 border-b border-border bg-muted/20 px-3'>
          <div className='h-2 w-12 bg-foreground/60' />
          <div className={active + ' w-12'} />
          <div className={line + ' w-12'} />
        </div>
        <div className='flex min-h-0 flex-1'>
          <aside className='w-1/5 space-y-2 border-r border-border p-2'>
            <div className={active + ' w-full'} />
            <div className={line + ' w-full'} />
            <div className={line + ' w-4/5'} />
          </aside>
          <div className='flex-1 p-3'>
            <div className='mb-3 h-2 w-1/3 bg-foreground/60' />
            <div className='grid grid-cols-2 gap-2'>
              <div className='h-10 border border-border' />
              <div className='h-10 border border-border' />
            </div>
          </div>
          <aside className='w-1/5 border-l border-border bg-muted/10 p-2'>
            <div className={line + ' w-full'} />
            <div className='mt-2 h-8 border border-border' />
          </aside>
        </div>
      </div>
    )

  if (demo.id === 'multi-pane-shell')
    return (
      <div aria-hidden='true' className={frame}>
        <aside className='w-1/3 space-y-2 border-r border-border bg-muted/10 p-2'>
          <div className={active + ' w-full'} />
          <div className={line + ' w-4/5'} />
          <div className={line + ' w-full'} />
          <div className={line + ' w-3/4'} />
        </aside>
        <div className='flex-1 p-3'>
          <div className='mb-3 h-2 w-1/2 bg-foreground/60' />
          <div className='h-2 w-full bg-muted-foreground/35' />
          <div className='mt-2 h-2 w-4/5 bg-muted-foreground/25' />
          <div className='mt-4 h-14 border border-border bg-muted/10' />
        </div>
      </div>
    )

  if (demo.id === 'multi-tab-shell')
    return (
      <div aria-hidden='true' className={`${frame} flex-col`}>
        <div className='flex h-8 items-end gap-4 border-b border-border px-3'>
          <div className={active + ' mb-0.5 w-12'} />
          <div className={line + ' mb-0.5 w-12'} />
          <div className={line + ' mb-0.5 w-12'} />
        </div>
        <div className='flex flex-1'>
          <aside className='w-1/4 space-y-2 border-r border-border p-2'>
            <div className={active + ' w-full'} />
            <div className={line + ' w-4/5'} />
            <div className={line + ' w-full'} />
          </aside>
          <div className='flex-1 p-4'>
            <div className='mb-3 h-2 w-1/3 bg-foreground/60' />
            <div className='h-12 border border-border' />
          </div>
        </div>
      </div>
    )

  if (demo.id === 'canvas-shell')
    return (
      <div aria-hidden='true' className={frame}>
        <aside className='w-7 border-r border-border bg-muted/20 p-1'>
          <div className='mb-2 h-3 border border-border' />
          <div className='mb-2 h-3 border border-border' />
          <div className='h-3 border border-border' />
        </aside>
        <div className='relative flex-1 bg-muted/10'>
          <div className='absolute left-1/4 top-1/4 h-8 w-12 border border-primary/70 bg-card' />
          <div className='absolute right-1/4 top-1/2 h-8 w-12 border border-border bg-card' />
          <div className='absolute bottom-2 left-1/3 h-1.5 w-1/3 bg-muted-foreground/30' />
        </div>
        <aside className='w-1/5 border-l border-border p-2'>
          <div className='mb-2 h-2 w-3/4 bg-foreground/50' />
          <div className={line + ' w-full'} />
          <div className='mt-2 h-5 border border-border' />
        </aside>
      </div>
    )

  if (demo.id === 'command-first-shell')
    return (
      <div aria-hidden='true' className='w-full max-w-sm border border-primary/60 bg-card p-3 shadow-lg'>
        <div className='mb-3 border-b border-border pb-2'>
          <div className={line + ' w-3/4'} />
        </div>
        <div className='mb-2 h-1.5 w-1/4 bg-foreground/50' />
        <div className='mb-1 h-5 bg-primary/20 px-2'>
          <div className={`${active} mt-2 w-2/3`} />
        </div>
        <div className='h-5 px-2'>
          <div className={`${line} mt-2 w-1/2`} />
        </div>
        <div className='mt-2 h-px bg-border' />
        <div className='mt-2 h-1.5 w-1/5 bg-foreground/50' />
      </div>
    )

  return (
    <div aria-hidden='true' className={frame}>
      <div className='flex-1 p-4'>
        <div className='mb-4 h-2 w-1/3 bg-foreground/60' />
        <div className='grid grid-cols-2 gap-2'>
          <div className='h-12 border border-border bg-muted/15' />
          <div className='h-12 border border-border bg-muted/15' />
        </div>
        <div className='mt-3 h-10 border border-border bg-muted/15' />
      </div>
    </div>
  )
}
