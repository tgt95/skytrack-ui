# Color Picker

> A field or panel for choosing one color value.

- Last checked against package version: `0.1.6`
- Public export: `skytrack-ui/color-picker`
- Implementation: [`src/components/ui/color-picker.tsx`](../../../../../src/components/ui/color-picker.tsx)
- Public type declaration: generated from source at build time; source types are exported in [`src/components/ui/color-picker.tsx`](../../../../../src/components/ui/color-picker.tsx).
- Showcase demo id: `color-picker`
- Closest demo: [`src/demos/color-picker.demo.tsx`](../../../../../src/demos/color-picker.demo.tsx)

## Usage

Use Color Picker when people choose a color that belongs to their data, such as a drone accent, a tag, or a chart series.

- **Fit:** Settings and forms that need a fixed palette, a custom color, or both.
- **Avoid:** Semantic status colors, which must stay tied to design tokens, and decorative color browsing.
- **Best alternative:** For a fixed product palette only, set `selection='preset'`. For always-visible editing, use the inline presentation.

**Live demo variant:** `DEFAULT`

## Types

Use a popover picker in dense forms, an inline panel in settings sidebars, presets only when the palette is fixed, custom only when any color is allowed, and alpha when transparency is meaningful.

**Live demo variant:** `INLINE`

## Behavior

Clicking the trigger opens the panel below it. Choosing a preset updates the swatch, the hex value and the custom controls together.

- **Presets:** Each swatch has a text label and a check glyph on the selected value, so color is not the only cue.
- **Custom:** Dragging in the area changes saturation and brightness; the hue and opacity sliders update the same value.
- **Hex entry:** Typing a valid hex value applies it immediately; an invalid value reverts on blur or `Escape`.
- **Dismissal:** `Escape` or an outside click closes the popover without reverting the committed value.
- **Read only:** The panel stays inspectable but blocks every edit.

| Do                                                          | Don't                                                             | Why                                                            |
| ----------------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------- |
| Pair color with a label or glyph.                           | Rely on color alone to carry meaning.                             | Color-blind and low-vision readers need a second cue.          |
| Keep semantic status colors on design tokens.               | Let people pick a status color freely.                            | Status meaning must stay consistent across screens and themes. |
| Use alpha only when the surface benefits from transparency. | Add an opacity slider to identity colors that must stay readable. | Partial opacity can break contrast and marker legibility.      |

**Live demo variant:** `PRESET`

## Layout

Place the picker in a form row with a visible label and supporting text.

- **Trigger:** Show a swatch, the hex value and a caret. Keep the row height consistent with other inputs.
- **Popover:** The panel opens below the trigger, aligned to its left edge, and flips near viewport edges.
- **Inline:** Stack the area, sliders, hex field and presets with a consistent gap.
- **Preset grid:** Six columns keep labels reachable and the panel compact.

**Live demo variant:** `DEFAULT`

## Accessibility

Label the trigger and the popup. Preset buttons expose pressed state and labels. The area, hue and opacity controls expose their own names and value text to assistive technology. Read-only and invalid states are announced.

**Live demo variant:** `DEFAULT`

## Content

Use uppercase six-digit hex by default, or eight-digit hex when alpha is on.

- **Labels:** Name the color by what it controls, such as "Drone accent", not "Color".
- **Helper text:** Explain where the color appears.
- **Errors:** Say what to fix, such as "Choose a color for this drone."

**Live demo variant:** `FIELD`
