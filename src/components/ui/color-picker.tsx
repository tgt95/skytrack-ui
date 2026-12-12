import * as React from 'react'
import { CaretDownIcon, CheckIcon } from '@phosphor-icons/react'
import { Popover, PopoverPortal, PopoverPositioner, PopoverPopup, PopoverTrigger } from '@/components/ui/popover'
import { CONTROL_SIZE_CLASSES } from '@/lib/control-sizes'
import {
  COLOR_PRESETS,
  colorKey,
  normalizeHexColor,
  parseHexColor,
  readableTextColor,
  type ColorPreset
} from '@/lib/color/color'
import {
  ColorPickerContext,
  type ColorPickerPresentation,
  type ColorPickerSelection,
  type ColorPickerSize,
  useColorPicker
} from '@/lib/color/color-picker-context'
import {
  ColorPickerAlphaSlider,
  ColorPickerArea,
  ColorPickerHueSlider,
  ColorPickerInput,
  ColorSwatch
} from '@/lib/color/color-picker-controls'
import { focusRing } from '@/lib/focus-ring'
import { cn } from '@/lib/utils'

const DEFAULT_COLOR = '#7357FF'

export type ColorPickerProps = {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  presentation?: ColorPickerPresentation
  selection?: ColorPickerSelection
  size?: ColorPickerSize
  alpha?: boolean
  presets?: ColorPreset[]
  disabled?: boolean
  readOnly?: boolean
  invalid?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Adds a hidden input for form submission. */
  name?: string
  className?: string
  children?: React.ReactNode
}

/**
 * Root of the Color Picker family. It owns the value, editability and popup
 * state; the parts below compose the trigger, panel, presets and custom controls.
 */
function ColorPicker({
  value,
  defaultValue,
  onValueChange,
  presentation = 'popover',
  selection = 'both',
  size = 'default',
  alpha = false,
  presets = COLOR_PRESETS,
  disabled = false,
  readOnly = false,
  invalid = false,
  open,
  defaultOpen = false,
  onOpenChange,
  name,
  className,
  children
}: ColorPickerProps) {
  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = React.useState(
    () => normalizeHexColor(defaultValue ?? DEFAULT_COLOR, alpha) ?? DEFAULT_COLOR
  )
  const rawValue = isControlled ? value : internalValue
  const currentValue =
    normalizeHexColor(rawValue ?? '', alpha) ?? normalizeHexColor(DEFAULT_COLOR, alpha) ?? DEFAULT_COLOR

  const commit = React.useCallback(
    (next: string) => {
      const normalized = normalizeHexColor(next, alpha)
      if (!normalized) return
      if (!isControlled) setInternalValue(normalized)
      onValueChange?.(normalized)
    },
    [alpha, isControlled, onValueChange]
  )

  const isOpenControlled = open !== undefined
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const resolvedOpen = isOpenControlled ? open : internalOpen
  const handleOpenChange = (next: boolean) => {
    if (!isOpenControlled) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const context = React.useMemo(
    () => ({
      value: currentValue,
      setValue: commit,
      presentation,
      selection,
      size,
      alpha,
      disabled,
      readOnly,
      invalid,
      presets
    }),
    [currentValue, commit, presentation, selection, size, alpha, disabled, readOnly, invalid, presets]
  )

  const content = (
    <ColorPickerContext.Provider value={context}>
      <div
        data-slot='color-picker'
        data-presentation={presentation}
        data-selection={selection}
        data-size={size}
        className={cn(
          presentation === 'inline' ? 'flex w-fit flex-col gap-3' : 'inline-flex',
          size === 'sm' ? 'text-xs' : 'text-sm',
          className
        )}
      >
        {name ? <input type='hidden' name={name} value={currentValue} /> : null}
        {children}
      </div>
    </ColorPickerContext.Provider>
  )

  if (presentation === 'inline') return content

  return (
    <Popover open={resolvedOpen} onOpenChange={handleOpenChange}>
      {content}
    </Popover>
  )
}

export type ColorPickerTriggerProps = {
  className?: string
  children?: React.ReactNode
  /** Used with the current value when no `aria-label` or `aria-labelledby` is supplied. */
  label?: string
  disabled?: boolean
  id?: string
  'aria-label'?: string
  'aria-labelledby'?: string
}

function ColorPickerTrigger({
  className,
  children,
  label = 'Choose color',
  disabled = false,
  id,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby
}: ColorPickerTriggerProps) {
  const { value, size, presentation, disabled: rootDisabled, readOnly, invalid } = useColorPicker()
  const accessibleName = ariaLabel ?? (ariaLabelledby || id ? undefined : `${label}, ${value}`)

  if (presentation === 'inline') return null

  return (
    <PopoverTrigger
      disabled={disabled || rootDisabled}
      render={
        <button
          type='button'
          id={id}
          aria-label={accessibleName}
          aria-labelledby={ariaLabelledby}
          aria-invalid={invalid || undefined}
          data-slot='color-picker-trigger'
          data-size={size}
          data-invalid={invalid ? '' : undefined}
          data-readonly={readOnly ? '' : undefined}
          className={cn(
            'inline-flex w-full min-w-0 cursor-pointer items-center justify-start rounded-(--radius) border border-input bg-background text-left text-foreground shadow-xs transition-colors',
            CONTROL_SIZE_CLASSES[size],
            'hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50',
            'data-[invalid]:border-destructive data-[invalid]:ring-destructive/20',
            focusRing,
            className
          )}
        />
      }
    >
      {children ?? (
        <>
          <ColorSwatch color={value} swatchSize='sm' />
          <span className='min-w-0 flex-1 truncate font-mono'>{value}</span>
          <CaretDownIcon aria-hidden='true' className='size-4 shrink-0 text-muted-foreground' />
        </>
      )}
    </PopoverTrigger>
  )
}

export type ColorPickerPopupProps = {
  className?: string
  children?: React.ReactNode
  /** Positioning overrides such as side, align or offset. */
  positionerProps?: React.ComponentProps<typeof PopoverPositioner>
}

function ColorPickerPopup({ className, children, positionerProps }: ColorPickerPopupProps) {
  const { presentation, size } = useColorPicker()

  if (presentation === 'inline') return null

  return (
    <PopoverPortal>
      <PopoverPositioner side='bottom' align='start' sideOffset={4} {...positionerProps}>
        <PopoverPopup
          aria-label='Color picker'
          className={cn('w-72 max-w-none p-3', size === 'sm' && 'w-64 p-2', className)}
        >
          {children ?? (
            <div className='flex flex-col gap-3'>
              <ColorPickerArea />
              <div className='flex flex-col gap-2'>
                <ColorPickerHueSlider />
                <ColorPickerAlphaSlider />
              </div>
              <ColorPickerInput />
              <ColorPickerPresets />
            </div>
          )}
        </PopoverPopup>
      </PopoverPositioner>
    </PopoverPortal>
  )
}

export type ColorPickerPresetsProps = {
  presets?: ColorPreset[]
  /** Accessible name for the swatch group. */
  label?: string
  className?: string
}

function ColorPickerPresets({ presets, label = 'Color presets', className }: ColorPickerPresetsProps) {
  const { value, setValue, presets: rootPresets, selection, disabled, readOnly } = useColorPicker()

  if (selection === 'custom') return null

  const items = presets ?? rootPresets
  const currentKey = colorKey(value)

  return (
    <div
      role='group'
      aria-label={label}
      data-slot='color-picker-presets'
      className={cn('grid grid-cols-6 gap-1.5', className)}
    >
      {items.map((preset) => {
        const selected = colorKey(preset.value) === currentKey
        const textColor = readableTextColor(parseHexColor(preset.value) ?? { r: 0, g: 0, b: 0, a: 1 })

        return (
          <button
            key={`${preset.label}-${preset.value}`}
            type='button'
            title={preset.label}
            aria-label={preset.label}
            aria-pressed={selected}
            aria-disabled={readOnly || undefined}
            disabled={disabled}
            data-slot='color-picker-preset'
            className={cn(
              'relative flex size-7 cursor-pointer items-center justify-center rounded-(--radius) border border-border transition-shadow',
              selected && 'ring-2 ring-ring ring-offset-2 ring-offset-popover',
              (disabled || readOnly) && 'cursor-not-allowed opacity-50',
              focusRing
            )}
            onClick={() => {
              if (!disabled && !readOnly) setValue(preset.value)
            }}
          >
            <ColorSwatch color={preset.value} swatchSize='xs' className='size-full border-0' />
            {selected ? (
              <CheckIcon aria-hidden='true' className='absolute size-3.5' style={{ color: textColor }} />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}

export {
  ColorPicker,
  ColorPickerTrigger,
  ColorPickerPopup,
  ColorPickerPresets,
  ColorPickerArea,
  ColorPickerHueSlider,
  ColorPickerAlphaSlider,
  ColorPickerInput,
  ColorSwatch
}

export type {
  ColorSwatchProps,
  ColorPickerAreaProps,
  ColorPickerHueSliderProps,
  ColorPickerAlphaSliderProps,
  ColorPickerInputProps
} from '@/lib/color/color-picker-controls'
export type { ColorPickerPresentation, ColorPickerSelection, ColorPickerSize }
