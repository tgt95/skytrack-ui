import type { ControlSize } from '@/lib/control-sizes'
import { SidebarSpecimen } from '@/workbench/pages/sheet/specimens/layout'
import {
  CommandSpecimen,
  ContextMenuSpecimen,
  MenuSpecimen,
  MenubarSpecimen,
  NavigationMenuSpecimen
} from '@/workbench/pages/sheet/specimens/menus'
import {
  BreadcrumbSpecimen,
  InlineEditSpecimen,
  PageHeaderSpecimen,
  PaginationSpecimen,
  TabsSpecimen,
  AccordionSpecimen
} from '@/workbench/pages/sheet/specimens/navigation'
import {
  type ComponentSpecimens,
  setting,
  type SpecimenSettings
} from '@/workbench/pages/sheet/specimens/registry/types'
import * as React from 'react'

export const navigationSpecimens: Record<string, ComponentSpecimens> = {
  'inline-edit': {
    states: (state) => <InlineEditSpecimen state={state} />
  },
  breadcrumb: {
    states: (state) => <BreadcrumbSpecimen state={state} />
  },
  command: {
    states: (state) => <CommandSpecimen state={state} />
  },
  pagination: {
    'link size': (value) => <PaginationSpecimen linkSize={value as 'default' | 'sm' | 'lg' | 'icon'} />,
    'link variant': (value) => <PaginationSpecimen linkVariant={value as 'ghost' | 'outline'} />,
    states: () => <PaginationSpecimen />
  },
  'page-header': {
    states: (state) => <PageHeaderSpecimen state={state} />
  },
  'context-menu': {
    'item variant': (value) => <ContextMenuSpecimen variant={value} />,
    'item inset': (value) => <ContextMenuSpecimen inset={value} />
  },
  menu: {
    'item variant': (value) => <MenuSpecimen variant={value} />,
    'item inset': (value) => <MenuSpecimen inset={value} />
  },
  menubar: {
    states: (state) => <MenubarSpecimen state={state} />
  },
  'navigation-menu': {
    states: (state) => <NavigationMenuSpecimen state={state} />
  },
  sidebar: {
    side: (value) => <SidebarSpecimen side={value as 'left' | 'right'} />,
    variant: (value) => <SidebarSpecimen variant={value as 'sidebar' | 'floating' | 'inset'} />,
    collapsible: (value) => <SidebarSpecimen collapsible={value as 'offcanvas' | 'icon' | 'none'} />,
    'menu button size': (value) => <SidebarSpecimen menuButtonSize={value as ControlSize} />,
    'menu button variant': (value) => <SidebarSpecimen menuButtonVariant={value as 'default' | 'outline'} />,
    'submenu button size': (value) => <SidebarSpecimen submenuButtonSize={value as 'sm' | 'md'} />,
    states: (state) => <SidebarSpecimen state={state} />
  },
  tabs: {
    'default value': (value) => <TabsSpecimen defaultTab={value as 'none' | 'one' | 'two' | 'three'} />,
    'list variant': (value) => <TabsSpecimen listVariant={value as 'filled' | 'pill' | 'line'} />,
    'tab size': (value) => <TabsSpecimen tabSize={value as 'default'} />,
    'list width': (value) => <TabsSpecimen listWidth={value as 'full' | 'hug'} />,
    'indicator side': (value) => <TabsSpecimen indicatorSide={value as 'left' | 'right'} orientation='vertical' />,
    orientation: (value) => <TabsSpecimen orientation={value as 'horizontal' | 'vertical'} />,
    'disabled tab': (value) => <TabsSpecimen disabledTab={value as 'none' | 'one' | 'two' | 'three'} />,
    activation: (value) => <TabsSpecimen activation={value as 'manual' | 'automatic'} />,
    'focus loop': (value) => <TabsSpecimen focusLoop={value as 'loop' | 'stop'} />
  }
}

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
