import * as React from 'react'
import type { ControlSize } from '@/lib/control-sizes'
import { SidebarSpecimen } from '@/workbench/pages/sheet/specimens/layout'
import { CommandSpecimen, ContextMenuSpecimen, MenuSpecimen } from '@/workbench/pages/sheet/specimens/menus'
import {
  AccordionSpecimen,
  InlineEditSpecimen,
  PageHeaderSpecimen,
  PaginationSpecimen,
  TabsSpecimen
} from '@/workbench/pages/sheet/specimens/navigation'
import { setting, type SpecimenSettings } from '@/workbench/pages/sheet/specimens/registry/types'

export function renderConfiguredNavigationSpecimen(
  specId: string,
  settings: SpecimenSettings
): React.ReactNode | undefined {
  switch (specId) {
    case 'inline-edit':
      return <InlineEditSpecimen />
    case 'command':
      return <CommandSpecimen />
    case 'pagination':
      return (
        <PaginationSpecimen
          linkSize={setting(settings, 'link size', 'icon') as 'default' | 'sm' | 'lg' | 'icon'}
          linkVariant={setting(settings, 'link variant', 'ghost') as 'ghost' | 'outline'}
        />
      )
    case 'page-header':
      return <PageHeaderSpecimen />
    case 'context-menu':
      return (
        <ContextMenuSpecimen
          variant={setting(settings, 'item variant', 'default')}
          inset={setting(settings, 'item inset', 'false')}
        />
      )
    case 'menu':
      return (
        <MenuSpecimen
          variant={setting(settings, 'item variant', 'default')}
          inset={setting(settings, 'item inset', 'false')}
        />
      )
    case 'accordion':
      return <AccordionSpecimen />
    case 'tabs':
      return (
        <TabsSpecimen
          defaultTab={setting(settings, 'default value', 'one') as 'none' | 'one' | 'two' | 'three'}
          listVariant={setting(settings, 'list variant', 'line') as 'filled' | 'pill' | 'line'}
          listWidth={setting(settings, 'list width', 'hug') as 'full' | 'hug'}
          tabSize={setting(settings, 'tab size', 'default') as 'default' | 'xs' | 'sm' | 'lg'}
          indicatorSide={setting(settings, 'indicator side', 'left') as 'left' | 'right'}
          orientation={setting(settings, 'orientation', 'horizontal') as 'horizontal' | 'vertical'}
          disabledTab={setting(settings, 'disabled tab', 'none') as 'none' | 'one' | 'two' | 'three'}
          activation={setting(settings, 'activation', 'manual') as 'manual' | 'automatic'}
          focusLoop={setting(settings, 'focus loop', 'loop') as 'loop' | 'stop'}
        />
      )
    case 'sidebar':
      return (
        <SidebarSpecimen
          side={setting(settings, 'side', 'left') as 'left' | 'right'}
          variant={setting(settings, 'variant', 'sidebar') as 'sidebar' | 'floating' | 'inset'}
          collapsible={setting(settings, 'collapsible', 'offcanvas') as 'offcanvas' | 'icon' | 'none'}
          menuButtonSize={setting(settings, 'menu button size', 'default') as ControlSize}
          menuButtonVariant={setting(settings, 'menu button variant', 'default') as 'default' | 'outline'}
          submenuButtonSize={setting(settings, 'submenu button size', 'md') as 'sm' | 'md'}
        />
      )
    default:
      return undefined
  }
}
