import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export const alertVariants = cva('relative flex w-full items-start gap-3 rounded-(--radius) border p-4 text-sm', {
  variants: {
    variant: {
      default: 'border-border-strong/40 bg-muted/30 text-foreground [&>svg]:text-muted-foreground',
      info: 'border-info/30 bg-info-subtle text-foreground [&>svg]:text-info',
      success: 'border-success/30 bg-success-subtle text-foreground [&>svg]:text-success',
      warning: 'border-warning/30 bg-warning-subtle text-foreground [&>svg]:text-warning',
      destructive: 'border-destructive/30 bg-destructive-subtle text-foreground [&>svg]:text-destructive'
    }
  },
  defaultVariants: { variant: 'default' }
})

export type AlertProps = React.ComponentProps<'div'> & VariantProps<typeof alertVariants>

function Alert({ className, variant, role = 'alert', ...props }: AlertProps) {
  return <div data-slot='alert' role={role} className={cn(alertVariants({ variant }), className)} {...props} />
}

function AlertTitle({ className, ...props }: React.ComponentProps<'h5'>) {
  return (
    <div data-slot='alert-title' className={cn('font-medium tracking-tight text-foreground', className)} {...props} />
  )
}

function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='alert-description'
      className={cn('text-sm text-muted-foreground [&_p]:leading-relaxed', className)}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='alert-action' className={cn('ml-auto shrink-0 self-center', className)} {...props} />
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
