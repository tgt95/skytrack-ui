import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from '@/components/ui/slider'
import { Switch, SwitchThumb } from '@/components/ui/switch'
import { CheckboxRoot } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'
import { FieldRoot, FieldLabel, FieldControl, FieldDescription } from '@/components/ui/field'
import {
  ColorPicker,
  ColorPickerAlphaSlider,
  ColorPickerArea,
  ColorPickerHueSlider,
  ColorPickerInput,
  ColorPickerPopup,
  ColorPickerPresets,
  ColorPickerTrigger
} from '@/components/ui/color-picker'
import { FieldsetRoot, FieldsetLegend } from '@/components/ui/fieldset'
import { Form } from '@/components/ui/form'
import { Dropzone } from '@/components/ui/dropzone'
import { RadioRoot, RadioGroup } from '@/components/ui/radio'

export function ColorPickerSpecimen({
  presentation = 'popover',
  selection = 'both',
  alpha = 'false',
  size = 'default',
  state
}: {
  presentation?: string
  selection?: string
  alpha?: string
  size?: string
  state?: string
}) {
  const isAlpha = alpha === 'true'
  const common = {
    selection: selection as React.ComponentProps<typeof ColorPicker>['selection'],
    size: size as React.ComponentProps<typeof ColorPicker>['size'],
    alpha: isAlpha,
    defaultValue: isAlpha ? '#7357FFCC' : '#7357FF'
  }
  const parts = (
    <>
      <ColorPickerArea />
      <ColorPickerHueSlider />
      <ColorPickerAlphaSlider />
      <ColorPickerInput />
      <ColorPickerPresets />
    </>
  )

  if (state === 'readonly') {
    return (
      <ColorPicker {...common} presentation='inline' readOnly className='w-56'>
        {parts}
      </ColorPicker>
    )
  }

  if (presentation === 'inline') {
    return (
      <ColorPicker {...common} presentation='inline' className='w-56'>
        {parts}
      </ColorPicker>
    )
  }

  return (
    <ColorPicker
      {...common}
      presentation='popover'
      className='w-56'
      disabled={state === 'disabled'}
      invalid={state === 'invalid'}
      defaultOpen={state === 'open'}
    >
      <ColorPickerTrigger />
      <ColorPickerPopup />
    </ColorPicker>
  )
}

/* ------------------------------------------------------------------ Slider */

export function SliderSpecimen({ orientation = 'horizontal', state }: { orientation?: string; state?: string }) {
  const isDragging = state === 'dragging'
  const isDisabled = state === 'disabled'
  const defaultValue = isDragging ? 75 : isDisabled ? 30 : 40

  return (
    <Slider
      orientation={orientation as React.ComponentProps<typeof Slider>['orientation']}
      defaultValue={defaultValue}
      disabled={isDisabled}
      className={orientation === 'vertical' ? 'h-28 w-8' : 'w-48'}
    >
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb
            aria-label={`slider ${orientation}`}
            className={isDragging ? 'shadow-md ring-2 ring-primary' : undefined}
          />
        </SliderTrack>
      </SliderControl>
    </Slider>
  )
}

/* ------------------------------------------------------------------ Switch */

export function SwitchSpecimen({ size = 'default', state }: { size?: string; state?: string }) {
  const isChecked = state ? state === 'checked' : true
  const isDisabled = state === 'disabled'
  const isFocusVisible = state === 'focus-visible'
  return (
    <Switch
      size={size as React.ComponentProps<typeof Switch>['size']}
      defaultChecked={isChecked}
      disabled={isDisabled}
      autoFocus={isFocusVisible}
      aria-label={`switch ${size}`}
    >
      <SwitchThumb />
    </Switch>
  )
}

/* ---------------------------------------------------------- Dropzone */

export function DropzoneSpecimen({ state = 'idle' }: { state?: string }) {
  if (state === 'disabled') {
    return <Dropzone disabled className='w-full max-w-sm' />
  }
  if (state === 'dragging') {
    return (
      <Dropzone
        data-dragging=''
        className='w-full max-w-sm border-primary bg-primary/5'
        hint='Drop file here to upload'
      />
    )
  }
  return <Dropzone className='w-full max-w-sm' />
}

/* ---------------------------------------------------------- Checkbox */

export function CheckboxSpecimen({ state = 'checked' }: { state?: string }) {
  if (state === 'unchecked') {
    return <CheckboxRoot aria-label='Unchecked checkbox' />
  }
  if (state === 'indeterminate') {
    return <CheckboxRoot indeterminate aria-label='Indeterminate checkbox' />
  }
  if (state === 'disabled') {
    return <CheckboxRoot disabled defaultChecked aria-label='Disabled checkbox' />
  }
  if (state === 'invalid') {
    return <CheckboxRoot aria-invalid defaultChecked aria-label='Invalid checkbox' />
  }
  return <CheckboxRoot defaultChecked aria-label='Checked checkbox' />
}

export function CheckboxGroupSpecimen({ state = 'multiple values' }: { state?: string }) {
  const disabled = state === 'disabled'
  return (
    <CheckboxGroup disabled={disabled} defaultValue={['a', 'b']} aria-label='Checkbox group' className='flex gap-3'>
      <CheckboxRoot value='a' aria-label='Option A' />
      <CheckboxRoot value='b' aria-label='Option B' />
      <CheckboxRoot value='c' aria-label='Option C' />
    </CheckboxGroup>
  )
}

/* ----------------------------------------------------------- Field */

export function FieldSpecimen({
  state = 'filled',
  orientation = 'vertical'
}: {
  state?: string
  orientation?: string
}) {
  const className = orientation === 'horizontal' ? 'w-full max-w-md' : 'w-64'
  const fieldOrientation = orientation as 'vertical' | 'horizontal'

  if (state === 'invalid') {
    return (
      <FieldRoot invalid orientation={fieldOrientation} className={className}>
        <FieldLabel className='text-destructive'>Email address</FieldLabel>
        <FieldControl value='invalid-email' aria-label='Email input' />
        <span data-slot='field-error' className='text-sm leading-normal font-medium text-destructive'>
          Please enter a valid email address.
        </span>
      </FieldRoot>
    )
  }
  if (state === 'disabled') {
    return (
      <FieldRoot disabled orientation={fieldOrientation} className={className}>
        <FieldLabel>Email address</FieldLabel>
        <FieldControl placeholder='name@example.com' aria-label='Email input' />
        <FieldDescription>Editing is not available.</FieldDescription>
      </FieldRoot>
    )
  }
  return (
    <FieldRoot orientation={fieldOrientation} className={className}>
      <FieldLabel>Email address</FieldLabel>
      <FieldControl defaultValue='name@example.com' aria-label='Email input' />
      <FieldDescription>We never share your email.</FieldDescription>
    </FieldRoot>
  )
}

/* ---------------------------------------------------------- Fieldset */

export function FieldsetSpecimen({ state = 'enabled' }: { state?: string }) {
  const disabled = state === 'disabled'
  return (
    <FieldsetRoot disabled={disabled} className='w-64'>
      <FieldsetLegend>Delivery details</FieldsetLegend>
      <FieldRoot>
        <FieldLabel>Address</FieldLabel>
        <FieldControl placeholder='12 Computing Way' aria-label='Address input' />
      </FieldRoot>
    </FieldsetRoot>
  )
}

/* ---------------------------------------------------------------- Form */

export function FormSpecimen({ state = 'valid' }: { state?: string }) {
  const isInvalid = state === 'invalid'
  return (
    <Form className='flex w-64 flex-col gap-3' onSubmit={(e) => e.preventDefault()}>
      <FieldRoot invalid={isInvalid}>
        <FieldLabel className={isInvalid ? 'text-destructive' : undefined}>Username</FieldLabel>
        <FieldControl defaultValue={isInvalid ? 'a' : 'pilot'} aria-label='Username input' />
        {isInvalid ? (
          <span data-slot='field-error' className='text-sm leading-normal font-medium text-destructive'>
            Username must be at least 3 characters.
          </span>
        ) : (
          <FieldDescription>Ready to submit.</FieldDescription>
        )}
      </FieldRoot>
      <Button size='sm' type='submit'>
        Submit
      </Button>
    </Form>
  )
}

/* --------------------------------------------------------------- Radio */

export function RadioSpecimen({ state = 'checked' }: { state?: string }) {
  const isUnchecked = state === 'unchecked'
  const isDisabled = state === 'disabled'
  const isReadOnly = state === 'readonly'
  const isInvalid = state === 'invalid'

  return (
    <RadioGroup
      key={state}
      defaultValue={isUnchecked ? undefined : 'a'}
      disabled={isDisabled}
      readOnly={isReadOnly}
      aria-invalid={isInvalid}
      aria-label='Radio group'
      className='flex gap-3'
    >
      <RadioRoot value='a' aria-label='Option A' />
      <RadioRoot value='b' aria-label='Option B' />
    </RadioGroup>
  )
}
