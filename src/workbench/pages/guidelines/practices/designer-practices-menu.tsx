import {
  Menu,
  MenuTrigger,
  MenuPopup,
  MenuItem,
  MenuGroup,
  MenuGroupLabel,
  MenuSeparator,
  MenuPortal,
  MenuPositioner
} from '@/components/ui/menu'
import { Button } from '@/components/ui/button'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  menu: {
    Layout: [
      {
        recommended: (
          <div className='flex items-center gap-2'>
            <Button variant='default' size='default'>
              Open project
            </Button>
            <Menu>
              <MenuTrigger
                render={
                  <Button variant='outline' size='default'>
                    Options ▾
                  </Button>
                }
              />
              <MenuPortal>
                <MenuPositioner side='bottom' align='start' sideOffset={4}>
                  <MenuPopup className='w-44 rounded-(--radius) border border-border bg-popover p-1 shadow-md'>
                    <MenuGroup>
                      <MenuGroupLabel className='px-2 py-1 text-muted-foreground'>Project</MenuGroupLabel>
                      <MenuItem className='rounded-sm px-2 py-1 hover:bg-accent'>Duplicate</MenuItem>
                      <MenuItem className='rounded-sm px-2 py-1 hover:bg-accent'>Export report</MenuItem>
                    </MenuGroup>
                    <MenuSeparator className='my-1 h-px bg-border' />
                    <MenuItem variant='destructive'>Delete project</MenuItem>
                  </MenuPopup>
                </MenuPositioner>
              </MenuPortal>
            </Menu>
          </div>
        ),
        discouraged: (
          <div className='flex items-center gap-2'>
            <Menu>
              <MenuTrigger
                render={
                  <Button variant='outline' size='default'>
                    Options ▾
                  </Button>
                }
              />
              <MenuPortal>
                <MenuPositioner side='bottom' align='start' sideOffset={4}>
                  <MenuPopup className='w-44 rounded-(--radius) border border-border bg-popover p-1 shadow-md'>
                    <MenuItem className='rounded-sm px-2 py-1 hover:bg-accent'>Duplicate</MenuItem>
                    <MenuItem className='rounded-sm px-2 py-1 hover:bg-accent'>Export report</MenuItem>
                    <MenuItem className='rounded-sm px-2 py-1 hover:bg-accent'>Open project</MenuItem>
                    <MenuSeparator className='my-1 h-px bg-border' />
                    <MenuItem variant='destructive'>Delete project</MenuItem>
                  </MenuPopup>
                </MenuPositioner>
              </MenuPortal>
            </Menu>
          </div>
        )
      }
    ]
  }
}
