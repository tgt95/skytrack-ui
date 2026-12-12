import { Slider, SliderControl, SliderTrack, SliderIndicator, SliderThumb } from '@/components/ui/slider'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  slider: {
    Layout: [
      {
        recommended: (
          <div className='w-full max-w-md space-y-1.5'>
            <div className='flex justify-between font-medium'>
              <span>Opacity</span>
              <span>65%</span>
            </div>
            <Slider defaultValue={[65]} min={0} max={100}>
              <SliderControl className='flex items-center h-4'>
                <SliderTrack className='h-1.5 w-full rounded-(--radius) bg-muted'>
                  <SliderIndicator className='h-full bg-primary rounded-(--radius)' />
                  <SliderThumb className='h-3.5 w-3.5 rounded-(--radius) bg-primary border-2 border-background' />
                </SliderTrack>
              </SliderControl>
            </Slider>
          </div>
        ),
        discouraged: (
          <div className='w-full max-w-md'>
            <Slider defaultValue={[65]} min={0} max={100}>
              <SliderControl className='flex items-center h-4'>
                <SliderTrack className='h-1.5 w-full rounded-(--radius) bg-muted'>
                  <SliderThumb className='h-3.5 w-3.5 rounded-(--radius) bg-primary' />
                </SliderTrack>
              </SliderControl>
            </Slider>
          </div>
        )
      }
    ]
  }
}
