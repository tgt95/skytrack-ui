import * as React from 'react'
import { Separator as BaseSeparator } from '@base-ui/react/separator'
import { cn } from '@/lib/utils'

type SeparatorProps = React.ComponentProps<typeof BaseSeparator> & {
  variant?: 'default' | 'section'
  shadowPosition?: 'top' | 'bottom'
}

function Separator({
  className,
  orientation = 'horizontal',
  variant = 'default',
  shadowPosition = 'top',
  ...props
}: SeparatorProps) {
  const sectionClasses =
    variant === 'section' && orientation === 'horizontal'
      ? cn(
          'h-2 w-full bg-border',
          shadowPosition === 'top'
            ? 'border-t-2 border-black/10 dark:border-black/25'
            : 'border-b-2 border-black/10 dark:border-black/25'
        )
      : orientation === 'horizontal'
        ? 'h-px w-full'
        : 'h-full w-px'

  return (
    <BaseSeparator
      data-slot='separator'
      orientation={orientation}
      className={cn('shrink-0 bg-border', sectionClasses, className)}
      {...props}
    />
  )
}

export { Separator }
