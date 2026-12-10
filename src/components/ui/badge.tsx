import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export const badgeVariants = cva('uppercase tracking-wide', {
  variants: {
    status: {
      default: 'bg-muted text-foreground',
      success: 'bg-success text-(--foreground-inverse)',
      warning: 'bg-warning text-(--foreground-inverse)',
      error: 'bg-destructive text-(--foreground-inverse)',
      info: 'bg-info text-(--foreground-inverse)',
      processing: 'bg-primary text-primary-foreground'
    },
    size: {
      default: 'h-5 min-w-5 px-1.5 text-xs',
      sm: 'h-4 min-w-4 px-1 text-[11px]'
    }
  },
  defaultVariants: { status: 'default', size: 'default' }
})

type BadgeStatusKey = NonNullable<VariantProps<typeof badgeVariants>['status']>

const SUBTLE_STATUS_CLASSES: Record<BadgeStatusKey, string> = {
  default: 'border border-border bg-card-nested text-muted-foreground',
  success: 'border border-success/30 bg-success-subtle text-success',
  warning: 'border border-warning/30 bg-warning-subtle text-warning',
  error: 'border border-destructive/30 bg-destructive-subtle text-destructive',
  info: 'border border-info/30 bg-info-subtle text-info',
  processing: 'border border-primary/30 bg-primary/10 text-primary'
}

const OUTLINE_STATUS_CLASS = 'border border-input bg-background text-foreground'

export type BadgeProps = React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & {
    /** Visual style of the badge: solid (`default`), bordered (`outline`), or tinted (`subtle`). */
    variant?: 'default' | 'outline' | 'subtle'
    /** Count rendered inside the pill. Omit it when using `dot`. */
    count?: React.ReactNode
    /** A numeric count above this renders as `{maxCount}+`. Default 99. */
    maxCount?: number
    /** Render a count of 0 instead of hiding the badge. Default false. */
    showZero?: boolean
    /** Render a 6px status dot instead of the count. Ignores `count` and `size`. */
    dot?: boolean
    animationPing?: boolean
  }

/** Numeric counts above `maxCount` collapse to `{maxCount}+`; anything else passes through. */
function formatCount(count: React.ReactNode, maxCount: number): React.ReactNode {
  if (typeof count === 'number' && count > maxCount) return `${maxCount}+`
  return count
}

/**
 * Count / dot / status badge.
 * Two modes: anchor (`<Badge count={n}><Icon/></Badge>`) vs label pill (`<Badge count='text' />`).
 *
 * `className` targets the PILL (the count or dot), never the anchor wrapper — size the
 * anchor through `children`. With no `children` the pill renders standalone (inline, not
 * absolutely positioned); with `children` it is anchored to the child's top-end corner.
 * Any other span props (`id`, `aria-label`, handlers, ...) land on the pill.
 */
function Badge({
  className,
  status,
  variant,
  size,
  count,
  maxCount = 99,
  showZero = false,
  dot = false,
  animationPing = false,
  children,
  ...props
}: BadgeProps) {
  const standaloneVariant = variant !== undefined && count == null
  const value = formatCount(count ?? (standaloneVariant ? children : undefined), maxCount)
  const visible = dot || (value != null && (showZero || value !== 0))
  if (!visible) return standaloneVariant ? null : <>{children}</> // no badge: render the anchor alone, zero DOM change
  const pill = (
    <span
      data-slot='badge-count'
      className={cn(
        'relative inline-flex items-center justify-center leading-none font-medium tabular-nums',
        // Dot keeps the solid status color and drops size so `size-1.5` wins.
        dot
          ? cn('size-1.5 p-0 rounded-full', badgeVariants({ status, size: null }))
          : variant === 'outline'
            ? cn(OUTLINE_STATUS_CLASS, badgeVariants({ status: null, size }))
            : variant === 'subtle'
              ? cn(SUBTLE_STATUS_CLASSES[status ?? 'default'], badgeVariants({ status: null, size }))
              : cn('', badgeVariants({ status, size })),
        className
      )}
      {...props}
    >
      {dot ? null : value}
      {animationPing ? <span aria-hidden className='absolute inset-0 animate-ping bg-primary/40' /> : null}
    </span>
  )
  if (children == null || standaloneVariant) return pill // standalone: inline pill, NOT absolute
  return (
    // anchored: supra top-end, RTL-safe logical props
    <span data-slot='badge' className='relative inline-flex shrink-0'>
      {children}
      <span className='absolute top-0 inset-e-0 translate-x-1/2 -translate-y-1/2'>{pill}</span>
    </span>
  )
}

export { Badge }
