import * as React from 'react'
import {
  Group as ResizablePrimitiveGroup,
  Panel as ResizablePrimitivePanel,
  Separator as ResizablePrimitiveSeparator
} from 'react-resizable-panels'
import { cn } from '@/lib/utils'

const ResizableContext = React.createContext<'horizontal' | 'vertical'>('horizontal')

function ResizablePanelGroup({
  className,
  orientation = 'horizontal',
  resizeTargetMinimumSize = { coarse: 48, fine: 40 },
  ...props
}: React.ComponentProps<typeof ResizablePrimitiveGroup>) {
  return (
    <ResizableContext.Provider value={orientation}>
      <ResizablePrimitiveGroup
        data-slot='resizable-panel-group'
        data-orientation={orientation}
        orientation={orientation}
        resizeTargetMinimumSize={resizeTargetMinimumSize}
        className={cn('h-full w-full', className)}
        {...props}
      />
    </ResizableContext.Provider>
  )
}

function ResizablePanel({ className, ...props }: React.ComponentProps<typeof ResizablePrimitivePanel>) {
  return <ResizablePrimitivePanel data-slot='resizable-panel' className={cn('min-h-0 min-w-0', className)} {...props} />
}

type ResizableHandleProps = React.ComponentProps<typeof ResizablePrimitiveSeparator> & {
  withHandle?: boolean
}

function ResizableHandle({ className, withHandle, ...props }: ResizableHandleProps) {
  const orientation = React.useContext(ResizableContext)

  return (
    <ResizablePrimitiveSeparator
      data-slot='resizable-handle'
      data-orientation={orientation === 'horizontal' ? 'vertical' : 'horizontal'}
      className={cn(
        "relative z-50 flex shrink-0 items-center justify-center bg-border outline-none transition-colors hover:bg-primary focus-visible:bg-primary/40 focus-visible:ring-1 focus-visible:ring-primary before:absolute before:bg-transparent before:content-['']",
        orientation === 'horizontal'
          ? 'h-full w-px cursor-col-resize before:inset-y-0 before:left-1/2 before:w-12 before:-translate-x-1/2'
          : 'h-px w-full cursor-row-resize before:inset-x-0 before:top-1/2 before:h-12 before:-translate-y-1/2',
        className
      )}
      {...props}
    >
      {withHandle && (
        <span
          data-slot='resizable-handle-grip'
          className='pointer-events-none absolute z-10 flex h-5 w-4 items-center justify-center rounded-[var(--radius)] border border-border bg-background text-muted-foreground'
        >
          <span
            className={cn(
              'flex items-center justify-center',
              orientation === 'horizontal' ? 'h-3 flex-row gap-0.5' : 'w-3 flex-col gap-0.5'
            )}
          >
            <span className={cn('bg-current', orientation === 'horizontal' ? 'h-3 w-px' : 'h-px w-3')} />
            <span className={cn('bg-current', orientation === 'horizontal' ? 'h-3 w-px' : 'h-px w-3')} />
          </span>
        </span>
      )}
    </ResizablePrimitiveSeparator>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
export type { ResizableHandleProps }
