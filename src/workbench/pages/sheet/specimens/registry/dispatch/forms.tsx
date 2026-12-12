import * as React from 'react'
import type { ControlSize } from '@/lib/control-sizes'
import {
  AutocompleteSpecimen,
  ConfiguredComboboxSpecimen,
  FieldSpecimen,
  ColorPickerSpecimen,
  InputSpecimen,
  NumberFieldSpecimen,
  OtpFieldSpecimen,
  SelectSpecimen,
  SliderSpecimen,
  SwitchSpecimen
} from '@/workbench/pages/sheet/specimens/forms'
import { SearchSpecimen } from '@/workbench/pages/sheet/specimens/navigation'
import { setting, type SpecimenSettings } from '@/workbench/pages/sheet/specimens/registry/types'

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
      return <NumberFieldSpecimen size={setting(settings, 'size', 'default')} />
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
