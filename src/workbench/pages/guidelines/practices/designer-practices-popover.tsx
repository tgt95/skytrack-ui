import { FieldRoot, FieldLabel, FieldControl } from '@/components/ui/field'
import {
  Popover,
  PopoverTrigger,
  PopoverPopup,
  PopoverClose,
  PopoverPortal,
  PopoverPositioner
} from '@/components/ui/popover'
import { Slider, SliderControl, SliderTrack, SliderIndicator, SliderThumb } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  popover: {
    Layout: [
      {
        recommended: (
          <Popover>
            <PopoverTrigger
              render={
                <Button variant='outline' size='default'>
                  Filter by priority
                </Button>
              }
            />
            <PopoverPortal>
              <PopoverPositioner sideOffset={8}>
                <PopoverPopup className='w-56 rounded-(--radius) border border-border bg-popover p-4 shadow-md space-y-2'>
                  <FieldRoot>
                    <FieldLabel>Minimum priority</FieldLabel>
                    <Slider aria-label='Minimum priority' defaultValue={[65]} min={10} max={120}>
                      <SliderControl className='flex h-8 items-center'>
                        <SliderTrack className='h-1.5 w-full rounded-(--radius) bg-muted'>
                          <SliderIndicator className='h-full rounded-(--radius) bg-primary' />
                          <SliderThumb className='size-4 rounded-(--radius) border-2 border-background bg-primary' />
                        </SliderTrack>
                      </SliderControl>
                    </Slider>
                  </FieldRoot>
                  <div className='flex justify-end'>
                    <PopoverClose
                      render={
                        <Button size='default' variant='default'>
                          Apply
                        </Button>
                      }
                    />
                  </div>
                </PopoverPopup>
              </PopoverPositioner>
            </PopoverPortal>
          </Popover>
        ),
        discouraged: (
          <Popover>
            <PopoverTrigger
              openOnHover
              delay={200}
              render={
                <Button variant='outline' size='default'>
                  Filter (Hover)
                </Button>
              }
            />
            <PopoverPortal>
              <PopoverPositioner sideOffset={8}>
                <PopoverPopup className='w-56 border border-border bg-popover p-4 space-y-2 shadow-md'>
                  <FieldRoot>
                    <FieldLabel>Filter</FieldLabel>
                    <FieldControl placeholder='Search by status or owner...' />
                  </FieldRoot>
                </PopoverPopup>
              </PopoverPositioner>
            </PopoverPortal>
          </Popover>
        )
      }
    ]
  }
}
