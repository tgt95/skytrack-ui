import * as React from 'react'
import { FieldRoot, FieldLabel, FieldItem } from '@/components/ui/field'
import { RadioGroup, RadioRoot } from '@/components/ui/radio'
import { Button } from '@/components/ui/button'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

function ImmediateRadioPreferenceExample() {
  const [theme, setTheme] = React.useState('dark')

  return (
    <FieldRoot className='w-full max-w-md gap-2'>
      <FieldLabel className='font-medium'>Application theme</FieldLabel>
      <RadioGroup value={theme} onValueChange={(value) => setTheme(String(value))} className='gap-2'>
        <FieldItem>
          <FieldLabel className='flex items-center gap-2 font-normal'>
            <RadioRoot value='light' />
            Light
          </FieldLabel>
        </FieldItem>
        <FieldItem>
          <FieldLabel className='flex items-center gap-2 font-normal'>
            <RadioRoot value='dark' />
            Dark
          </FieldLabel>
        </FieldItem>
      </RadioGroup>
      <div
        className={
          theme === 'dark'
            ? 'rounded-(--radius) border border-border bg-foreground p-3 text-background'
            : 'rounded-(--radius) border border-border bg-background p-3 text-foreground'
        }
      >
        Theme preview updates immediately.
      </div>
    </FieldRoot>
  )
}

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  radio: {
    Layout: [
      {
        recommended: (
          <FieldRoot className='w-full max-w-md gap-2'>
            <FieldLabel className='font-medium'>Report delivery frequency</FieldLabel>
            <RadioGroup defaultValue='daily' className='gap-2'>
              <FieldItem>
                <FieldLabel className='flex items-center gap-2 font-normal'>
                  <RadioRoot value='daily' />
                  Daily summary
                </FieldLabel>
              </FieldItem>
              <FieldItem>
                <FieldLabel className='flex items-center gap-2 font-normal'>
                  <RadioRoot value='weekly' />
                  Weekly summary
                </FieldLabel>
              </FieldItem>
            </RadioGroup>
            <Button size='default' variant='outline' className='w-fit mt-1'>
              Save preference
            </Button>
          </FieldRoot>
        ),
        discouraged: <ImmediateRadioPreferenceExample />
      }
    ]
  }
}
