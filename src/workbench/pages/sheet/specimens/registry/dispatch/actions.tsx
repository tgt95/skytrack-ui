import * as React from 'react'
import {
  BadgeVariantSpecimen,
  ButtonSpecimen,
  ChoiceButtonSpecimen,
  FilterButtonSpecimen,
  SplitButtonSpecimen,
  ToggleGroupSpecimen,
  ToggleSpecimen,
  ToolbarSpecimen
} from '@/workbench/pages/sheet/specimens/actions'
import { CardSpecimen } from '@/workbench/pages/sheet/specimens/display'
import { setting, type SpecimenSettings } from '@/workbench/pages/sheet/specimens/registry/types'

export function renderConfiguredActionsSpecimen(
  specId: string,
  settings: SpecimenSettings
): React.ReactNode | undefined {
  switch (specId) {
    case 'card':
      return <CardSpecimen size={setting(settings, 'size', 'md')} />
    case 'button':
      return (
        <ButtonSpecimen variant={setting(settings, 'variant', 'default')} size={setting(settings, 'size', 'default')} />
      )
    case 'split-button':
      return (
        <SplitButtonSpecimen
          variant={setting(settings, 'variant', 'default')}
          size={setting(settings, 'size', 'default')}
          actionState={setting(settings, 'action state', 'enabled')}
        />
      )
    case 'filter-button':
      return (
        <FilterButtonSpecimen
          variant={setting(settings, 'variant', 'outline')}
          size={setting(settings, 'size', 'sm')}
        />
      )
    case 'toggle':
      return (
        <ToggleSpecimen variant={setting(settings, 'variant', 'default')} size={setting(settings, 'size', 'default')} />
      )
    case 'toggle-group':
      return (
        <ToggleGroupSpecimen
          variant={setting(settings, 'variant', 'default')}
          size={setting(settings, 'size', 'default')}
          orientation={setting(settings, 'orientation', 'horizontal')}
        />
      )
    case 'toolbar':
      return (
        <ToolbarSpecimen
          size={setting(settings, 'size (button)', 'default')}
          isActivated={setting(settings, 'isActivated', 'false')}
          orientation={setting(settings, 'orientation', 'horizontal')}
        />
      )
    case 'choice-button':
      return (
        <ChoiceButtonSpecimen
          size={setting(settings, 'size', 'default')}
          state={setting(settings, 'state', 'unchecked')}
          selectedVariant={setting(settings, 'selected appearance', 'default')}
          checkmark={setting(settings, 'checkmark', 'shown')}
        />
      )
    case 'badge':
      return (
        <BadgeVariantSpecimen
          status={setting(settings, 'status', 'default')}
          variant={setting(settings, 'variant', 'default')}
          size={setting(settings, 'size', 'default')}
        />
      )
    default:
      return undefined
  }
}
