import { FieldRoot, FieldLabel } from '@/components/ui/field'
import {
  Select,
  SelectTrigger,
  SelectIcon,
  SelectValue,
  SelectPopup,
  SelectItem,
  SelectPortal,
  SelectPositioner
} from '@/components/ui/select'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  select: {
    Layout: [
      {
        recommended: (
          <FieldRoot className='w-full max-w-md'>
            <FieldLabel>Category</FieldLabel>
            <Select defaultValue=''>
              <SelectTrigger className='w-full justify-between'>
                <SelectValue placeholder='Select a category...' />
                <SelectIcon />
              </SelectTrigger>
              <SelectPortal>
                <SelectPositioner side='bottom' align='start' sideOffset={4} alignItemWithTrigger={false}>
                  <SelectPopup className='w-full border border-border bg-popover p-1 shadow-md'>
                    <SelectItem value='standard'>Standard</SelectItem>
                    <SelectItem value='advanced'>Advanced</SelectItem>
                  </SelectPopup>
                </SelectPositioner>
              </SelectPortal>
            </Select>
          </FieldRoot>
        ),
        discouraged: (
          <div className='w-full max-w-md'>
            <Select defaultValue=''>
              <SelectTrigger className='w-full justify-between'>
                <SelectValue placeholder='Select category (missing label)...' />
                <SelectIcon />
              </SelectTrigger>
              <SelectPortal>
                <SelectPositioner side='bottom' align='start' sideOffset={4} alignItemWithTrigger={false}>
                  <SelectPopup className='w-full border border-border bg-popover p-1 shadow-md'>
                    <SelectItem value='standard'>Standard</SelectItem>
                    <SelectItem value='advanced'>Advanced</SelectItem>
                  </SelectPopup>
                </SelectPositioner>
              </SelectPortal>
            </Select>
          </div>
        )
      }
    ]
  }
}
