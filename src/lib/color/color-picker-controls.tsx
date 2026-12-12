import * as React from 'react'
import { Input, type InputProps } from '@/components/ui/input'
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from '@/components/ui/slider'
import {
  formatHexColor,
  hsvToRgba,
  normalizeHexColor,
  parseHexColor,
  rgbToHsv,
  type HsvColor,
  type RgbaColor
} from '@/lib/color/color'
import { useColorPicker } from '@/lib/color/color-picker-context'
import { cn } from '@/lib/utils'

const FALLBACK_COLOR: RgbaColor = { r: 115, g: 87, b: 255, a: 1 }

function currentColor(value: string): RgbaColor {
  return parseHexColor(value) ?? FALLBACK_COLOR
}

/** A color chip. Decorative by default; pass `aria-hidden={false}` or a label when it carries meaning. */
export type ColorSwatchProps = Omit<React.ComponentProps<'span'>, 'color'> & {
  color: string
  swatchSize?: 'xs' | 'sm' | 'default'
}

function ColorSwatch({ color, swatchSize = 'default', className, style, ...props }: ColorSwatchProps) {
  const sizeClass = swatchSize === 'xs' ? 'size-4' : swatchSize === 'sm' ? 'size-5' : 'size-6'
  const parsed = parseHexColor(color)
  const translucent = parsed ? parsed.a < 1 : false
  const checker = 'repeating-conic-gradient(var(--border) 0% 25%, transparent 0% 50%)'

  return (
    <span
      aria-hidden='true'
      data-slot='color-swatch'
      className={cn('inline-block shrink-0 rounded-(--radius) border border-border', sizeClass, className)}
      style={{
        backgroundColor: color,
        backgroundImage: translucent ? checker : undefined,
        backgroundSize: translucent ? '8px 8px' : undefined,
        ...style
      }}
      {...props}
    />
  )
}

export type ColorPickerAreaProps = {
  className?: string
  'aria-label'?: string
}

/**
 * Saturation/value area. Pointer dragging updates both axes; two visually hidden
 * range inputs keep the same values reachable from the keyboard.
 */
function ColorPickerArea({ className, 'aria-label': ariaLabel = 'Saturation and brightness' }: ColorPickerAreaProps) {
  const { value, setValue, alpha, selection, size, disabled, readOnly } = useColorPicker()
  const dragging = React.useRef(false)
  const rgba = currentColor(value)
  const hsv = rgbToHsv(rgba)
  const editable = !disabled && !readOnly

  if (selection === 'preset') return null

  const commit = (patch: Partial<HsvColor>) => {
    if (!editable) return
    setValue(formatHexColor(hsvToRgba({ ...hsv, ...patch }, rgba.a), { alpha }))
  }

  const updateFromPointer = (clientX: number, clientY: number, element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    const saturation = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100))
    const brightness = 100 - Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100))
    commit({ s: saturation, v: brightness })
  }

  return (
    <div
      role='group'
      aria-label={ariaLabel}
      data-slot='color-picker-area'
      data-size={size}
      data-disabled={disabled ? '' : undefined}
      data-readonly={readOnly ? '' : undefined}
      className={cn(
        'relative h-40 w-full touch-none select-none overflow-hidden rounded-(--radius) border border-border bg-clip-padding',
        'focus-within:ring-[3px] focus-within:ring-ring/50',
        size === 'sm' && 'h-32',
        disabled && 'cursor-not-allowed opacity-50',
        className
      )}
      style={{ backgroundColor: formatHexColor(hsvToRgba({ h: hsv.h, s: 100, v: 100 }), { alpha: false }) }}
      onPointerDown={(event) => {
        if (!editable) return
        event.preventDefault()
        event.currentTarget.setPointerCapture(event.pointerId)
        dragging.current = true
        updateFromPointer(event.clientX, event.clientY, event.currentTarget)
      }}
      onPointerMove={(event) => {
        if (!dragging.current) return
        updateFromPointer(event.clientX, event.clientY, event.currentTarget)
      }}
      onPointerUp={(event) => {
        dragging.current = false
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId)
        }
      }}
      onPointerCancel={() => {
        dragging.current = false
      }}
      onLostPointerCapture={() => {
        dragging.current = false
      }}
    >
      <div className='absolute inset-0 bg-gradient-to-r from-white to-transparent' />
      <div className='absolute inset-0 bg-gradient-to-t from-black to-transparent' />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.5)]'
        style={{
          left: `${hsv.s}%`,
          top: `${100 - hsv.v}%`,
          backgroundColor: formatHexColor(rgba, { alpha: true })
        }}
      />
      <input
        type='range'
        min={0}
        max={100}
        step={1}
        value={Math.round(hsv.s)}
        disabled={disabled}
        aria-label='Saturation'
        aria-valuetext={`${Math.round(hsv.s)}% saturation`}
        aria-readonly={readOnly || undefined}
        className='sr-only'
        onChange={(event) => commit({ s: Number(event.target.value) })}
      />
      <input
        type='range'
        min={0}
        max={100}
        step={1}
        value={Math.round(hsv.v)}
        disabled={disabled}
        aria-label='Brightness'
        aria-valuetext={`${Math.round(hsv.v)}% brightness`}
        aria-readonly={readOnly || undefined}
        className='sr-only'
        onChange={(event) => commit({ v: Number(event.target.value) })}
      />
    </div>
  )
}

export type ColorPickerHueSliderProps = {
  className?: string
}

function ColorPickerHueSlider({ className }: ColorPickerHueSliderProps) {
  const { value, setValue, alpha, selection, disabled, readOnly } = useColorPicker()
  const rgba = currentColor(value)
  const hsv = rgbToHsv(rgba)

  if (selection === 'preset') return null

  const commit = (next: number) => {
    if (disabled || readOnly) return
    setValue(formatHexColor(hsvToRgba({ ...hsv, h: next }, rgba.a), { alpha }))
  }

  return (
    <Slider
      value={hsv.h}
      onValueChange={(next) => commit(Array.isArray(next) ? (next[0] ?? 0) : next)}
      min={0}
      max={360}
      step={1}
      disabled={disabled}
      className={cn('gap-0', className)}
    >
      <SliderControl>
        <SliderTrack
          className='h-3'
          style={{
            backgroundImage: 'linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)'
          }}
        >
          <SliderIndicator className='bg-transparent' />
          <SliderThumb
            className='size-4 border-border'
            style={{ backgroundColor: formatHexColor(hsvToRgba({ h: hsv.h, s: 100, v: 100 }), { alpha: false }) }}
            getAriaLabel={() => 'Hue'}
            getAriaValueText={(_formatted, next) => `${Math.round(next)} degrees`}
            aria-readonly={readOnly || undefined}
          />
        </SliderTrack>
      </SliderControl>
    </Slider>
  )
}

export type ColorPickerAlphaSliderProps = {
  className?: string
}

function ColorPickerAlphaSlider({ className }: ColorPickerAlphaSliderProps) {
  const { value, setValue, alpha, selection, disabled, readOnly } = useColorPicker()
  const rgba = currentColor(value)

  if (!alpha || selection === 'preset') return null

  const commit = (next: number) => {
    if (disabled || readOnly) return
    setValue(formatHexColor({ ...rgba, a: Math.min(100, Math.max(0, next)) / 100 }, { alpha: true }))
  }

  const rgb = `${Math.round(rgba.r)} ${Math.round(rgba.g)} ${Math.round(rgba.b)}`

  return (
    <Slider
      value={rgba.a * 100}
      onValueChange={(next) => commit(Array.isArray(next) ? (next[0] ?? 0) : next)}
      min={0}
      max={100}
      step={1}
      disabled={disabled}
      className={cn('gap-0', className)}
    >
      <SliderControl>
        <SliderTrack
          className='h-3'
          style={{
            backgroundImage: `linear-gradient(to right, transparent, rgb(${rgb})), repeating-conic-gradient(var(--border) 0% 25%, transparent 0% 50%)`,
            backgroundSize: 'auto, 8px 8px'
          }}
        >
          <SliderIndicator className='bg-transparent' />
          <SliderThumb
            className='size-4 border-border'
            style={{
              backgroundImage: `linear-gradient(rgb(${rgb} / ${rgba.a}), rgb(${rgb} / ${rgba.a})), repeating-conic-gradient(var(--border) 0% 25%, transparent 0% 50%)`,
              backgroundSize: 'auto, 6px 6px'
            }}
            getAriaLabel={() => 'Opacity'}
            getAriaValueText={(_formatted, next) => `${Math.round(next)}% opacity`}
            aria-readonly={readOnly || undefined}
          />
        </SliderTrack>
      </SliderControl>
    </Slider>
  )
}

export type ColorPickerInputProps = Omit<InputProps, 'value' | 'onChange' | 'size'> & {
  /** Accessible name used when the caller supplies no id or label. */
  label?: string
}

function ColorPickerInput({ className, label = 'Hex color', ...props }: ColorPickerInputProps) {
  const { value, setValue, alpha, selection, size, disabled, readOnly, invalid } = useColorPicker()
  const [draft, setDraft] = React.useState(value)
  const [focused, setFocused] = React.useState(false)

  React.useEffect(() => {
    if (!focused) setDraft(value)
  }, [value, focused])

  if (selection === 'preset') return null

  const commit = (text: string) => {
    const normalized = normalizeHexColor(text, alpha)
    if (normalized) setValue(normalized)
    else setDraft(value)
  }

  const ariaLabel = props['aria-label'] ?? (props.id || props['aria-labelledby'] ? undefined : label)

  return (
    <Input
      {...props}
      value={draft}
      size={size}
      disabled={disabled || props.disabled}
      readOnly={readOnly || props.readOnly}
      placeholder={props.placeholder ?? (alpha ? '#RRGGBBAA' : '#RRGGBB')}
      autoComplete='off'
      spellCheck={false}
      aria-label={ariaLabel}
      aria-invalid={invalid || undefined}
      data-invalid={invalid ? '' : undefined}
      startAdornment={<ColorSwatch color={value} swatchSize='xs' />}
      className={cn('font-mono uppercase', className)}
      onFocus={(event) => {
        setFocused(true)
        props.onFocus?.(event)
      }}
      onBlur={(event) => {
        setFocused(false)
        commit(draft)
        props.onBlur?.(event)
      }}
      onChange={(event) => {
        const next = event.target.value
        setDraft(next)
        const normalized = normalizeHexColor(next, alpha)
        if (normalized) setValue(normalized)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          commit(draft)
          event.currentTarget.blur()
        } else if (event.key === 'Escape') {
          setDraft(value)
        }
        props.onKeyDown?.(event)
      }}
    />
  )
}

export { ColorSwatch, ColorPickerArea, ColorPickerHueSlider, ColorPickerAlphaSlider, ColorPickerInput }
