import * as React from 'react'
import { CheckIcon, ExclamationMarkIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

export type ProgressStepStatus = 'complete' | 'current' | 'upcoming' | 'error' | 'disabled'
export type ProgressIndicatorOrientation = 'horizontal' | 'vertical'

export type ProgressIndicatorStep = {
  label: string
  description?: string
  optional?: boolean
  status?: ProgressStepStatus
}

export type ProgressIndicatorAlignment = 'start' | 'center'
export type ProgressIndicatorVariant = 'default' | 'inline'

export type ProgressStepIndicatorProps = React.ComponentProps<'ol'> & {
  steps: ProgressIndicatorStep[]
  currentStep?: number
  orientation?: ProgressIndicatorOrientation
  /** Align each horizontal step marker and its text to the start or center of its column. */
  alignment?: ProgressIndicatorAlignment
  /** Visual density and layout: `default` stacked markers or `inline` compact stage bar. */
  variant?: ProgressIndicatorVariant
  /** Optional callback to make steps clickable (used by `inline` stage bars). */
  onStepChange?: (index: number) => void
}

function getStepStatus(step: ProgressIndicatorStep, index: number, currentStep: number): ProgressStepStatus {
  return step.status ?? (index < currentStep ? 'complete' : index === currentStep ? 'current' : 'upcoming')
}

const markerClasses: Record<ProgressStepStatus, string> = {
  complete: 'border-primary bg-primary text-primary-foreground',
  current: 'border-primary bg-background text-primary',
  upcoming: 'border-border bg-background text-muted-foreground',
  error: 'border-destructive bg-background text-destructive',
  disabled: 'border-border bg-card-nested text-muted-foreground'
}

const inlineMarkerClasses: Record<ProgressStepStatus, string> = {
  complete: 'border-primary bg-primary text-primary-foreground',
  current: 'border-transparent bg-primary text-primary-foreground',
  upcoming: 'border-border bg-muted text-muted-foreground',
  error: 'border-destructive bg-background text-destructive',
  disabled: 'border-border bg-card-nested text-muted-foreground opacity-60'
}

function ProgressStepIndicator({
  steps,
  currentStep = 0,
  orientation = 'horizontal',
  alignment = 'start',
  variant = 'default',
  onStepChange,
  className,
  'aria-label': ariaLabel = 'Progress',
  ...props
}: ProgressStepIndicatorProps) {
  const safeCurrentStep = Math.min(Math.max(currentStep, 0), Math.max(steps.length - 1, 0))

  if (variant === 'inline') {
    return (
      <ol
        aria-label={ariaLabel}
        data-slot='progress-indicator'
        data-variant='inline'
        data-orientation='horizontal'
        className={cn('inline-flex items-center gap-3', className)}
        {...props}
      >
        {steps.map((step, index) => {
          const status = getStepStatus(step, index, safeCurrentStep)
          const isCurrent = status === 'current'
          const isComplete = status === 'complete'
          const isError = status === 'error'
          const isDisabled = status === 'disabled'
          const isLast = index === steps.length - 1
          const MarkerIcon = isComplete ? CheckIcon : isError ? ExclamationMarkIcon : null
          const stepContent = (
            <>
              <span
                aria-hidden='true'
                className={cn(
                  'inline-flex size-4.5 shrink-0 items-center justify-center rounded-full border text-[0.6875rem] font-bold leading-none',
                  inlineMarkerClasses[status]
                )}
              >
                {MarkerIcon ? <MarkerIcon className='size-3' weight='bold' /> : index + 1}
              </span>
              <span
                className={cn(
                  'text-sm font-semibold whitespace-nowrap',
                  isCurrent
                    ? 'text-primary'
                    : isError
                      ? 'text-destructive'
                      : isComplete
                        ? 'text-foreground'
                        : 'text-muted-foreground'
                )}
              >
                <span className='sr-only'>
                  {isComplete
                    ? 'Completed: '
                    : isCurrent
                      ? 'Current: '
                      : isError
                        ? 'Error: '
                        : isDisabled
                          ? 'Unavailable: '
                          : 'Not started: '}
                </span>
                {step.label}
              </span>
              {isCurrent && (
                <span
                  aria-hidden='true'
                  className='absolute right-0 bottom-0 left-0 h-0.5 rounded-(--radius) bg-primary'
                />
              )}
            </>
          )

          return (
            <li
              key={`${step.label}-${index}`}
              data-status={status}
              aria-current={isCurrent ? 'step' : undefined}
              aria-disabled={isDisabled || undefined}
              className='flex items-center gap-3'
            >
              {onStepChange ? (
                <button
                  type='button'
                  disabled={isDisabled}
                  onClick={() => onStepChange(index)}
                  className='relative inline-flex cursor-pointer items-center gap-2 py-2.5 px-1 transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-55'
                >
                  {stepContent}
                </button>
              ) : (
                <span className='relative inline-flex items-center gap-2 py-2.5 px-1'>{stepContent}</span>
              )}
              {!isLast && (
                <span aria-hidden='true' className={cn('h-px w-6 shrink-0 bg-border', isComplete && 'bg-primary')} />
              )}
            </li>
          )
        })}
      </ol>
    )
  }

  return (
    <ol
      aria-label={ariaLabel}
      data-slot='progress-indicator'
      data-orientation={orientation}
      className={cn('w-full', orientation === 'horizontal' ? 'flex items-start' : 'flex flex-col', className)}
      {...props}
    >
      {steps.map((step, index) => {
        const status = getStepStatus(step, index, safeCurrentStep)
        const isCurrent = status === 'current'
        const isComplete = status === 'complete'
        const isError = status === 'error'
        const isLast = index === steps.length - 1
        const MarkerIcon = isComplete ? CheckIcon : isError ? ExclamationMarkIcon : null

        return (
          <li
            key={`${step.label}-${index}`}
            data-status={status}
            aria-current={isCurrent ? 'step' : undefined}
            aria-disabled={status === 'disabled' || undefined}
            className={cn('min-w-0', orientation === 'horizontal' ? 'flex flex-1 flex-col gap-2' : 'flex gap-3')}
          >
            <div
              className={cn(
                'flex',
                orientation === 'horizontal'
                  ? cn('relative w-full items-center', alignment === 'center' && 'justify-center')
                  : 'flex-col items-center'
              )}
            >
              <span
                aria-hidden='true'
                className={cn(
                  'flex size-7 shrink-0 items-center justify-center rounded-full border text-sm font-medium',
                  markerClasses[status]
                )}
              >
                {MarkerIcon ? <MarkerIcon className='size-4' weight='bold' /> : index + 1}
              </span>
              {!isLast && (
                <span
                  aria-hidden='true'
                  className={cn(
                    'bg-border',
                    isComplete && 'bg-primary',
                    orientation === 'horizontal'
                      ? alignment === 'center'
                        ? 'absolute left-[calc(50%+14px)] right-[calc(-50%+14px)] top-1/2 h-px -translate-y-1/2'
                        : 'mx-2 h-px min-w-3 flex-1'
                      : 'my-1 h-full min-h-5 w-px'
                  )}
                />
              )}
            </div>
            <div
              className={cn(
                'min-w-0',
                orientation === 'horizontal' && alignment === 'start' && !isLast && 'pe-4',
                orientation === 'vertical' && 'pb-4',
                orientation === 'horizontal' && alignment === 'center' && 'text-center'
              )}
            >
              <p
                className={cn(
                  'text-base font-medium leading-7',
                  status === 'disabled' ? 'text-muted-foreground' : 'text-foreground',
                  isError && 'text-destructive'
                )}
              >
                <span className='sr-only'>
                  {status === 'complete'
                    ? 'Completed: '
                    : status === 'current'
                      ? 'Current: '
                      : status === 'error'
                        ? 'Error: '
                        : status === 'disabled'
                          ? 'Unavailable: '
                          : 'Not started: '}
                </span>
                {step.label}
                {step.optional && <span className='ml-1 text-sm font-normal text-muted-foreground'>Optional</span>}
              </p>
              {step.description && <p className='mt-0.5 text-sm text-muted-foreground'>{step.description}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export { ProgressStepIndicator }
