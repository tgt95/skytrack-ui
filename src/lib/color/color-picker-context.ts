import * as React from 'react'
import type { ColorPreset } from '@/lib/color/color'

export type ColorPickerSelection = 'preset' | 'custom' | 'both'
export type ColorPickerPresentation = 'popover' | 'inline'
export type ColorPickerSize = 'sm' | 'default'

export type ColorPickerContextValue = {
  value: string
  setValue: (next: string) => void
  presentation: ColorPickerPresentation
  selection: ColorPickerSelection
  size: ColorPickerSize
  alpha: boolean
  disabled: boolean
  readOnly: boolean
  invalid: boolean
  presets: ColorPreset[]
}

export const ColorPickerContext = React.createContext<ColorPickerContextValue | null>(null)

/** Reads the nearest ColorPicker root. Parts fail loudly instead of rendering unlabeled controls. */
export function useColorPicker(): ColorPickerContextValue {
  const context = React.useContext(ColorPickerContext)
  if (!context) throw new Error('ColorPicker parts must be rendered inside <ColorPicker>')
  return context
}
