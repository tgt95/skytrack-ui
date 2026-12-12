import { useEffect, type HTMLAttributes } from 'react'
import { CheckCircleIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { ShinyText } from '@/components/ui/shiny-text'
import { Spinner } from '@/components/ui/spinner'

const SUCCESS_DISPLAY_DURATION = 1500

type InlineLoadingStatus = 'inactive' | 'active' | 'finished' | 'error'

type InlineLoadingProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  status?: InlineLoadingStatus
  label?: string
  successLabel?: string
  onSuccess?: () => void
}

function InlineLoading({
  status = 'active',
  label = 'Loading',
  successLabel = 'Complete',
  onSuccess,
  className,
  ...props
}: InlineLoadingProps) {
  useEffect(() => {
    if (status !== 'finished' || !onSuccess) return

    const timeout = window.setTimeout(onSuccess, SUCCESS_DISPLAY_DURATION)
    return () => window.clearTimeout(timeout)
  }, [onSuccess, status])

  if (status === 'inactive' || status === 'error') return null

  return (
    <div
      {...props}
      data-slot='inline-loading'
      data-status={status}
      role='status'
      aria-atomic='true'
      className={cn('inline-flex items-center gap-2 text-sm text-muted-foreground', className)}
    >
      {status === 'active' ? (
        <>
          <Spinner aria-hidden='true' role='presentation' />
          <ShinyText>{label}</ShinyText>
        </>
      ) : (
        <>
          <CheckCircleIcon aria-hidden='true' className='size-4 shrink-0 text-success' />
          <span>{successLabel}</span>
        </>
      )}
    </div>
  )
}

export { InlineLoading }
export type { InlineLoadingProps, InlineLoadingStatus }
