# Color Picker

> A color value control composed from Popover, Slider and Input.

- Last checked against package version: `0.1.6`
- Public export: `skytrack-ui/color-picker`
- Implementation: [`src/components/ui/color-picker.tsx`](../../../../../src/components/ui/color-picker.tsx)
- Public type declaration: generated declaration `dist-lib/components/ui/color-picker.d.ts` is produced from source by the package build; source types are exported in [`src/components/ui/color-picker.tsx`](../../../../../src/components/ui/color-picker.tsx).
- Showcase demo id: `color-picker`
- Closest demo: [`src/demos/color-picker.demo.tsx`](../../../../../src/demos/color-picker.demo.tsx)

## Overview

Color Picker selects one color value and reports it as an uppercase hex string. The same value drives the preset palette, the saturation/brightness area, the hue and opacity sliders, and the hex field, so every part stays in sync. `presentation` chooses a trigger that opens a popover or an always-visible inline panel; `selection` chooses presets, custom HSV controls, or both; `alpha` adds the opacity slider and eight-digit hex values; `size` sets trigger and area scale.

**Live demo variant:** `DEFAULT`

```tsx
import * as React from 'react'
import { ColorPicker, ColorPickerPopup, ColorPickerTrigger } from '@/components/ui/color-picker'

export function ColorPickerDemo() {
  const [color, setColor] = React.useState('#7357FF')

  return (
    <ColorPicker value={color} onValueChange={setColor} className='w-64'>
      <ColorPickerTrigger />
      <ColorPickerPopup />
    </ColorPicker>
  )
}
```

## Usage

Use Color Picker for user-owned data colors such as drone marker accents, tag colors, or chart series. If the value must map to a semantic state, use the semantic token directly and a normal status control instead. If the choice is a fixed product palette, prefer `selection='preset'` so people cannot drift from the palette.

**Live demo variant:** `DEFAULT`

## Anatomy

### Composition Tree

```text
<ColorPicker value={color} onValueChange={setColor}>
└─ <Popover>
   ├─ <ColorPickerTrigger>            (PopoverTrigger rendering a button)
   └─ <ColorPickerPopup>              (Portal + Positioner + Popup)
      ├─ <ColorPickerArea>            (saturation/brightness, preset-custom only)
      ├─ <ColorPickerHueSlider>       (preset-custom only)
      ├─ <ColorPickerAlphaSlider>     (alpha + preset-custom only)
      ├─ <ColorPickerInput>           (hex entry, preset-custom only)
      └─ <ColorPickerPresets>         (preset + both only)
```

ColorPicker composes the following parts:

1. `ColorPicker` (Root; owns value, editability, presets and popup state)
2. `ColorPickerTrigger` (A real button with a swatch, the current value and a caret)
3. `ColorPickerPopup` (Portals the panel and positions it below the trigger)
4. `ColorPickerArea` (Two-axis saturation and brightness area with hidden range inputs)
5. `ColorPickerHueSlider` (Hue slider composed from `Slider`)
6. `ColorPickerAlphaSlider` (Opacity slider; renders only when `alpha` is true)
7. `ColorPickerInput` (Hex text field with a live swatch adornment)
8. `ColorPickerPresets` (Fixed labeled palette; renders unless `selection='custom'`)
9. `ColorSwatch` (Standalone color chip for other surfaces)

`ColorPickerPopup` renders the default panel when given no children. Pass children to reorder or omit parts, for example to hide the area while keeping presets and hex entry.

**Live demo variant:** `PRESET`

## Variants & states

- `presentation`: `popover` (default) opens from `ColorPickerTrigger`; `inline` renders the panel in place and ignores trigger/popup parts.
- `selection`: `both` (default) shows presets and custom controls; `preset` shows only the fixed palette; `custom` hides presets and shows area, hue, alpha and hex entry.
- `alpha`: `false` (default) emits six-digit hex; `true` adds the opacity slider and emits eight-digit hex.
- `size`: `sm` uses 32px trigger and 128px area; `default` uses 40px trigger and 160px area.
- States: `disabled`, `invalid`, `readOnly`, and open/closed for the popover presentation.
- Controlled or uncontrolled: use `value` with `onValueChange`, or `defaultValue` alone.
- Form submission: pass `name` to render a hidden input with the current value.
- Preset palette: pass `presets` as `{ label, value }[]` to override the default labeled palette.

**Live demo variant:** `STATES`

## Accessibility

The trigger is a native button named `Choose color, <value>` unless the caller supplies `aria-label` or `aria-labelledby`. The popup is labeled `Color picker`. Preset swatches are buttons with `aria-pressed` and a visible `title`/accessible label; the selected preset also carries a check glyph, so color is never the only cue. The saturation/brightness area exposes hidden range inputs labeled `Saturation` and `Brightness` with percent value text. Hue and opacity sliders expose degree and percent value text. The hex field uses the current value as its name fallback and sets `aria-invalid` when the picker is invalid. Read-only parts stay focusable and inspectable while blocking edits.

**Live demo variant:** `DEFAULT`

## API & examples

Import `ColorPicker`, `ColorPickerTrigger`, `ColorPickerPopup`, `ColorPickerPresets`, `ColorPickerInput`, `ColorPickerArea`, `ColorPickerHueSlider`, `ColorPickerAlphaSlider`, `ColorSwatch`, and their prop types from `skytrack-ui/color-picker` or `@/components/ui/color-picker`. `ColorPicker` accepts `value`, `defaultValue`, `onValueChange`, `presentation`, `selection`, `size`, `alpha`, `presets`, `disabled`, `readOnly`, `invalid`, `open`, `defaultOpen`, `onOpenChange`, `name`, `className` and `children`.

```tsx
<ColorPicker presentation='inline' selection='custom' alpha defaultValue='#7357FFCC' onValueChange={setColor}>
  <ColorPickerArea />
  <ColorPickerHueSlider />
  <ColorPickerAlphaSlider />
  <ColorPickerInput />
</ColorPicker>
```

**Live demo variant:** `INLINE`

## Evidence and limits

- Package/version checked: `0.1.6`.
- Export: [`package.json`](../../../../../package.json) — `./color-picker`.
- Source, public declarations, and closest demo: linked above.
- Limits or unverified behavior: Gradient authoring, eyedropper sampling, recent colors, and RGB/HSL entry modes are not implemented. The preset palette is a fixed data palette, not a theme token set; product surfaces that need semantic status colors must use semantic tokens instead. The package build must be run before `dist-lib` declarations exist for this component.
