import * as React from 'react'
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerHueSlider,
  ColorPickerInput,
  ColorPickerPopup,
  ColorPickerPresets,
  ColorPickerTrigger
} from '@/components/ui/color-picker'
import { FieldDescription, FieldLabel, FieldRoot } from '@/components/ui/field'
import type { DemoMeta } from '@/workbench/shared/demo'

function ValueReadout({ value }: { value: string }) {
  return (
    <p className='text-sm text-muted-foreground'>
      Value: <span className='font-mono text-foreground'>{value}</span>
    </p>
  )
}

function DefaultColorPicker() {
  const [color, setColor] = React.useState('#7357FF')
  return (
    <div className='flex w-full max-w-64 flex-col gap-2'>
      <ColorPicker value={color} onValueChange={setColor} className='w-full'>
        <ColorPickerTrigger />
        <ColorPickerPopup />
      </ColorPicker>
      <ValueReadout value={color} />
    </div>
  )
}

function PresetColorPicker() {
  const [color, setColor] = React.useState('#16A34A')
  return (
    <div className='flex w-full max-w-64 flex-col gap-2'>
      <ColorPicker value={color} onValueChange={setColor} selection='preset' className='w-full'>
        <ColorPickerTrigger />
        <ColorPickerPopup />
      </ColorPicker>
      <ValueReadout value={color} />
    </div>
  )
}

function FieldColorPicker() {
  const id = React.useId()
  const [color, setColor] = React.useState('#2563EB')
  return (
    <FieldRoot className='w-full max-w-64'>
      <FieldLabel htmlFor={id}>Drone accent</FieldLabel>
      <ColorPicker value={color} onValueChange={setColor} className='w-full'>
        <ColorPickerTrigger id={id} />
        <ColorPickerPopup />
      </ColorPicker>
      <FieldDescription>Used for the drone marker and its legend entry.</FieldDescription>
    </FieldRoot>
  )
}

function ColorPickerStates() {
  return (
    <div className='flex flex-wrap items-start gap-6'>
      <div className='flex w-56 flex-col gap-2'>
        <span className='text-xs sub-heading'>Default</span>
        <ColorPicker defaultValue='#7357FF' className='w-full'>
          <ColorPickerTrigger />
          <ColorPickerPopup />
        </ColorPicker>
      </div>
      <div className='flex w-56 flex-col gap-2'>
        <span className='text-xs sub-heading'>Disabled</span>
        <ColorPicker defaultValue='#7357FF' disabled className='w-full'>
          <ColorPickerTrigger />
          <ColorPickerPopup />
        </ColorPicker>
      </div>
      <div className='flex w-56 flex-col gap-2'>
        <span className='text-xs sub-heading'>Invalid</span>
        <ColorPicker defaultValue='#7357FF' invalid className='w-full'>
          <ColorPickerTrigger />
          <ColorPickerPopup />
        </ColorPicker>
        <p className='text-sm text-destructive'>Choose a color for this drone.</p>
      </div>
      <div className='flex w-56 flex-col gap-2'>
        <span className='text-xs sub-heading'>Open</span>
        <ColorPicker defaultValue='#7357FF' defaultOpen className='w-full'>
          <ColorPickerTrigger />
          <ColorPickerPopup />
        </ColorPicker>
      </div>
      <div className='flex w-64 flex-col gap-2'>
        <span className='text-xs sub-heading'>Read only</span>
        <ColorPicker presentation='inline' readOnly defaultValue='#16A34A' className='w-full'>
          <ColorPickerArea />
          <ColorPickerHueSlider />
          <ColorPickerInput />
          <ColorPickerPresets />
        </ColorPicker>
      </div>
    </div>
  )
}

function CustomColorPicker() {
  const [color, setColor] = React.useState('#7357FF')
  return (
    <div className='flex w-full max-w-64 flex-col gap-2'>
      <ColorPicker value={color} onValueChange={setColor} selection='custom' className='w-full'>
        <ColorPickerTrigger />
        <ColorPickerPopup />
      </ColorPicker>
      <ValueReadout value={color} />
    </div>
  )
}

function AlphaColorPicker() {
  const [color, setColor] = React.useState('#7357FFCC')
  return (
    <div className='flex w-full max-w-64 flex-col gap-2'>
      <ColorPicker value={color} onValueChange={setColor} alpha className='w-full'>
        <ColorPickerTrigger />
        <ColorPickerPopup />
      </ColorPicker>
      <ValueReadout value={color} />
    </div>
  )
}

function InlineColorPicker() {
  const [color, setColor] = React.useState('#0D9488')
  return (
    <div className='flex w-full max-w-64 flex-col gap-3'>
      <ColorPicker presentation='inline' value={color} onValueChange={setColor} className='w-full'>
        <ColorPickerArea />
        <ColorPickerHueSlider />
        <ColorPickerInput />
        <ColorPickerPresets />
      </ColorPicker>
      <ValueReadout value={color} />
    </div>
  )
}

function CompactColorPicker() {
  const [color, setColor] = React.useState('#475569')
  return (
    <div className='flex w-full max-w-56 flex-col gap-2'>
      <ColorPicker value={color} onValueChange={setColor} selection='preset' size='sm' className='w-full'>
        <ColorPickerTrigger />
        <ColorPickerPopup />
      </ColorPicker>
      <ValueReadout value={color} />
    </div>
  )
}

export const demo: DemoMeta = {
  id: 'color-picker',
  title: 'Color Picker',
  description: 'A color value control with presets, custom HSV controls, and optional alpha.',
  group: 'Forms',
  variants: [
    { name: 'DEFAULT', render: () => <DefaultColorPicker /> },
    { name: 'PRESET', render: () => <PresetColorPicker /> },
    { name: 'FIELD', render: () => <FieldColorPicker /> },
    { name: 'STATES', render: () => <ColorPickerStates /> },
    { name: 'CUSTOM', render: () => <CustomColorPicker /> },
    { name: 'ALPHA', render: () => <AlphaColorPicker /> },
    { name: 'INLINE', render: () => <InlineColorPicker /> },
    { name: 'COMPACT', render: () => <CompactColorPicker /> }
  ]
}
