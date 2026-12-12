import * as React from 'react'
import { PlusIcon, XIcon } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ChoiceButton, ChoiceGroup } from '@/components/ui/choice-button'
import { FilterButton } from '@/components/ui/filter-button'
import { SplitButton, SplitButtonAction, SplitButtonTrigger } from '@/components/ui/split-button'
import { Menu, MenuItem, MenuPopup, MenuPortal, MenuPositioner, MenuSeparator, MenuTrigger } from '@/components/ui/menu'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup } from '@/components/ui/toggle-group'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/components/ui/toolbar'

export function isIconSize(size?: string) {
  return size?.startsWith('icon') ?? false
}

export function ButtonSpecimenContent({
  size,
  label,
  close = false
}: {
  size?: string
  label: string
  close?: boolean
}) {
  if (!isIconSize(size)) return label
  return close ? <XIcon aria-hidden /> : <PlusIcon aria-hidden />
}

/* ------------------------------------------------------------------ Button */

export function ButtonSpecimen({ variant, size }: { variant?: string; size?: string }) {
  const icon = isIconSize(size)
  return (
    <Button
      variant={variant as React.ComponentProps<typeof Button>['variant']}
      size={size as React.ComponentProps<typeof Button>['size']}
      aria-label={icon ? (size ?? 'icon') : undefined}
    >
      {icon ? <PlusIcon aria-hidden /> : variant === 'link' ? 'Link' : 'Button'}
    </Button>
  )
}

/* ------------------------------------------------------------ Split Button */

export function SplitButtonSpecimen({
  variant,
  size,
  actionState = 'enabled'
}: {
  variant?: string
  size?: string
  actionState?: string
}) {
  return (
    <SplitButton
      variant={variant as React.ComponentProps<typeof SplitButton>['variant']}
      size={size as React.ComponentProps<typeof SplitButton>['size']}
    >
      <SplitButtonAction disabled={actionState === 'disabled'}>Save mission</SplitButtonAction>
      <Menu>
        <MenuTrigger render={<SplitButtonTrigger aria-label='More actions' />} />
        <MenuPortal>
          <MenuPositioner side='bottom' align='end' sideOffset={4}>
            <MenuPopup>
              <MenuItem>Duplicate</MenuItem>
              <MenuItem>Rename</MenuItem>
              <MenuSeparator />
              <MenuItem variant='destructive'>Archive</MenuItem>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </Menu>
    </SplitButton>
  )
}

/* ----------------------------------------------------------- Filter Button */

export function FilterButtonSpecimen({ variant, size }: { variant?: string; size?: string }) {
  const [value, setValue] = React.useState<string[]>([])
  return (
    <FilterButton
      title='Status'
      value={value}
      onValueChange={setValue}
      options={[
        { value: 'active', label: 'Active' },
        { value: 'paused', label: 'Paused' },
        { value: 'archived', label: 'Archived' }
      ]}
      variant={variant as React.ComponentProps<typeof FilterButton>['variant']}
      size={size as React.ComponentProps<typeof FilterButton>['size']}
    >
      Status
    </FilterButton>
  )
}

/* ----------------------------------------------------------- Choice Button */

export function ChoiceButtonSpecimen({
  size,
  state = 'unchecked',
  selectedVariant,
  checkmark = 'shown'
}: {
  size?: string
  state?: string
  selectedVariant?: string
  checkmark?: string
}) {
  return (
    <ChoiceGroup key={state} defaultValue={state === 'checked' ? 'option' : undefined} aria-label='Choice group'>
      <ChoiceButton
        value='option'
        size={size as React.ComponentProps<typeof ChoiceButton>['size']}
        selectedVariant={selectedVariant as React.ComponentProps<typeof ChoiceButton>['selectedVariant']}
        showCheckmark={checkmark !== 'hidden'}
      >
        Option
      </ChoiceButton>
    </ChoiceGroup>
  )
}

/* ------------------------------------------------------------------ Toggle */

export function ToggleSpecimen({ variant, size }: { variant?: string; size?: string }) {
  const isIcon = size?.startsWith('icon')
  return (
    <Toggle
      variant={variant as React.ComponentProps<typeof Toggle>['variant']}
      size={size as React.ComponentProps<typeof Toggle>['size']}
      defaultPressed
      aria-label={`toggle ${variant ?? size ?? ''}`}
    >
      {isIcon ? <PlusIcon aria-hidden /> : 'Bold'}
    </Toggle>
  )
}

export function ToggleGroupSpecimen({
  variant,
  size,
  orientation
}: {
  variant?: string
  size?: string
  orientation?: string
}) {
  return (
    <ToggleGroup
      variant={variant as React.ComponentProps<typeof ToggleGroup>['variant']}
      size={size as React.ComponentProps<typeof ToggleGroup>['size']}
      orientation={orientation as React.ComponentProps<typeof ToggleGroup>['orientation']}
      defaultValue={['a']}
      aria-label={`toggle group ${variant ?? size ?? orientation ?? ''}`}
    >
      <Toggle value='a'>A</Toggle>
      <Toggle value='b'>B</Toggle>
    </ToggleGroup>
  )
}

/* ----------------------------------------------------------------- Toolbar */

export function ToolbarSpecimen({
  size,
  isActivated,
  orientation
}: {
  size?: string
  isActivated?: string
  orientation?: string
}) {
  const icon = size === 'icon'
  return (
    <Toolbar orientation={orientation as React.ComponentProps<typeof Toolbar>['orientation']}>
      <ToolbarButton
        size={size as React.ComponentProps<typeof ToolbarButton>['size']}
        isActivated={isActivated === 'true'}
        aria-label='Bold'
      >
        {icon ? <PlusIcon aria-hidden /> : 'B'}
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton size={size as React.ComponentProps<typeof ToolbarButton>['size']} aria-label='Italic'>
        {icon ? <PlusIcon aria-hidden /> : 'I'}
      </ToolbarButton>
    </Toolbar>
  )
}

/* ------------------------------------------------------------------- Badge */

type BadgeStatus = React.ComponentProps<typeof Badge>['status']
type BadgeSize = React.ComponentProps<typeof Badge>['size']
type BadgeVariant = React.ComponentProps<typeof Badge>['variant']

export function BadgeVariantSpecimen({ status, size, variant }: { status?: string; size?: string; variant?: string }) {
  return (
    <Badge
      status={status as BadgeStatus}
      size={size as BadgeSize}
      variant={variant as BadgeVariant}
      count={status ?? 8}
      className='rounded-(--radius)'
    />
  )
}
