import * as React from 'react'
import { Input } from '@/components/ui/input'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'otp-field': {
    Layout: [
      {
        recommended: (
          <OTPField length={6} defaultValue='123456' className='gap-1 sm:gap-2'>
            {Array.from({ length: 6 }, (_, index) => (
              <React.Fragment key={index}>
                {index === 3 && <OTPFieldSeparator className='text-muted-foreground'>–</OTPFieldSeparator>}
                <OTPFieldInput aria-label={index === 0 ? undefined : `Character ${index + 1} of 6`} />
              </React.Fragment>
            ))}
          </OTPField>
        ),
        discouraged: (
          <div role='group' aria-label='Verification code' className='flex items-center gap-1 sm:gap-2'>
            {Array.from({ length: 6 }, (_, index) => (
              <Input
                key={index}
                aria-label={`Code character ${index + 1}`}
                inputMode='numeric'
                maxLength={1}
                size='default'
                className='p-0 text-center'
              />
            ))}
          </div>
        )
      }
    ]
  }
}
