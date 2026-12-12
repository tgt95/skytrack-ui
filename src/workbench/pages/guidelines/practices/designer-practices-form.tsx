import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import * as React from 'react'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { FieldRoot, FieldLabel, FieldControl, FieldError } from '@/components/ui/field'
import { Form } from '@/components/ui/form'

function FormValidationFocusExample({ focusFirstInvalid }: { focusFirstInvalid: boolean }) {
  const invalidFieldRef = React.useRef<HTMLElement | null>(null)

  return focusFirstInvalid ? (
    <Form className='w-full max-w-md' onFormSubmit={() => invalidFieldRef.current?.focus()}>
      <FieldRoot invalid name='recordId'>
        <FieldLabel>Record ID</FieldLabel>
        <FieldControl
          ref={invalidFieldRef}
          defaultValue='Invalid value'
          aria-invalid='true'
          className='focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background'
        />
        <FieldError>Enter a valid record ID.</FieldError>
      </FieldRoot>
      <Button type='submit' size='default'>
        Save changes
      </Button>
    </Form>
  ) : (
    <Form
      className='w-full max-w-md'
      onFormSubmit={(_values, eventDetails) => {
        const submitter = (eventDetails.event as SubmitEvent).submitter
        submitter?.focus()
      }}
    >
      <Alert variant='destructive'>
        <div className='grid min-w-0 flex-1 gap-1'>
          <AlertTitle>Unable to save</AlertTitle>
          <AlertDescription>Review the form fields.</AlertDescription>
        </div>
      </Alert>
      <FieldRoot name='recordId'>
        <FieldLabel>Record ID</FieldLabel>
        <FieldControl defaultValue='Invalid value' />
      </FieldRoot>
      <Button
        type='submit'
        size='default'
        className='focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background'
      >
        Submit
      </Button>
    </Form>
  )
}

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  form: {
    Behavior: [
      {
        recommended: <FormValidationFocusExample focusFirstInvalid />,
        discouraged: <FormValidationFocusExample focusFirstInvalid={false} />
      }
    ]
  }
}
