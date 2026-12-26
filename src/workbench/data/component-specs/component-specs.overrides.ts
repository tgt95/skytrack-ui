import { buttonVariantConfig } from '@/lib/variants/button-variants'
import { CONTROL_SIZE_CLASSES } from '@/lib/control-sizes'
import { toggleVariantConfig } from '@/lib/variants/toggle-variants'
import type { ComponentSpecOverride } from './index'

/**
 * Hand-authored judgment data for the Sheet: grouping, states, physical sizes,
 * copy, ordering and the axis mappings that component source cannot express.
 *
 * Facts stay out of this file. An axis with `from` takes its values and default
 * from component-specs.generated.json; keep `values` here only when the Sheet
 * intentionally shows a curated subset or order.
 */

/** Curated cva value lists for axes the Sheet narrows deliberately. */
const BUTTON_VARIANTS = Object.keys(buttonVariantConfig.variants.variant)
const BUTTON_SIZES = Object.keys(buttonVariantConfig.variants.size)
const TOGGLE_VARIANTS = Object.keys(toggleVariantConfig.variants.variant)
const TOGGLE_SIZES = Object.keys(toggleVariantConfig.variants.size)

const CONTROL_SIZE_VALUES = Object.keys(CONTROL_SIZE_CLASSES)

export const SPEC_OVERRIDES: ComponentSpecOverride[] = [
  {
    id: 'button',
    title: 'Button',
    group: 'Actions',
    axes: [
      { name: 'variant', from: 'variant' },
      { name: 'size', from: 'size' }
    ],
    states: ['hover', 'focus-visible', 'disabled', 'focusableWhenDisabled', 'loading (composed)'],
    statePreview: false,
    statePreviewNote:
      'Hover, focus and disabled are CSS interaction states; the variant preview covers the visual axes.',
    sizes: 'Heights: default 36 · xs 24 · sm 32 · lg 40 px. Icon sizes match: 36 · 24 · 32 · 40 px.',
    note: 'Dialog, Alert Dialog, Drawer and Toast triggers and closes reuse these six variants and eight sizes.'
  },
  {
    id: 'split-button',
    title: 'Split Button',
    group: 'Actions',
    axes: [
      { name: 'variant', from: 'variant' },
      { name: 'size', values: ['xs', 'sm', 'default', 'lg'], default: 'default' },
      {
        name: 'action state',
        values: ['enabled', 'disabled'],
        default: 'enabled',
        note: 'Interaction state of the action slot; source exposes a disabled prop, not a named axis.'
      }
    ],
    states: ['default', 'hover', 'focus-visible', 'menu open', 'disabled action'],
    sizes:
      'Uses the Button control heights: xs 24 · sm 32 · default 40 · lg 48 px. The icon trigger matches the action height.',
    note: 'Composes Button with Menu. Both parts inherit the same variant and size; the trigger only adds the square width.'
  },
  {
    id: 'filter-button',
    title: 'Filter Button',
    group: 'Actions',
    axes: [
      { name: 'variant', values: BUTTON_VARIANTS, default: 'outline' },
      { name: 'size', values: CONTROL_SIZE_VALUES, default: 'sm' }
    ],
    states: ['closed', 'open', 'option checked', 'option disabled', 'disabled trigger'],
    statePreview: false,
    statePreviewNote:
      'Popup, option and disabled states need a live interaction; the configured preview shows the trigger.',
    sizes: 'Uses the Button control heights: xs 24 · sm 32 · default 40 · lg 48 px.',
    note: 'Button trigger with a checkbox popup. Trigger content stays caller-owned; a split clear action appears while values are selected.'
  },
  {
    id: 'toggle',
    title: 'Toggle',
    group: 'Actions',
    axes: [
      { name: 'variant', from: 'variant' },
      { name: 'size', from: 'size' }
    ],
    states: ['pressed', 'unpressed', 'disabled', 'focus-visible'],
    statePreview: false,
    statePreviewNote:
      'Pressed and focus states are browser-driven; the configured preview shows every variant and size.',
    sizes: 'Heights: default 36 · xs 24 · sm 32 · lg 40 px. Icon sizes match: 36 · 24 · 32 · 40 px.',
    note: 'segmented and brand only read differently while pressed; pair them with Toggle Group.'
  },
  {
    id: 'toggle-group',
    title: 'Toggle Group',
    group: 'Actions',
    axes: [
      { name: 'variant', values: TOGGLE_VARIANTS, default: 'default' },
      {
        name: 'size',
        values: TOGGLE_SIZES,
        default: 'default'
      },
      { name: 'orientation', values: ['horizontal', 'vertical'], default: 'horizontal' }
    ],
    states: ['single selection (default)', 'multiple selection', 'pressed', 'disabled'],
    statePreview: false,
    statePreviewNote: 'Selection and pressed states are interactive; the configured preview shows the rendered group.',
    sizes: 'The group cascades variant and size to every Toggle child.',
    note: 'segmented adds the inset background and gap around the group.'
  },
  {
    id: 'toolbar',
    title: 'Toolbar',
    group: 'Actions',
    axes: [
      { name: 'size (button)', values: ['default', 'sm', 'lg', 'icon'], default: 'default' },
      { name: 'isActivated', values: ['false', 'true'], default: 'false' },
      { name: 'orientation', values: ['horizontal', 'vertical'], default: 'horizontal' }
    ],
    code: (settings) =>
      `<Toolbar orientation='${settings.orientation ?? 'horizontal'}'>\n  <ToolbarButton size='${settings['size (button)'] ?? 'default'}' isActivated={${settings.isActivated === 'true'}}>\n    Bold\n  </ToolbarButton>\n  <ToolbarSeparator />\n  <ToolbarButton size='${settings['size (button)'] ?? 'default'}'>\n    Italic\n  </ToolbarButton>\n</Toolbar>`,
    states: ['default', 'activated', 'disabled', 'focus-visible'],
    statePreview: false,
    statePreviewNote: 'Activated and focus states are interactive; the configured preview shows the toolbar parts.',
    sizes: 'Button heights: default 32 · sm 28 · lg 36 · icon 32 px.',
    note: 'Also ships Link, Group, Separator and Input parts for inspector-style toolbars.'
  },
  {
    id: 'autocomplete',
    title: 'Autocomplete',
    group: 'Forms',
    axes: [
      { name: 'input context', values: ['standalone', 'group'], default: 'standalone' },
      { name: 'input size', values: ['default', 'xs', 'sm', 'lg'], default: 'default' },
      { name: 'input group size', values: ['default', 'xs', 'sm', 'lg'], default: 'default' }
    ],
    states: ['placeholder', 'filled', 'disabled', 'invalid', 'empty', 'highlighted'],
    statePreview: false,
    statePreviewNote: 'Popup, highlight and empty states need a live query; the configured preview shows the input.',
    sizes: 'Input group heights: default 36 · xs 24 · sm 32 · lg 40 px.',
    note: 'Use context=group when the input sits inside AutocompleteInputGroup; standalone draws its own border.'
  },
  {
    id: 'calendar',
    title: 'Calendar',
    group: 'Forms',
    states: ['single selection', 'range', 'disabled days'],
    note: 'Day picker supporting single or range selection, with month and year selectors.'
  },
  {
    id: 'checkbox',
    title: 'Checkbox',
    group: 'Forms',
    states: ['unchecked', 'checked', 'indeterminate', 'disabled', 'invalid'],
    sizes: 'Box is 16 px (size-4); change it through className.',
    note: 'Checked and indeterminate share the primary fill; the indicator swaps check and minus.'
  },
  {
    id: 'checkbox-group',
    title: 'Checkbox Group',
    group: 'Forms',
    states: ['multiple values', 'disabled'],
    note: 'No built-in size or orientation. Layout comes from className on the group.'
  },
  {
    id: 'combobox',
    title: 'Combobox',
    group: 'Forms',
    axes: [
      { name: 'size (input group)', values: ['default', 'xs', 'sm', 'lg'], default: 'default' },
      { name: 'shape', from: 'shape' },
      {
        name: 'size (standalone trigger)',
        values: ['default', 'xs', 'sm', 'lg'],
        default: 'default',
        note: 'Maps to ComboboxTriggerButton size in the standalone trigger pattern; the snippet shows the inline input group.'
      }
    ],
    code: (settings) => {
      const size = settings['size (input group)'] ?? 'default'
      const chips = settings.shape === 'chips'
      const root = chips ? '<Combobox items={fruits} multiple defaultValue={[fruits[0]]}>' : '<Combobox items={fruits}>'
      const field = chips
        ? `  <ComboboxInputGroup size='${size}' shape='chips'>\n    <ComboboxChips aria-label='Selected fruit'>\n      <ComboboxValue>\n        {(value: (typeof fruits)[number][]) =>\n          value.map((fruit) => (\n            <ComboboxChip key={fruit.value} aria-label={fruit.label}>\n              {fruit.label}\n              <ComboboxChipRemove aria-label='Remove fruit' />\n            </ComboboxChip>\n          ))\n        }\n      </ComboboxValue>\n      <ComboboxInput placeholder='Add fruit' aria-label='Add fruit' />\n    </ComboboxChips>\n  </ComboboxInputGroup>`
        : `  <ComboboxInputGroup size='${size}'>\n    <ComboboxInput placeholder='Pick a fruit' aria-label='Pick a fruit' />\n    <ComboboxClear aria-label='Clear selection' />\n    <ComboboxTrigger aria-label='Open list' />\n  </ComboboxInputGroup>`
      return `const fruits = [\n  { label: 'Apple', value: 'apple' },\n  { label: 'Orange', value: 'orange' },\n  { label: 'Mango', value: 'mango' }\n]\n\n${root}\n${field}\n  <ComboboxPortal>\n    <ComboboxPositioner side='bottom' align='start' sideOffset={4}>\n      <ComboboxPopup>\n        <ComboboxEmpty>No fruit found.</ComboboxEmpty>\n        <ComboboxList>\n          {(item: (typeof fruits)[number]) => (\n            <ComboboxItem value={item}>\n              <ComboboxItemIndicator />\n              <span className='col-start-2'>{item.label}</span>\n            </ComboboxItem>\n          )}\n        </ComboboxList>\n      </ComboboxPopup>\n    </ComboboxPositioner>\n  </ComboboxPortal>\n</Combobox>`
    },
    states: ['placeholder', 'filled', 'focused', 'disabled', 'invalid', 'selected', 'empty'],
    statePreview: false,
    statePreviewNote: 'Popup, focus and selection states need a live query; the configured preview shows the trigger.',
    sizes: 'Input group heights: default 36 · xs 24 · sm 32 · lg 40 px.',
    note: 'shape=chips wraps selected values as chips inside the field.'
  },
  {
    id: 'date-picker',
    title: 'Date Picker',
    group: 'Forms',
    axes: [{ name: 'mode', values: ['single', 'range', 'week'], default: 'single' }],
    code: (settings) => {
      if (settings.mode === 'range') return "<DateRangePicker placeholder='Select a date range' />"
      if (settings.mode === 'week') return "<DateWeekPicker placeholder='Select a week' />"
      return "<DatePicker placeholder='Select a date' />"
    },
    states: ['open', 'preset selection', 'disabled'],
    note: 'Single date, date range, or ISO week selection via popover calendar.'
  },
  {
    id: 'color-picker',
    title: 'Color Picker',
    group: 'Forms',
    axes: [
      {
        name: 'presentation',
        values: ['popover', 'inline'],
        default: 'popover',
        note: 'Popover opens the panel from a trigger; inline renders the panel in place.'
      },
      {
        name: 'selection',
        values: ['preset', 'custom', 'both'],
        default: 'both',
        note: 'Preset shows only the fixed palette, custom shows the area/hue/input controls, both shows all.'
      },
      {
        name: 'alpha',
        values: ['false', 'true'],
        default: 'false',
        note: 'Boolean prop. True adds the opacity slider and eight-digit hex values.'
      },
      { name: 'size', from: 'size' }
    ],
    code: (settings) => {
      const presentation = settings.presentation ?? 'popover'
      const selection = settings.selection ?? 'both'
      const alpha = settings.alpha === 'true'
      const size = settings.size ?? 'default'
      if (presentation === 'inline') {
        return `<ColorPicker presentation='inline' selection='${selection}' alpha={${alpha}} size='${size}' defaultValue='#7357FF'>\n  <ColorPickerArea />\n  <ColorPickerHueSlider />\n  <ColorPickerAlphaSlider />\n  <ColorPickerInput />\n  <ColorPickerPresets />\n</ColorPicker>`
      }
      return `<ColorPicker selection='${selection}' alpha={${alpha}} size='${size}' defaultValue='#7357FF'>\n  <ColorPickerTrigger />\n  <ColorPickerPopup />\n</ColorPicker>`
    },
    states: ['default', 'open', 'disabled', 'invalid', 'readonly'],
    sizes: 'Trigger heights: sm 32 · default 40 px. Area: sm 128 · default 160 px.',
    note: 'Presets, custom HSV controls and optional alpha share one value. Read-only keeps the panel inspectable while blocking edits.'
  },
  {
    id: 'field',
    title: 'Field',
    group: 'Forms',
    axes: [
      { name: 'orientation', from: 'orientation' },
      { name: 'control size', values: CONTROL_SIZE_VALUES, source: 'size', note: 'Maps to FieldControl size.' }
    ],
    code: (settings) =>
      `<FieldRoot orientation='${settings.orientation ?? 'vertical'}'>\n  <FieldLabel>Call sign</FieldLabel>\n  <FieldControl size='${settings['control size'] ?? 'default'}' placeholder='SKY-104' />\n  <FieldDescription>Shown on the mission map.</FieldDescription>\n</FieldRoot>`,
    states: ['filled', 'invalid', 'disabled'],
    note: 'Composes Label, Control, Description, Error, Validity and Group/Row helpers. orientation=horizontal places the label and control side by side. Disabled and invalid cascade to the parts.'
  },
  {
    id: 'fieldset',
    title: 'Fieldset',
    group: 'Forms',
    states: ['enabled', 'disabled'],
    note: 'Legend is 16 px semibold; rows sit 16 px apart. Add fields inside it.'
  },
  {
    id: 'form',
    title: 'Form',
    group: 'Forms',
    states: ['valid', 'invalid'],
    note: 'Zod-backed form wrapper. Error copy comes from the Field parts you place inside it.'
  },
  {
    id: 'dropzone',
    title: 'Dropzone',
    group: 'Forms',
    states: ['idle', 'dragging', 'disabled'],
    note: 'Accepts accept, multiple, disabled, hint and buttonLabel props; onFilesSelected receives the selected File array.'
  },
  {
    id: 'inline-edit',
    title: 'Inline Edit',
    group: 'Forms',
    states: ['viewing', 'editing', 'submitting', 'disabled'],
    note: 'Switches between static text and an editable input in place.'
  },
  {
    id: 'input',
    title: 'Input',
    group: 'Forms',
    axes: [
      { name: 'size', values: ['default', 'xs', 'sm', 'lg'], default: 'default' },
      {
        name: 'adornment',
        values: ['none', 'start', 'end', 'both'],
        default: 'none',
        note: 'Chooses which InputAdornment slot the preview fills; Input takes startAdornment / endAdornment nodes, not an adornment prop.'
      },
      {
        name: 'adornment position',
        from: 'position',
        values: ['start', 'end'],
        source: 'position',
        note: 'Values come from InputAdornment position; Input places the adornment itself, so the snippet uses the startAdornment / endAdornment slots.'
      }
    ],
    code: (settings) => {
      const adornment = settings.adornment ?? 'none'
      const start = adornment === 'start' || adornment === 'both'
      const end = adornment === 'end' || adornment === 'both'
      const lines = [
        '<Input',
        `  size='${settings.size ?? 'default'}'`,
        "  placeholder='Call sign'",
        start ? "  startAdornment={<span aria-hidden='true'>SKY</span>}" : null,
        end ? "  endAdornment={<span className='text-xs'>kg</span>}" : null,
        '/>'
      ]
      return lines.filter((line): line is string => line !== null).join('\n')
    },
    states: ['default', 'filled', 'disabled', 'invalid'],
    sizes: 'Heights: default 36 · xs 24 · sm 32 · lg 40 px, including start and end adornments.',
    note: 'Native type passes through: text, email, password, number, date and the rest.'
  },
  {
    id: 'textarea',
    title: 'Textarea',
    group: 'Forms',
    states: ['default', 'filled', 'disabled', 'invalid', 'focus-visible'],
    statePreview: false,
    statePreviewNote: 'Use Tab on the live preview to inspect the keyboard focus-visible state.',
    note: 'Native textarea attributes pass through, including rows, maxLength, and resize behavior.'
  },
  {
    id: 'skeleton',
    title: 'Skeleton',
    group: 'Data Display',
    states: ['loading', 'reduced motion'],
    note: 'Decorative loading placeholder; place inside a busy region and provide that region with an accessible label.'
  },
  {
    id: 'spinner',
    title: 'Spinner',
    group: 'Data Display',
    states: ['loading', 'reduced motion'],
    note: 'Indeterminate status indicator; use only when measurable progress is unavailable.'
  },
  {
    id: 'inline-loading',
    title: 'Inline Loading',
    group: 'Data Display',
    states: ['active', 'finished', 'inactive', 'error'],
    note: 'Short local operations only. The error state uses a separate inline alert; put aria-busy on the affected region.'
  },
  {
    id: 'shiny-text',
    title: 'Shiny Text',
    group: 'Text Effects',
    states: ['loop', 'hover', 'in-view', 'disabled', 'reduced motion'],
    note: 'Decorative inline sheen; preserve readable contrast and use for short display copy.'
  },
  {
    id: 'scrambled-text',
    title: 'Scrambled Text',
    group: 'Text Effects',
    states: ['intro reveal', 'pointer proximity', 'reduced motion'],
    note: 'Short decorative text only; the original phrase remains available to assistive technology.'
  },
  {
    id: 'number-field',
    title: 'Number Field',
    group: 'Forms',
    axes: [
      { name: 'size', values: ['default', 'xs', 'sm', 'lg'], default: 'default' },
      { name: 'layout', values: ['horizontal', 'vertical'], default: 'horizontal' },
      { name: 'show steppers', values: ['shown', 'hidden'], default: 'shown' }
    ],
    states: ['disabled', 'readonly', 'invalid', 'scrubbing'],
    statePreview: false,
    statePreviewNote:
      'Readonly, invalid and scrubbing states are interactive; the configured preview shows the control.',
    sizes: 'Heights: default 36 · xs 24 · sm 32 · lg 40 px.',
    note: 'Increment and decrement buttons are optional and attach inside the border; scrubbing is built-in.'
  },
  {
    id: 'otp-field',
    title: 'OTP Field',
    group: 'Forms',
    axes: [{ name: 'separator orientation', values: ['horizontal', 'vertical'], default: 'horizontal' }],
    states: ['empty', 'filled', 'disabled', 'readonly'],
    statePreview: false,
    statePreviewNote: 'Filled and readonly states depend on typing; the configured preview shows the slots.',
    sizes: 'Each slot is 40 × 40 px.',
    note: 'Slot count comes from the OTPField root; the separator is optional.'
  },
  {
    id: 'radio',
    title: 'Radio Group',
    group: 'Forms',
    states: ['unchecked', 'checked', 'disabled', 'readonly', 'invalid'],
    sizes: 'Dot is 16 px (size-4).',
    note: 'RadioGroup controls layout; RadioRoot is the control. Both are required for a working group.'
  },
  {
    id: 'choice-button',
    title: 'Choice Button',
    group: 'Forms',
    axes: [
      { name: 'size', from: 'size' },
      {
        name: 'state',
        values: ['unchecked', 'checked'],
        default: 'unchecked',
        note: 'Radio interaction state owned by Base UI; checked is not a component prop.'
      },
      {
        name: 'selected appearance',
        from: 'selectedVariant',
        source: 'selectedVariant',
        note: 'Maps to ChoiceButton selectedVariant.'
      },
      { name: 'checkmark', values: ['shown', 'hidden'], default: 'shown' }
    ],
    code: (settings) =>
      `<ChoiceGroup aria-label='Mission priority' defaultValue='normal'>\n  <ChoiceButton\n    value='normal'\n    size='${settings.size ?? 'default'}'\n    selectedVariant='${settings['selected appearance'] ?? 'default'}'\n    showCheckmark={${settings.checkmark !== 'hidden'}}\n  >\n    Normal\n  </ChoiceButton>\n</ChoiceGroup>`,
    states: ['unchecked', 'checked', 'hover', 'focus-visible', 'disabled'],
    statePreview: false,
    statePreviewNote: 'Checked and focus states are interactive; the configured preview shows the choices.',
    sizes: 'Shared control heights: xs 24 · sm 32 · default 40 · lg 48 px.',
    note: 'Radio semantics through ChoiceGroup; checked style supports default or subtle appearance and optional checkmark.'
  },
  {
    id: 'search',
    title: 'Search',
    group: 'Forms',
    axes: [
      { name: 'appearance', from: 'appearance' },
      {
        name: 'size',
        values: CONTROL_SIZE_VALUES,
        default: 'default',
        source: 'size',
        note: 'Uses shared control size values.'
      }
    ],
    states: ['placeholder', 'filled with clear button', 'disabled'],
    sizes: 'Heights: default 36 · xs 24 · sm 32 · lg 40 px.',
    note: 'Input with search icon and optional clear button.'
  },
  {
    id: 'select',
    title: 'Select',
    group: 'Forms',
    axes: [{ name: 'size (trigger)', from: 'size', source: 'size', note: 'Uses shared control size values.' }],
    code: (settings) =>
      `<FieldRoot>\n  <FieldLabel>Flight status</FieldLabel>\n  <Select defaultValue='ready'>\n    <SelectTrigger size='${settings['size (trigger)'] ?? 'default'}'>\n      <SelectValue placeholder='Select status'>{(value) => value === 'ready' ? 'Ready' : value === 'review' ? 'Needs review' : 'Select status'}</SelectValue>\n    </SelectTrigger>\n    <SelectPortal>\n      <SelectPositioner side='bottom' align='start'>\n        <SelectPopup>\n          <SelectList>\n            <SelectItem value='ready'>Ready</SelectItem>\n            <SelectItem value='review'>Needs review</SelectItem>\n          </SelectList>\n        </SelectPopup>\n      </SelectPositioner>\n    </SelectPortal>\n  </Select>\n</FieldRoot>`,
    codeImports: [{ componentId: 'field', values: ['FieldRoot', 'FieldLabel'] }],
    states: ['placeholder', 'filled', 'empty options', 'disabled', 'invalid', 'pressed', 'highlighted'],
    statePreview: false,
    statePreviewNote: 'Pressed and highlighted states need an open list; the configured preview shows the trigger.',
    sizes: 'Trigger min-heights: default 36 · xs 24 · sm 32 · lg 40 px.',
    note: 'Trigger, value, list, item, item indicator, group label and separator parts ship together; SelectList shows Empty when it has no options.'
  },
  {
    id: 'slider',
    title: 'Slider',
    group: 'Forms',
    axes: [{ name: 'orientation', values: ['horizontal', 'vertical'], default: 'horizontal' }],
    states: ['idle', 'dragging', 'disabled'],
    sizes: 'Track is 6 px thick; thumb is 16 px.',
    note: 'One thumb by default. Pass an array value for a range.'
  },
  {
    id: 'switch',
    title: 'Switch',
    group: 'Forms',
    axes: [{ name: 'size', from: 'size' }],
    states: ['unchecked', 'checked', 'disabled', 'focus-visible'],
    sizes: 'default 36 × 20 px · sm 28 × 16 px.',
    note: 'The thumb inherits size from the root, so do not set it twice.'
  },
  {
    id: 'alert',
    title: 'Alert',
    group: 'Overlays',
    axes: [{ name: 'variant', from: 'variant' }],
    states: ['alert role', 'informative role'],
    note: 'Semantic variants use the matching info, success, warning, and destructive tokens.'
  },
  {
    id: 'alert-dialog',
    title: 'Alert Dialog',
    group: 'Overlays',
    axes: [
      {
        name: 'trigger/close variant',
        values: BUTTON_VARIANTS,
        default: 'outline',
        source: 'variant',
        note: 'Composed Button variant applied to the Alert Dialog trigger and close.'
      },
      {
        name: 'trigger/close size',
        from: 'size',
        source: 'size',
        note: 'Composed Button size applied to the Alert Dialog trigger and close.'
      }
    ],
    states: ['open', 'closing', 'destructive confirm (composed)'],
    note: 'Trigger and Close share the Button variant and size axes; the trigger opens the alert.'
  },
  {
    id: 'dialog',
    title: 'Dialog',
    group: 'Overlays',
    axes: [
      {
        name: 'trigger/close variant',
        values: BUTTON_VARIANTS,
        default: 'outline',
        source: 'variant',
        note: 'Composed Button variant applied to the Dialog trigger and close.'
      },
      {
        name: 'trigger/close size',
        from: 'size',
        source: 'size',
        note: 'Composed Button size applied to the Dialog trigger and close.'
      }
    ],
    states: ['open', 'closing', 'nested dialog open'],
    note: 'Trigger and Close share the Button variant and size axes. Composes Header, Title, Description, Footer, Backdrop and Portal.'
  },
  {
    id: 'drawer',
    title: 'Drawer',
    group: 'Overlays',
    axes: [
      { name: 'side', from: 'side' },
      {
        name: 'trigger/close variant',
        values: BUTTON_VARIANTS,
        default: 'outline',
        source: 'variant',
        note: 'Composed Button variant applied to the Drawer trigger and close.'
      },
      {
        name: 'trigger/close size',
        from: 'size',
        source: 'size',
        note: 'Composed Button size applied to the Drawer trigger and close.'
      }
    ],
    states: ['open', 'swiping', 'disabled trigger'],
    statePreview: false,
    statePreviewNote: 'Open and swiping states are interactive; the configured preview shows the trigger.',
    sizes: 'Left and right panels are 20rem (320 px) wide; top and bottom cap at 80vh.',
    note: 'Trigger and Close share the Button variant and size axes.'
  },
  {
    id: 'popover',
    title: 'Popover',
    group: 'Overlays',
    axes: [
      {
        name: 'trigger variant',
        values: BUTTON_VARIANTS,
        source: 'variant',
        note: 'Maps to the composed Button trigger variant.'
      },
      {
        name: 'trigger size',
        values: BUTTON_SIZES,
        source: 'size',
        note: 'Maps to the composed Button trigger size.'
      }
    ],
    states: ['open', 'instant', 'disabled trigger'],
    note: 'Trigger variant and size style the trigger when no custom render element is supplied.'
  },
  {
    id: 'preview-card',
    title: 'Preview Card',
    group: 'Overlays',
    axes: [
      {
        name: 'trigger variant',
        values: BUTTON_VARIANTS,
        default: 'link',
        source: 'variant',
        note: 'Maps to the composed Button trigger variant.'
      },
      {
        name: 'trigger size',
        values: BUTTON_SIZES,
        default: 'default',
        source: 'size',
        note: 'Maps to the composed Button trigger size.'
      }
    ],
    states: ['open (hover or focus)', 'instant', 'closing'],
    note: 'Hover preview with a delay. Trigger exposes Button variants and sizes.'
  },
  {
    id: 'toast',
    title: 'Toast',
    group: 'Overlays',
    axes: [
      { name: 'layout', from: 'layout' },
      {
        name: 'type',
        values: ['success', 'error', 'warning', 'loading'],
        note: 'Type is a field on the toast object passed to toastManager.add, not a ToastRoot prop.'
      },
      { name: 'close size', values: ['default', 'sm', 'icon'], default: 'default' },
      { name: 'close variant', values: ['outline', 'ghost'], default: 'outline' },
      { name: 'action size', values: ['default', 'sm', 'icon'], default: 'default' },
      { name: 'action variant', values: ['outline', 'ghost'], default: 'outline' }
    ],
    code: (settings) =>
      `const toastManager = createToastManager()\n\nfunction notify() {\n  toastManager.add({ title: 'Flight saved', type: '${settings.type ?? 'success'}' })\n}\n\nfunction ToastRegion() {\n  const { toasts } = useToastManager()\n\n  return (\n    <ToastProvider toastManager={toastManager}>\n      <ToastViewport>\n        {toasts.map((toast) => (\n          <ToastRoot key={toast.id} toast={toast} layout='${settings.layout ?? 'stacked'}'>\n            <ToastContent>\n              <div className='flex min-w-0 flex-1 flex-col gap-1'>\n                <ToastTitle />\n                <ToastDescription />\n              </div>\n              <ToastAction variant='${settings['action variant'] ?? 'outline'}' size='${settings['action size'] ?? 'default'}' />\n              <ToastClose variant='${settings['close variant'] ?? 'outline'}' size='${settings['close size'] ?? 'default'}' />\n            </ToastContent>\n          </ToastRoot>\n        ))}\n      </ToastViewport>\n    </ToastProvider>\n  )\n}`,
    states: ['stacked behind', 'expanded', 'limited', 'swiping', 'closing'],
    statePreview: false,
    statePreviewNote: 'Stacking and swipe states are interactive; the configured preview shows a single toast.',
    sizes: 'Close heights: default 36 · sm 32 · icon 32 px.',
    note: 'type changes the border colour only. Action and Close each expose size and outline/ghost variants.'
  },
  {
    id: 'tooltip',
    title: 'Tooltip',
    group: 'Overlays',
    axes: [
      {
        name: 'trigger variant',
        values: BUTTON_VARIANTS,
        source: 'variant',
        note: 'Maps to the composed Button trigger variant.'
      },
      {
        name: 'trigger size',
        values: BUTTON_SIZES,
        source: 'size',
        note: 'Maps to the composed Button trigger size.'
      }
    ],
    states: ['open', 'instant', 'popup-open trigger'],
    note: 'Trigger remains unstyled when these props are omitted; explicit variant and size props apply Button styling.'
  },
  {
    id: 'context-menu',
    title: 'Context Menu',
    group: 'Menus & Navigation',
    axes: [
      { name: 'item variant', values: ['default', 'destructive'], default: 'default' },
      { name: 'item inset', values: ['false', 'true'], default: 'false' }
    ],
    states: ['highlighted', 'disabled', 'popup-open', 'instant'],
    statePreview: false,
    statePreviewNote: 'Highlight and popup states need an open menu; the configured preview shows the items.',
    note: 'Item styling is shared with Menu. inset adds a 32 px left indent for icon alignment.'
  },
  {
    id: 'command',
    title: 'Command',
    group: 'Menus & Navigation',
    states: ['dialog', 'inline list', 'empty state', 'grouping'],
    note: 'Fast filterable command palette and menu with keyboard shortcuts.'
  },
  {
    id: 'menu',
    title: 'Menu',
    group: 'Menus & Navigation',
    axes: [
      { name: 'item variant', values: ['default', 'destructive'], default: 'default' },
      { name: 'item inset', values: ['false', 'true'], default: 'false' }
    ],
    states: ['highlighted', 'disabled', 'popup-open', 'instant'],
    statePreview: false,
    statePreviewNote: 'Highlight and popup states need an open menu; the configured preview shows the items.',
    note: 'Checkbox and radio items, submenus and separators reuse the same item padding.'
  },
  {
    id: 'menubar',
    title: 'Menubar',
    group: 'Menus & Navigation',
    states: ['enabled', 'disabled'],
    note: 'A bare bar only. Item variants live in Menu; Menubar itself declares no item axes.'
  },
  {
    id: 'navigation-menu',
    title: 'Navigation Menu',
    group: 'Menus & Navigation',
    states: ['active', 'disabled', 'popup-open', 'instant'],
    note: 'Trigger, icon, content, viewport, positioner and arrow parts are included. No visual variants.'
  },
  {
    id: 'pagination',
    title: 'Pagination',
    group: 'Menus & Navigation',
    axes: [
      { name: 'link size', from: 'size', source: 'size', note: 'Composed Button size accepted by PaginationLink.' },
      {
        name: 'link variant',
        values: ['ghost', 'outline'],
        default: 'ghost',
        note: 'PaginationLink picks Button variant from isActive (ghost inactive, outline active); it is not a prop.'
      }
    ],
    states: ['active page', 'disabled previous/next', 'ellipsis'],
    note: 'Accessible multi-page navigation links with previous and next buttons.'
  },
  {
    id: 'breadcrumb',
    title: 'Breadcrumb',
    group: 'Menus & Navigation',
    states: ['link', 'current page', 'separator', 'ellipsis'],
    note: 'Breadcrumb has no built-in style variants; compose the exported list, item, link, page, separator and ellipsis parts.'
  },
  {
    id: 'avatar',
    title: 'Avatar',
    group: 'Data Display',
    axes: [{ name: 'size', values: ['default', 'xs', 'sm', 'lg'], default: 'default' }],
    states: ['image', 'fallback'],
    sizes: 'Heights: default 36 · xs 24 · sm 32 · lg 40 px square.',
    note: 'Rounded-full mask. Fallback text adjusts with size.'
  },
  {
    id: 'attachment',
    title: 'Attachment',
    group: 'Data Display',
    axes: [
      { name: 'state', from: 'state' },
      { name: 'size', values: ['default', 'sm', 'xs'], default: 'default' },
      { name: 'orientation', from: 'orientation' },
      { name: 'media variant', values: ['icon', 'image'], default: 'icon' }
    ],
    states: ['idle', 'uploading', 'processing', 'error', 'done'],
    note: 'Root state, size and orientation configure the row; media variant selects the icon or image slot.'
  },
  {
    id: 'badge',
    title: 'Badge',
    group: 'Data Display',
    axes: [
      { name: 'status', from: 'status' },
      { name: 'variant', values: ['default', 'outline', 'subtle'], default: 'default' },
      { name: 'size', from: 'size' }
    ],
    states: ['count', 'dot', 'label pill', 'anchored to a child', 'standalone'],
    statePreview: false,
    statePreviewNote:
      'Count, dot and anchored states depend on composition; the configured preview covers status and size.',
    sizes: 'Heights: default 20 · sm 16 px.',
    note: 'maxCount is 99 by default; showZero is off. dot ignores count and size.'
  },
  {
    id: 'chart',
    title: 'Chart',
    group: 'Data Display',
    states: ['categorical series', 'custom tooltip', 'legend'],
    note: 'Composable recharts wrapper with design tokens, tooltip and legend styling.'
  },
  {
    id: 'code-block',
    title: 'Code Block',
    group: 'Data Display',
    axes: [
      { name: 'variant', values: ['default', 'destructive'], default: 'default' },
      { name: 'size', values: ['default', 'sm', 'xs'], default: 'default' },
      {
        name: 'line variant',
        values: ['default', 'added', 'removed', 'highlighted'],
        source: 'variant',
        note: 'Maps to CodeBlockLine variant. CodeBlock takes variant too, so the root snippet keeps the root variant and the preview shows the line styles.'
      }
    ],
    states: ['header', 'footer', 'copy action', 'line numbers'],
    note: 'Syntax-highlighted code container with header title, copy button and line numbers.'
  },
  {
    id: 'code-block-tree',
    title: 'Code Block Tree',
    group: 'Data Display',
    states: ['expanded', 'collapsed', 'line numbers', 'copy action', 'invalid JSON'],
    statePreview: false,
    statePreviewNote:
      'Expanded, collapsed and copy states are interactive; the tree is previewed in its guideline demo.',
    note: 'JSON tree with expandable nodes, line numbers and copy action.'
  },
  {
    id: 'statistic',
    title: 'Statistic',
    group: 'Data Display',
    axes: [
      { name: 'size', from: 'size' },
      { name: 'orientation', from: 'orientation' }
    ],
    states: ['value', 'loading', 'missing', 'zero'],
    code: (settings) =>
      `<Statistic size='${settings.size ?? 'default'}' orientation='${settings.orientation ?? 'vertical'}'><StatisticLabel>Active users</StatisticLabel><StatisticValue value={112893} /></Statistic>`,
    note: 'Label stays 14px. Value uses h5/h4/h3/h2 for sm/default/lg/xl; sm/default share the mobile text size. Countdown and number animation are separate demo variants.'
  },
  {
    id: 'data-list',
    title: 'Data List',
    group: 'Data Display',
    axes: [
      { name: 'size', from: 'size' },
      { name: 'orientation', from: 'orientation' },
      { name: 'align', from: 'align' },
      { name: 'label width', values: ['auto', 'fixed'], default: 'auto' }
    ],
    code: (settings) =>
      `<DataList size='${settings.size ?? 'default'}' orientation='${settings.orientation ?? 'horizontal'}' labelWidth={${settings['label width'] === 'fixed' ? "'8rem'" : 'undefined'}}><DataListItem align='${settings.align ?? 'start'}' trailing={<span>Row action</span>}><DataListLabel leading={<span aria-hidden='true'>↳</span>} trailing={<span>:</span>}>Name</DataListLabel><DataListValue leading={<span aria-hidden='true'>•</span>} trailing={<span>record</span>} description='Primary record name'>North Ridge</DataListValue></DataListItem></DataList>`,
    note: 'Semantic key/value metadata with slots, description, shared label sizing, two orientations, per-item alignment, and an item-level trailing slot.'
  },
  {
    id: 'data-table',
    title: 'Data Table',
    group: 'Data Display',
    axes: [
      { name: 'size', from: 'size' },
      { name: 'selection', values: ['none', 'single', 'multiple'], default: 'none' }
    ],
    code: (settings) =>
      `type Row = { id: string; status: string }\n\nconst columns: DataTableColumnDef<Row>[] = [{ accessorKey: 'status', header: 'Status' }]\nconst data: Row[] = [{ id: '1', status: 'Ready' }]\n\n<DataTable data={data} columns={columns} size='${settings.size ?? 'md'}' selectionMode='${settings.selection === 'none' ? 'multiple' : (settings.selection ?? 'none')}' enableRowSelection={${settings.selection !== 'none'}} />`,
    codeImports: [{ componentId: 'data-table', types: ['DataTableColumnDef'] }],
    states: ['sorting', 'filtering', 'column visibility', 'expanded row', 'pagination'],
    note: 'TanStack Table composition with built-in search, column toggles, row selection and pagination.'
  },
  {
    id: 'meter',
    title: 'Meter',
    group: 'Data Display',
    sizes: 'Track is 12 px high.',
    note: 'Composes Label, Value, Track and Indicator. Use Badge or text for thresholds, not colour alone.'
  },
  {
    id: 'empty',
    title: 'Empty',
    group: 'Data Display',
    axes: [
      { name: 'variant', from: 'variant' },
      { name: 'size', from: 'size' }
    ],
    states: ['with actions', 'custom media', 'inline in a panel'],
    note: 'Compound placeholder: media, title and description are optional, and actions compose from Button or links.'
  },
  {
    id: 'progress',
    title: 'Progress',
    group: 'Data Display',
    states: ['determinate', 'indeterminate'],
    sizes: 'Track is 4 px high.',
    note: 'Composes Label, Value, Track and Indicator; indeterminate fills the track.'
  },
  {
    id: 'progress-indicator',
    title: 'Progress Indicator',
    group: 'Data Display',
    axes: [
      { name: 'variant', values: ['default', 'inline'], default: 'default' },
      { name: 'orientation', from: 'orientation' },
      { name: 'alignment', values: ['start', 'center'], default: 'start' }
    ],
    code: (settings) =>
      `const steps = [\n  { label: 'Flight plan', description: 'Add route details.' },\n  { label: 'Review', description: 'Check the saved configuration.' },\n  { label: 'Finish', description: 'Complete setup.' }\n]\n\n<ProgressStepIndicator\n  steps={steps}\n  currentStep={1}\n  variant='${settings.variant ?? 'default'}'\n  orientation='${settings.orientation ?? 'horizontal'}'\n  alignment='${settings.alignment ?? 'start'}'\n  aria-label='Setup progress'\n/>`,
    states: ['complete', 'current', 'upcoming', 'error', 'disabled'],
    note: 'Step-by-step progress tracking with numbered or checked step badges and connector lines.'
  },
  {
    id: 'page-header',
    title: 'Page Header',
    group: 'Layout',
    states: ['with breadcrumbs', 'with toolbar', 'with tabs'],
    note: 'Page heading composition with breadcrumbs, title and toolbar action slots.'
  },
  {
    id: 'card',
    title: 'Card',
    group: 'Layout',
    axes: [
      { name: 'size', from: 'Card.size' },
      { name: 'title size', from: 'CardTitle.size', source: 'CardTitle.size' }
    ],
    states: [
      'standard',
      'without description',
      'without toolbar',
      'with footer',
      'two-row header with long text clamping'
    ],
    sizes:
      'Padding: sm 12 · md 16 · lg 24 px. Header title/toolbar row: 40 px. Description: sm/md text-sm, lg text-base. Toolbar buttons in lg: 40 px high.',
    note: 'Content surface with a fixed title/toolbar row, description below, and size-based padding and typography.'
  },
  {
    id: 'resizable',
    title: 'Resizable',
    group: 'Layout',
    axes: [
      { name: 'orientation', values: ['horizontal', 'vertical'], default: 'horizontal' },
      { name: 'withHandle', values: ['false', 'true'], default: 'false' }
    ],
    code: (settings) =>
      `<ResizablePanelGroup orientation='${settings.orientation ?? 'horizontal'}'>\n  <ResizablePanel defaultSize='35%' minSize='20%'>\n    Map\n  </ResizablePanel>\n  <ResizableHandle withHandle={${settings.withHandle === 'true'}} />\n  <ResizablePanel defaultSize='65%' minSize='30%'>\n    Mission details\n  </ResizablePanel>\n</ResizablePanelGroup>`,
    states: ['dragging', 'min size limit', 'max size limit'],
    note: 'Resizable panel group with drag handles and collapse bounds.'
  },
  {
    id: 'separator',
    title: 'Separator',
    group: 'Layout',
    axes: [
      { name: 'variant', values: ['default', 'section'], default: 'default' },
      { name: 'orientation', values: ['horizontal', 'vertical'], default: 'horizontal' }
    ],
    sizes: 'Rule is 1 px.',
    note: 'Horizontal fills the parent width; vertical fills the parent height.'
  },
  {
    id: 'accordion',
    title: 'Accordion',
    group: 'Layout',
    states: ['single expansion', 'multiple expansion', 'disabled'],
    note: 'Single vs multiple open items comes from the Base UI multiple prop. Header and Trigger are separate parts.'
  },
  {
    id: 'collapsible',
    title: 'Collapsible',
    group: 'Layout',
    states: ['closed', 'open', 'disabled'],
    note: 'One panel with a trigger; no built-in chrome. Use Accordion for a list of panels.'
  },
  {
    id: 'scroll-area',
    title: 'Scroll Area',
    group: 'Layout',
    axes: [{ name: 'orientation', values: ['vertical', 'horizontal'], default: 'vertical' }],
    states: ['hovering', 'scrolling'],
    statePreview: false,
    statePreviewNote: 'Hover and scrolling states are interactive; the configured preview shows both orientations.',
    sizes: 'Scrollbar is 8 px thick.',
    note: 'Thumb border matches the surrounding background, so place it on the same surface.'
  },
  {
    id: 'tabs',
    title: 'Tabs',
    group: 'Layout',
    axes: [
      { name: 'default value', values: ['one', 'two', 'three', 'none'], default: 'one' },
      { name: 'list variant', values: ['line', 'filled', 'pill'], default: 'line' },
      { name: 'list width', values: ['hug', 'full'], default: 'hug' },
      { name: 'tab size', values: ['default', 'xs', 'sm', 'lg'], default: 'default' },
      {
        name: 'indicator variant',
        values: ['line', 'pill'],
        source: 'variant',
        note: 'Maps to TabsIndicator variant.'
      },
      {
        name: 'indicator side',
        from: 'indicatorSide',
        source: 'indicatorSide',
        note: 'Maps to TabsList indicatorSide on vertical line tabs.'
      },
      { name: 'orientation', values: ['horizontal', 'vertical'], default: 'horizontal' },
      { name: 'disabled tab', values: ['none', 'one', 'two', 'three'], default: 'none' },
      {
        name: 'activation',
        values: ['manual', 'automatic'],
        default: 'manual',
        note: 'Maps to TabsList activateOnFocus, a part prop rather than a Tabs root axis.'
      },
      {
        name: 'focus loop',
        values: ['loop', 'stop'],
        default: 'loop',
        note: 'Maps to TabsList loopFocus, a part prop rather than a Tabs root axis.'
      }
    ],
    states: ['active', 'inactive', 'disabled', 'focus-visible'],
    statePreview: false,
    statePreviewNote: 'Active and focus states are browser-driven; the configured preview shows every list axis.',
    sizes: 'Tab size is padding-based: xs px-2 py-0.5 · sm px-2.5 py-1 · default px-3 py-1.5 · lg px-4 py-2.',
    note: 'Line is the default. Set list width to full or hug. Vertical line tabs use the left edge by default; set indicatorSide to right to move it. Activation and focus loop control keyboard behavior.'
  },
  {
    id: 'sidebar',
    title: 'Sidebar',
    group: 'Layout',
    axes: [
      { name: 'side', from: 'side' },
      { name: 'variant', values: ['sidebar', 'floating', 'inset'], default: 'sidebar' },
      { name: 'collapsible', values: ['offcanvas', 'icon', 'none'], default: 'offcanvas' },
      {
        name: 'menu button size',
        values: CONTROL_SIZE_VALUES,
        default: 'default',
        source: 'size',
        note: 'Maps to the shared control scale for row height, typography, horizontal padding, icon size and gap.'
      },
      {
        name: 'menu button variant',
        values: ['default', 'outline'],
        source: 'variant',
        note: 'Maps to SidebarMenuButton variant.'
      },
      {
        name: 'submenu button size',
        values: ['sm', 'md'],
        source: 'size',
        note: 'Maps to SidebarMenuSubButton size.'
      }
    ],
    states: ['expanded', 'collapsed', 'mobile drawer', 'active menu item', 'focus-visible'],
    sizes:
      'Menu items use the shared xs/sm/default/lg control scale. Widths: sidebar 16rem · mobile 18rem · icon rail 3rem.',
    note: 'SidebarProvider owns controlled/uncontrolled desktop state and mobile drawer state. ⌘/Ctrl+B toggles the sidebar.'
  }
]
