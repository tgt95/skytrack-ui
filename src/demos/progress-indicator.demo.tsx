import { useState } from 'react'
import {
  ProgressStepIndicator,
  type ProgressIndicatorStep,
  type ProgressIndicatorVariant
} from '@/components/ui/progress-indicator'
import type { DemoMeta } from '@/workbench/shared/demo'

const setupSteps: ProgressIndicatorStep[] = [
  // { label: 'Workspace', description: 'Choose a team workspace.' },
  { label: 'Flight plan', description: 'Add sample route details.' },
  { label: 'Review', description: 'Check the saved configuration.' },
  { label: 'Finish', description: 'Complete setup.' }
]

const inlineStageSteps: ProgressIndicatorStep[] = [{ label: 'Design' }, { label: 'Simulation' }]

const inlineStateSteps: ProgressIndicatorStep[] = [
  { label: 'Setup', status: 'complete' },
  { label: 'Design', status: 'current' },
  { label: 'Simulation', status: 'upcoming' },
  { label: 'Validation', status: 'error' },
  { label: 'Publish', status: 'disabled' }
]

function InlineStageDemo({ variant = 'inline' }: { variant?: ProgressIndicatorVariant }) {
  const [step, setStep] = useState(0)
  return (
    <div className='flex w-full flex-col gap-3'>
      <div className='flex w-full items-center border-b border-border bg-card px-4'>
        <ProgressStepIndicator
          aria-label='Mission stage'
          variant={variant}
          steps={inlineStageSteps}
          currentStep={step}
          onStepChange={setStep}
        />
      </div>
      <div className='flex w-full items-center overflow-x-auto border-b border-border bg-card px-4'>
        <ProgressStepIndicator aria-label='Inline step states' variant={variant} steps={inlineStateSteps} />
      </div>
    </div>
  )
}

export const demo: DemoMeta = {
  id: 'progress-indicator',
  title: 'Progress Indicator',
  description: 'Show completed, current, and upcoming steps in a linear multi-step task.',
  group: 'Data Display',
  variants: [
    {
      name: 'HORIZONTAL',
      render: () => (
        <div className='w-full max-w-lg space-y-2'>
          <ProgressStepIndicator aria-label='Workspace setup' steps={setupSteps} currentStep={2} alignment='center' />
        </div>
      )
    },
    {
      name: 'VERTICAL WITH ERROR',
      render: () => (
        <ProgressStepIndicator
          aria-label='Sample flight plan setup'
          orientation='vertical'
          currentStep={1}
          className='max-w-sm'
          steps={[
            { label: 'Workspace', description: 'Selected for this sample.', status: 'complete' },
            { label: 'Flight plan', description: 'One required field needs attention.', status: 'error' },
            { label: 'Review', description: 'Available after the current step.', status: 'upcoming' },
            { label: 'Optional notes', description: 'Can be completed later.', status: 'disabled', optional: true }
          ]}
        />
      )
    },
    {
      name: 'INLINE STAGE BAR',
      render: () => <InlineStageDemo />
    }
  ]
}
