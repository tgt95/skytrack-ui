import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { FieldRoot, FieldLabel, FieldDescription, FieldError } from '@/components/ui/field'

function DateAvailabilityExample({ restrictDates }: { restrictDates: boolean }) {
  const month = new Date(2026, 10, 1)
  const minimumDate = new Date(2026, 10, 10)
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date(2026, 10, 15))
  const [showError, setShowError] = React.useState(false)

  return (
    <FieldRoot invalid={showError} className='w-full max-w-md'>
      <FieldLabel>Report date</FieldLabel>
      <Calendar
        mode='single'
        month={month}
        selected={selectedDate}
        onSelect={(date) => {
          setSelectedDate(date)
          setShowError(false)
        }}
        disabled={restrictDates ? { before: minimumDate } : undefined}
      />
      <FieldDescription>
        {restrictDates
          ? 'Dates before November 10 are disabled before selection.'
          : 'Choose any date, then continue to check its availability.'}
      </FieldDescription>
      <Button
        size='default'
        variant='outline'
        onClick={() => setShowError(Boolean(selectedDate && selectedDate < minimumDate))}
      >
        Continue
      </Button>
      {showError && <FieldError match={true}>Choose a report date on or after November 10.</FieldError>}
    </FieldRoot>
  )
}

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'date-picker': {
    Behavior: [
      {
        recommended: <DateAvailabilityExample restrictDates />,
        discouraged: <DateAvailabilityExample restrictDates={false} />
      }
    ]
  }
}
