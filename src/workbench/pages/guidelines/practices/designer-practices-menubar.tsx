import { Input } from '@/components/ui/input'
import { Menu, MenuTrigger, MenuPopup, MenuItem, MenuPortal, MenuPositioner, MenuShortcut } from '@/components/ui/menu'
import { Menubar } from '@/components/ui/menubar'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  menubar: {
    Layout: [
      {
        recommended: (
          <Menubar>
            <Menu>
              <MenuTrigger className='h-7 rounded-(--radius) px-2 font-medium hover:bg-accent'>File</MenuTrigger>
              <MenuPortal>
                <MenuPositioner side='bottom' align='start' sideOffset={4}>
                  <MenuPopup>
                    <MenuItem>
                      Save changes <MenuShortcut>⌘S</MenuShortcut>
                    </MenuItem>
                    <MenuItem>
                      Export report <MenuShortcut>⌘E</MenuShortcut>
                    </MenuItem>
                  </MenuPopup>
                </MenuPositioner>
              </MenuPortal>
            </Menu>
            <Menu>
              <MenuTrigger className='h-7 rounded-(--radius) px-2 font-medium hover:bg-accent'>View</MenuTrigger>
              <MenuPortal>
                <MenuPositioner side='bottom' align='start' sideOffset={4}>
                  <MenuPopup>
                    <MenuItem>
                      Reset layout <MenuShortcut>⌘0</MenuShortcut>
                    </MenuItem>
                  </MenuPopup>
                </MenuPositioner>
              </MenuPortal>
            </Menu>
          </Menubar>
        ),
        discouraged: (
          <Menubar className='flex items-center gap-2'>
            <Menu>
              <MenuTrigger className='h-7 rounded-(--radius) px-2 font-medium hover:bg-accent'>File</MenuTrigger>
              <MenuPortal>
                <MenuPositioner side='bottom' align='start' sideOffset={4}>
                  <MenuPopup>
                    <MenuItem>Save</MenuItem>
                  </MenuPopup>
                </MenuPositioner>
              </MenuPortal>
            </Menu>
            <div className='px-1'>
              <Input placeholder='Search records...' size='default' className='w-40' />
            </div>
          </Menubar>
        )
      }
    ]
  }
}
