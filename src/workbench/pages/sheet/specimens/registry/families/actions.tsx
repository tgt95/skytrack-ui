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
import { BadgeSpecimen, CardSpecimen } from '@/workbench/pages/sheet/specimens/display'
import {
  type ComponentSpecimens,
  setting,
  type SpecimenSettings
} from '@/workbench/pages/sheet/specimens/registry/types'
import * as React from 'react'

export const actionsSpecimens: Record<string, ComponentSpecimens> = {
  card: {
    size: (value) => <CardSpecimen size={value} />,
    'title size': (value) => <CardSpecimen titleSize={value} />,
    states: (state) => <CardSpecimen state={state} />
  },
  button: {
    variant: (value) => <ButtonSpecimen variant={value} size='sm' />,
    size: (value) => <ButtonSpecimen size={value} />
  },
  'split-button': {
    variant: (value) => <SplitButtonSpecimen variant={value} />,
    size: (value) => <SplitButtonSpecimen size={value} />,
    'action state': (value) => <SplitButtonSpecimen actionState={value} />,
    states: () => <SplitButtonSpecimen />
  },
  'filter-button': {
    variant: (value) => <FilterButtonSpecimen variant={value} />,
    size: (value) => <FilterButtonSpecimen size={value} />
  },
  toggle: {
    variant: (value) => <ToggleSpecimen variant={value} />,
    size: (value) => <ToggleSpecimen size={value} />
  },
  'toggle-group': {
    variant: (value) => <ToggleGroupSpecimen variant={value} />,
    size: (value) => <ToggleGroupSpecimen size={value} />,
    orientation: (value) => <ToggleGroupSpecimen orientation={value} />
  },
  toolbar: {
    'size (button)': (value) => <ToolbarSpecimen size={value} />,
    isActivated: (value) => <ToolbarSpecimen isActivated={value} />,
    orientation: (value) => <ToolbarSpecimen orientation={value} />
  },
  'choice-button': {
    size: (value) => <ChoiceButtonSpecimen size={value} />,
    state: (value) => <ChoiceButtonSpecimen state={value} />,
    'selected appearance': (value) => <ChoiceButtonSpecimen selectedVariant={value} />,
    checkmark: (value) => <ChoiceButtonSpecimen checkmark={value} />
  },
  badge: {
    status: (value) => <BadgeSpecimen status={value} />,
    variant: (value) => <BadgeVariantSpecimen variant={value} />,
    size: (value) => <BadgeSpecimen size={value} />
  }
}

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
