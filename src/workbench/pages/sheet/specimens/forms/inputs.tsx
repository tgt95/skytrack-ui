import * as React from 'react'
import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import type { ControlSize } from '@/lib/control-sizes'
import { Input } from '@/components/ui/input'
import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompletePortal,
  AutocompletePositioner,
  AutocompleteTrigger
} from '@/components/ui/autocomplete'
import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxTrigger,
  ComboboxTriggerButton,
  ComboboxValue
} from '@/components/ui/combobox'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput
} from '@/components/ui/number-field'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { FieldRoot, FieldLabel } from '@/components/ui/field'

export const FRUITS = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Mango', value: 'mango' }
]

export const COMMANDS = [
  { value: 'alpha', label: 'Alpha' },
  { value: 'bravo', label: 'Bravo' },
  { value: 'charlie', label: 'Charlie' }
]

/* ------------------------------------------------------------ Autocomplete */

export function AutocompleteSpecimen({
  context,
  inputSize,
  groupSize
}: {
  context?: string
  inputSize?: string
  groupSize?: string
}) {
  const input = (
    <AutocompleteInput
      context={context as React.ComponentProps<typeof AutocompleteInput>['context']}
      size={inputSize as React.ComponentProps<typeof AutocompleteInput>['size']}
      placeholder='Search'
      aria-label={`autocomplete ${inputSize ?? context ?? ''}`}
    />
  )

  return (
    <Autocomplete items={COMMANDS}>
      {context === 'group' ? (
        <AutocompleteInputGroup
          size={groupSize as React.ComponentProps<typeof AutocompleteInputGroup>['size']}
          className='w-40'
        >
          {input}
          <AutocompleteTrigger aria-label='Open suggestions' />
        </AutocompleteInputGroup>
      ) : (
        <div className='w-40'>{input}</div>
      )}
      <AutocompletePortal>
        <AutocompletePositioner side='bottom' align='start' sideOffset={4}>
          <AutocompletePopup>
            <AutocompleteEmpty>No results.</AutocompleteEmpty>
            <AutocompleteList>
              {(item: (typeof COMMANDS)[number]) => (
                <AutocompleteItem key={item.value} value={item}>
                  {item.label}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompletePopup>
        </AutocompletePositioner>
      </AutocompletePortal>
    </Autocomplete>
  )
}

/* --------------------------------------------------------------- Combobox */

export function ComboboxSpecimen({
  size,
  shape,
  standaloneTriggerSize
}: {
  size?: string
  shape?: string
  standaloneTriggerSize?: string
}) {
  if (standaloneTriggerSize) {
    return (
      <Combobox items={FRUITS}>
        <ComboboxTriggerButton
          size={standaloneTriggerSize as React.ComponentProps<typeof ComboboxTriggerButton>['size']}
          className='w-40'
        >
          <ComboboxValue placeholder='Pick fruit' />
        </ComboboxTriggerButton>
        <ComboboxPortal>
          <ComboboxPositioner side='bottom' align='start' sideOffset={4}>
            <ComboboxPopup>
              <ComboboxList>
                {(item: (typeof FRUITS)[number]) => (
                  <ComboboxItem key={item.value} value={item}>
                    <ComboboxItemIndicator />
                    <span className='col-start-2'>{item.label}</span>
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </Combobox>
    )
  }

  if (shape === 'chips') {
    return (
      <Combobox items={FRUITS} multiple defaultValue={[FRUITS[0], FRUITS[1]]}>
        <ComboboxInputGroup
          size={size as React.ComponentProps<typeof ComboboxInputGroup>['size']}
          shape='chips'
          className='w-52'
        >
          <ComboboxValue>
            {(value: (typeof FRUITS)[number][]) => (
              <ComboboxChips aria-label='Selected fruits'>
                {value.map((fruit) => (
                  <ComboboxChip key={fruit.value} aria-label={fruit.label}>
                    {fruit.label}
                    <ComboboxChipRemove aria-label={`Remove ${fruit.label}`} />
                  </ComboboxChip>
                ))}
                <ComboboxInput placeholder='Add fruit' aria-label='Add fruit' />
              </ComboboxChips>
            )}
          </ComboboxValue>
        </ComboboxInputGroup>
        <ComboboxPortal>
          <ComboboxPositioner side='bottom' align='start' sideOffset={4}>
            <ComboboxPopup>
              <ComboboxEmpty>No fruits found.</ComboboxEmpty>
              <ComboboxList>
                {(item: (typeof FRUITS)[number]) => (
                  <ComboboxItem key={item.value} value={item}>
                    <ComboboxItemIndicator />
                    <span className='col-start-2'>{item.label}</span>
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </Combobox>
    )
  }

  return (
    <Combobox items={FRUITS}>
      <ComboboxInputGroup size={size as React.ComponentProps<typeof ComboboxInputGroup>['size']} className='w-40'>
        <ComboboxInput placeholder='Pick fruit' aria-label={`combobox ${size ?? ''}`} />
        <ComboboxTrigger aria-label='Open list' />
      </ComboboxInputGroup>
      <ComboboxPortal>
        <ComboboxPositioner side='bottom' align='start' sideOffset={4}>
          <ComboboxPopup>
            <ComboboxEmpty>No fruits found.</ComboboxEmpty>
            <ComboboxList>
              {(item: (typeof FRUITS)[number]) => (
                <ComboboxItem key={item.value} value={item}>
                  <ComboboxItemIndicator />
                  <span className='col-start-2'>{item.label}</span>
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxPopup>
        </ComboboxPositioner>
      </ComboboxPortal>
    </Combobox>
  )
}

export function ConfiguredComboboxSpecimen({
  size,
  shape,
  standaloneTriggerSize
}: {
  size: string
  shape: string
  standaloneTriggerSize: string
}) {
  return (
    <div className='flex flex-col gap-2'>
      <div className='flex flex-wrap items-center gap-2'>
        <span className='w-28 text-xs text-muted-foreground'>Input group</span>
        <ComboboxSpecimen size={size} shape={shape} />
      </div>
      <div className='flex flex-wrap items-center gap-2'>
        <span className='w-28 text-xs text-muted-foreground'>Standalone trigger</span>
        <ComboboxSpecimen standaloneTriggerSize={standaloneTriggerSize} />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------- Input */

export function InputSpecimen({ adornment = 'none', size = 'default' }: { adornment?: string; size?: ControlSize }) {
  const start = adornment === 'start' || adornment === 'both'
  const end = adornment === 'end' || adornment === 'both'
  return (
    <Input
      size={size}
      className='w-40'
      placeholder='Value'
      aria-label={`input ${adornment} ${size}`}
      startAdornment={start ? <MagnifyingGlassIcon aria-hidden /> : undefined}
      endAdornment={end ? <span className='text-xs'>kg</span> : undefined}
    />
  )
}

/* ------------------------------------------------------------ Number field */

export function NumberFieldSpecimen({
  size = 'default',
  layout = 'horizontal',
  showSteppers = true
}: {
  size?: string
  layout?: string
  showSteppers?: boolean
}) {
  const controlSize = size as ControlSize
  return (
    <NumberField defaultValue={100}>
      <NumberFieldGroup size={controlSize} layout={layout as 'horizontal' | 'vertical'} showSteppers={showSteppers}>
        <NumberFieldDecrement aria-label='Decrease' />
        <NumberFieldInput size={controlSize} aria-label='Amount' />
        <NumberFieldIncrement aria-label='Increase' />
      </NumberFieldGroup>
    </NumberField>
  )
}

/* --------------------------------------------------------------- OTP field */

export function OtpFieldSpecimen({ orientation }: { orientation: string }) {
  return (
    <FieldRoot>
      <FieldLabel>Verification code</FieldLabel>
      <OTPField length={6}>
        {[0, 1, 2].map((index) => (
          <OTPFieldInput key={index} />
        ))}
        <OTPFieldSeparator orientation={orientation as 'horizontal' | 'vertical'} aria-hidden />
        {[3, 4, 5].map((index) => (
          <OTPFieldInput key={index} />
        ))}
      </OTPField>
    </FieldRoot>
  )
}

/* ------------------------------------------------------------------ Select */

export function SelectSpecimen({ size }: { size: string }) {
  return (
    <Select items={FRUITS}>
      <SelectTrigger
        size={size as React.ComponentProps<typeof SelectTrigger>['size']}
        className='w-36'
        aria-label={`select ${size}`}
      >
        <SelectValue placeholder='Pick fruit'>
          {(value) => FRUITS.find((fruit) => fruit.value === value)?.label ?? 'Pick fruit'}
        </SelectValue>
        <SelectIcon />
      </SelectTrigger>
      <SelectPortal>
        <SelectPositioner side='bottom' align='start' sideOffset={4} alignItemWithTrigger={false}>
          <SelectPopup>
            <SelectList>
              {FRUITS.map((fruit) => (
                <SelectItem key={fruit.value} value={fruit.value}>
                  <SelectItemIndicator />
                  <SelectItemText>{fruit.label}</SelectItemText>
                </SelectItem>
              ))}
            </SelectList>
          </SelectPopup>
        </SelectPositioner>
      </SelectPortal>
    </Select>
  )
}

/* ------------------------------------------------------------- Color Picker */
