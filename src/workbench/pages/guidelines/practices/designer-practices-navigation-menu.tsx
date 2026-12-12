import { FieldRoot, FieldLabel, FieldControl } from '@/components/ui/field'
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuPortal,
  NavigationMenuPositioner,
  NavigationMenuPopup,
  NavigationMenuViewport
} from '@/components/ui/navigation-menu'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'navigation-menu': {
    Layout: [
      {
        recommended: (
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem value='projects'>
                <NavigationMenuTrigger className='font-medium'>Projects</NavigationMenuTrigger>
                <NavigationMenuContent className='p-3 space-y-1 w-48'>
                  <NavigationMenuLink href='#' className='block p-2 hover:bg-muted'>
                    <div className='font-semibold'>Project review</div>
                    <div className='text-muted-foreground'>Manage records and review updates.</div>
                  </NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
            <NavigationMenuPortal>
              <NavigationMenuPositioner sideOffset={10}>
                <NavigationMenuPopup>
                  <NavigationMenuViewport />
                </NavigationMenuPopup>
              </NavigationMenuPositioner>
            </NavigationMenuPortal>
          </NavigationMenu>
        ),
        discouraged: (
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem value='search'>
                <NavigationMenuTrigger className='font-medium'>Search</NavigationMenuTrigger>
                <NavigationMenuContent className='p-3 space-y-2 w-48'>
                  <FieldRoot className='w-full'>
                    <FieldLabel>Search records</FieldLabel>
                    <FieldControl placeholder='Search records...' />
                  </FieldRoot>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
            <NavigationMenuPortal>
              <NavigationMenuPositioner sideOffset={10}>
                <NavigationMenuPopup>
                  <NavigationMenuViewport />
                </NavigationMenuPopup>
              </NavigationMenuPositioner>
            </NavigationMenuPortal>
          </NavigationMenu>
        )
      }
    ]
  }
}
