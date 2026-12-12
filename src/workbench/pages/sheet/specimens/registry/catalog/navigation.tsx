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
  TabsSpecimen
} from '@/workbench/pages/sheet/specimens/navigation'
import type { ComponentSpecimens } from '@/workbench/pages/sheet/specimens/registry/types'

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
