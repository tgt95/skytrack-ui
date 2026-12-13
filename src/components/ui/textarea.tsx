import * as React from 'react'
import { cn } from '@/lib/utils'
import { focusRingInset } from '@/lib/focus-ring'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot='textarea'
      className={cn(
        'flex min-h-24 w-full min-w-0 resize-y rounded-(--radius) border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs transition-colors',
        'placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'aria-invalid:border-destructive aria-invalid:ring-destructive/20',
        focusRingInset,
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
