import * as React from 'react'
import { CircleNotchIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

type SpinnerProps = React.ComponentProps<typeof CircleNotchIcon>

function Spinner({ className, role = 'status', 'aria-label': ariaLabel = 'Loading', ...props }: SpinnerProps) {
  return (
    <CircleNotchIcon
      data-slot='spinner'
      role={role}
      aria-label={ariaLabel}
      className={cn('size-4 animate-spin motion-reduce:animate-none text-current', className)}
      {...props}
    />
  )
}

export { Spinner }
export type { SpinnerProps }
