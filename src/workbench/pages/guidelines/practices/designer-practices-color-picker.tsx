import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Badge } from '@/components/ui/badge'
import { ColorPicker, ColorPickerPopup, ColorPickerTrigger, ColorSwatch } from '@/components/ui/color-picker'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'color-picker': {
    Behavior: [
      {
        recommended: (
          <div className='flex flex-wrap items-center gap-4 text-sm'>
            <span className='inline-flex items-center gap-1.5'>
              <ColorSwatch color='#2563EB' swatchSize='sm' />
              Blue · Survey
            </span>
            <span className='inline-flex items-center gap-1.5'>
              <ColorSwatch color='#16A34A' swatchSize='sm' />
              Green · Mapping
            </span>
          </div>
        ),
        discouraged: (
          <div className='flex items-center gap-3'>
            <ColorSwatch color='#2563EB' swatchSize='sm' />
            <ColorSwatch color='#16A34A' swatchSize='sm' />
            <ColorSwatch color='#DC2626' swatchSize='sm' />
          </div>
        )
      },
      {
        recommended: (
          <div className='flex items-center gap-2 text-sm'>
            <Badge status='success' count='Active' />
            <span className='text-muted-foreground'>Status uses a semantic token.</span>
          </div>
        ),
        discouraged: (
          <ColorPicker defaultValue='#DC2626' selection='preset' className='w-48'>
            <ColorPickerTrigger label='Status color' />
            <ColorPickerPopup />
          </ColorPicker>
        )
      },
      {
        recommended: (
          <div className='flex items-center gap-2 text-sm'>
            <ColorSwatch color='#7357FF66' swatchSize='sm' />
            <span>Overlay tint · 40% opacity</span>
          </div>
        ),
        discouraged: (
          <ColorPicker defaultValue='#16A34A66' alpha className='w-48'>
            <ColorPickerTrigger label='Drone marker color' />
            <ColorPickerPopup />
          </ColorPicker>
        )
      }
    ]
  }
}
