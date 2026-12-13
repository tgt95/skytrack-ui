import type { ControlSize } from '@/lib/control-sizes'
import { Search } from '@/components/ui/search'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  AutocompleteSpecimen,
  CheckboxGroupSpecimen,
  CheckboxSpecimen,
  ComboboxSpecimen,
  DropzoneSpecimen,
  FieldSpecimen,
  FieldsetSpecimen,
  FormSpecimen,
  ColorPickerSpecimen,
  InputSpecimen,
  NumberFieldSpecimen,
  OtpFieldSpecimen,
  RadioSpecimen,
  SelectSpecimen,
  SliderSpecimen,
  SwitchSpecimen,
  ConfiguredComboboxSpecimen
} from '@/workbench/pages/sheet/specimens/forms'
import { SearchSpecimen } from '@/workbench/pages/sheet/specimens/navigation'
import {
  type ComponentSpecimens,
  setting,
  type SpecimenSettings
} from '@/workbench/pages/sheet/specimens/registry/types'
import * as React from 'react'

export const formsSpecimens: Record<string, ComponentSpecimens> = {
  autocomplete: {
    'input context': (value) => <AutocompleteSpecimen context={value} />,
    'input size': (value) => <AutocompleteSpecimen inputSize={value} />,
    'input group size': (value) => <AutocompleteSpecimen context='group' groupSize={value} />
  },
  combobox: {
    'size (input group)': (value) => <ComboboxSpecimen size={value} />,
    'size (standalone trigger)': (value) => <ComboboxSpecimen standaloneTriggerSize={value} />,
    shape: (value) => <ComboboxSpecimen shape={value} />
  },
  input: {
    size: (value) => <InputSpecimen size={value as ControlSize} />,
    adornment: (value) => <InputSpecimen adornment={value} />,
    states: (state) => {
      if (state === 'filled') return <Input defaultValue='Active waypoint' className='w-48' />
      if (state === 'disabled') return <Input disabled placeholder='Disabled' className='w-48' />
      if (state === 'invalid') return <Input aria-invalid defaultValue='Invalid coordinate' className='w-48' />
      return <Input placeholder='Search or enter...' className='w-48' />
    }
  },
  textarea: {
    states: (state) => {
      if (state === 'filled') {
        return (
          <Textarea aria-label='Mission notes' defaultValue='Survey the north ridge.' rows={3} className='max-w-sm' />
        )
      }
      if (state === 'disabled') {
        return (
          <Textarea
            aria-label='Mission notes'
            placeholder='Notes are unavailable'
            rows={3}
            disabled
            className='max-w-sm'
          />
        )
      }
      if (state === 'invalid') {
        return (
          <Textarea
            aria-label='Mission notes'
            defaultValue='Incomplete mission details'
            rows={3}
            aria-invalid='true'
            className='max-w-sm'
          />
        )
      }
      return <Textarea aria-label='Mission notes' placeholder='Add mission notes…' rows={3} className='max-w-sm' />
    }
  },
  'color-picker': {
    presentation: (value) => <ColorPickerSpecimen presentation={value} />,
    selection: (value) => <ColorPickerSpecimen selection={value} />,
    alpha: (value) => <ColorPickerSpecimen alpha={value} />,
    size: (value) => <ColorPickerSpecimen size={value} />,
    states: (state) => <ColorPickerSpecimen state={state} />
  },
  field: {
    states: (state) => <FieldSpecimen state={state} />
  },
  search: {
    appearance: (value) => <SearchSpecimen appearance={value as 'default' | 'fluid'} />,
    size: (value) => <SearchSpecimen size={value as ControlSize} />,
    states: (state) => {
      if (state === 'filled with clear button') return <Search defaultValue='Flight path 12' className='w-60' />
      if (state === 'disabled') return <Search disabled placeholder='Search disabled' className='w-60' />
      return <Search placeholder='Search missions...' className='w-60' />
    }
  },
  'number-field': {
    size: (value) => <NumberFieldSpecimen size={value} />,
    layout: (value) => <NumberFieldSpecimen layout={value} />,
    'show steppers': (value) => <NumberFieldSpecimen showSteppers={value === 'shown'} />
  },
  'otp-field': {
    'separator orientation': (value) => <OtpFieldSpecimen orientation={value} />
  },
  select: {
    'size (trigger)': (value) => <SelectSpecimen size={value} />
  },
  slider: {
    orientation: (value) => <SliderSpecimen orientation={value} />,
    states: (state) => <SliderSpecimen state={state} />
  },
  switch: {
    size: (value) => <SwitchSpecimen size={value} />,
    states: (state) => <SwitchSpecimen state={state} />
  },
  checkbox: {
    states: (state) => <CheckboxSpecimen state={state} />
  },
  'checkbox-group': {
    states: (state) => <CheckboxGroupSpecimen state={state} />
  },
  fieldset: {
    states: (state) => <FieldsetSpecimen state={state} />
  },
  form: {
    states: (state) => <FormSpecimen state={state} />
  },
  dropzone: {
    states: (state) => <DropzoneSpecimen state={state} />
  },
  radio: {
    states: (state) => <RadioSpecimen state={state} />
  }
}

export function renderConfiguredFormsSpecimen(specId: string, settings: SpecimenSettings): React.ReactNode | undefined {
  switch (specId) {
    case 'autocomplete':
      return (
        <AutocompleteSpecimen
          context={setting(settings, 'input context', 'standalone')}
          inputSize={setting(settings, 'input size', 'default')}
          groupSize={setting(settings, 'input group size', 'default')}
        />
      )
    case 'combobox':
      return (
        <ConfiguredComboboxSpecimen
          size={setting(settings, 'size (input group)', 'default')}
          shape={setting(settings, 'shape', 'input')}
          standaloneTriggerSize={setting(settings, 'size (standalone trigger)', 'default')}
        />
      )
    case 'input':
      return (
        <InputSpecimen
          adornment={setting(settings, 'adornment', 'none')}
          size={setting(settings, 'size', 'default') as ControlSize}
        />
      )
    case 'color-picker':
      return (
        <ColorPickerSpecimen
          presentation={setting(settings, 'presentation', 'popover')}
          selection={setting(settings, 'selection', 'both')}
          alpha={setting(settings, 'alpha', 'false')}
          size={setting(settings, 'size', 'default')}
        />
      )
    case 'field':
      return <FieldSpecimen orientation={setting(settings, 'orientation', 'vertical')} />
    case 'search':
      return (
        <SearchSpecimen
          appearance={setting(settings, 'appearance', 'default') as 'default' | 'fluid'}
          size={setting(settings, 'size', 'default') as ControlSize}
        />
      )
    case 'number-field':
      return (
        <NumberFieldSpecimen
          size={setting(settings, 'size', 'default')}
          layout={setting(settings, 'layout', 'horizontal')}
          showSteppers={setting(settings, 'show steppers', 'shown') === 'shown'}
        />
      )
    case 'otp-field':
      return <OtpFieldSpecimen orientation={setting(settings, 'separator orientation', 'horizontal')} />
    case 'select':
      return <SelectSpecimen size={setting(settings, 'size (trigger)', 'default')} />
    case 'slider':
      return <SliderSpecimen orientation={setting(settings, 'orientation', 'horizontal')} />
    case 'switch':
      return <SwitchSpecimen size={setting(settings, 'size', 'default')} />
    default:
      return undefined
  }
}
