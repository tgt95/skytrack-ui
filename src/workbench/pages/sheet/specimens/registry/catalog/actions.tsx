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
import type { ComponentSpecimens } from '@/workbench/pages/sheet/specimens/registry/types'

export const actionsSpecimens: Record<string, ComponentSpecimens> = {
  card: {
    size: (value) => <CardSpecimen size={value} />,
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
