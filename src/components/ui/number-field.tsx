import * as React from 'react'
import { NumberField as BaseNumberField } from '@base-ui/react/number-field'
import { CaretDownIcon, CaretLeftIcon, CaretRightIcon, CaretUpIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { focusRing } from '@/lib/focus-ring'
import { Button } from '@/components/ui/button'
import {
  CONTROL_HEIGHT_CLASSES,
  CONTROL_FONT_SIZE_CLASSES,
  CONTROL_PADDING_X_CLASSES,
  CONTROL_CHILD_SVG_CLASSES,
  type ControlSize
} from '@/lib/control-sizes'

type NumberFieldContextValue = {
  size: ControlSize
  grouped?: boolean
  layout?: NumberFieldGroupLayout
  showSteppers?: boolean
}

type NumberFieldGroupLayout = 'horizontal' | 'vertical'
type NumberFieldStepperDirection = 'decrement' | 'increment'

const NUMBER_FIELD_GROUP_LAYOUT_CLASSES = {
  horizontal: 'inline-flex items-stretch',
  vertical: 'inline-grid grid-cols-[minmax(0,1fr)_auto] grid-rows-[minmax(0,1fr)_minmax(0,1fr)] overflow-hidden',
  withoutSteppers: 'flex w-full'
} as const

const VERTICAL_NUMBER_FIELD_FOCUS_CLASSES = 'focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50'

const NUMBER_FIELD_INPUT_GROUP_CLASSES = {
  standard: 'bg-transparent shadow-none rounded-none focus-visible:ring-0',
  vertical:
    'col-start-1 row-span-2 h-full w-full min-w-0 border-e border-input bg-transparent shadow-none rounded-none focus-visible:ring-0',
  withoutSteppers: 'w-full min-w-0 bg-transparent shadow-none rounded-none focus-visible:ring-0',
  standalone: 'border border-input bg-background rounded-(--radius)'
} as const

const NUMBER_FIELD_STEPPER_LAYOUT_CLASSES = {
  horizontal: {
    decrement:
      'aspect-square border-0 border-e border-input bg-transparent focus-visible:ring-0 first:rounded-s-(--radius) focus-visible:z-10 focus-visible:border-e',
    increment:
      'aspect-square border-0 border-s border-input bg-transparent focus-visible:ring-0 last:rounded-e-(--radius) focus-visible:z-10 focus-visible:border-s'
  },
  vertical: {
    decrement:
      'col-start-2 row-start-2 aspect-auto rounded-none border-s border-l-0 border-t border-input bg-transparent focus-visible:ring-0 focus-visible:z-10 focus-visible:border-s',
    increment:
      'col-start-2 row-start-1 aspect-auto rounded-none border-s border-l-0 border-input bg-transparent focus-visible:ring-0 focus-visible:z-10 focus-visible:border-s'
  }
} as const

// Tune these classes per wrapper size; both vertical steppers share the same size map.
const VERTICAL_STEPPER_BUTTON_CLASSES: Record<ControlSize, string> = {
  xs: 'h-full min-h-0 w-5 px-0',
  sm: 'h-full min-h-0 w-5 px-0',
  default: 'h-full min-h-0 w-6 px-0',
  lg: 'h-full min-h-0 w-6 px-0'
}

const VERTICAL_STEPPER_ICON_CLASSES: Record<ControlSize, string> = {
  xs: 'size-3',
  sm: 'size-4',
  default: 'size-4',
  lg: 'size-4'
}

function getGroupLayoutClassName(layout: NumberFieldGroupLayout, showSteppers: boolean) {
  if (!showSteppers) return NUMBER_FIELD_GROUP_LAYOUT_CLASSES.withoutSteppers
  return NUMBER_FIELD_GROUP_LAYOUT_CLASSES[layout]
}

function getInputGroupClassName(context: NumberFieldContextValue) {
  if (!context.grouped) return NUMBER_FIELD_INPUT_GROUP_CLASSES.standalone
  if (context.showSteppers === false) return NUMBER_FIELD_INPUT_GROUP_CLASSES.withoutSteppers
  if (context.layout === 'vertical') return NUMBER_FIELD_INPUT_GROUP_CLASSES.vertical
  return NUMBER_FIELD_INPUT_GROUP_CLASSES.standard
}

function getInputFocusClassName(context: NumberFieldContextValue) {
  if (context.grouped && context.showSteppers !== false && context.layout === 'vertical') {
    return 'focus-visible:ring-0 focus-visible:border-e-input'
  }
  return undefined
}

function getStepperLayoutClassName(layout: NumberFieldGroupLayout, direction: NumberFieldStepperDirection) {
  return NUMBER_FIELD_STEPPER_LAYOUT_CLASSES[layout][direction]
}

function renderVerticalStepperButton(layout: NumberFieldGroupLayout | undefined, size: ControlSize) {
  if (layout !== 'vertical') return undefined
  return <Button variant='ghost' size={size} className={VERTICAL_STEPPER_BUTTON_CLASSES[size]} />
}

const NumberFieldContext = React.createContext<NumberFieldContextValue>({ size: 'default' })

type NumberFieldProps = Omit<React.ComponentProps<typeof BaseNumberField.Root>, 'size'> & {
  size?: ControlSize
}

function NumberField({ className, size, ...props }: NumberFieldProps) {
  const contextValue = React.useMemo(() => (size ? { size } : undefined), [size])
  const root = (
    <BaseNumberField.Root
      data-slot='number-field'
      className={cn('flex flex-col items-start gap-1', className)}
      {...props}
    />
  )

  if (contextValue) {
    return <NumberFieldContext.Provider value={contextValue}>{root}</NumberFieldContext.Provider>
  }
  return root
}

type NumberFieldGroupProps = Omit<React.ComponentProps<typeof BaseNumberField.Group>, 'size'> & {
  size?: ControlSize
  layout?: NumberFieldGroupLayout
  showSteppers?: boolean
}

function NumberFieldGroup({
  className,
  size,
  layout = 'horizontal',
  showSteppers = true,
  ...props
}: NumberFieldGroupProps) {
  const rootContext = React.useContext(NumberFieldContext)
  const resolvedSize = size ?? rootContext.size ?? 'default'
  const groupContextValue = React.useMemo(
    () => ({
      size: resolvedSize,
      grouped: true,
      layout,
      showSteppers
    }),
    [layout, resolvedSize, showSteppers]
  )

  return (
    <NumberFieldContext.Provider value={groupContextValue}>
      <BaseNumberField.Group
        data-slot='number-field-group'
        data-size={resolvedSize}
        data-layout={layout}
        className={cn(
          'rounded-(--radius) border border-input bg-background shadow-xs transition-colors',
          getGroupLayoutClassName(layout, showSteppers),
          layout === 'vertical' && showSteppers ? VERTICAL_NUMBER_FIELD_FOCUS_CLASSES : undefined,
          'has-[[data-invalid]]:border-destructive has-[[data-invalid]]:ring-destructive/20',
          'has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:ring-destructive/20',
          'has-[[data-disabled]]:cursor-not-allowed has-[[data-disabled]]:opacity-50',
          CONTROL_HEIGHT_CLASSES[resolvedSize],
          CONTROL_CHILD_SVG_CLASSES[resolvedSize],
          className
        )}
        {...props}
      />
    </NumberFieldContext.Provider>
  )
}

type NumberFieldInputProps = Omit<React.ComponentProps<typeof BaseNumberField.Input>, 'size'> & {
  size?: ControlSize
}

function NumberFieldInput({ className, size, ...props }: NumberFieldInputProps) {
  const context = React.useContext(NumberFieldContext)
  const resolvedSize = size ?? context.size ?? 'default'

  return (
    <BaseNumberField.Input
      data-slot='number-field-input'
      data-size={resolvedSize}
      className={cn(
        'tabular-nums transition-colors',
        getInputGroupClassName(context),
        CONTROL_HEIGHT_CLASSES[resolvedSize],
        CONTROL_FONT_SIZE_CLASSES[resolvedSize],
        CONTROL_PADDING_X_CLASSES[resolvedSize],
        'focus-visible:z-10',
        'placeholder:text-muted-foreground',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:bg-muted',
        'data-invalid:border-destructive',
        focusRing,
        getInputFocusClassName(context),
        className
      )}
      {...props}
    />
  )
}

const stepperClasses = cn(
  'flex h-full cursor-pointer shrink-0 items-center justify-center text-foreground transition-colors select-none',
  'hover:bg-accent hover:text-accent-foreground',
  'active:bg-secondary',
  'data-disabled:pointer-events-none data-disabled:opacity-50 data-readonly:bg-muted',
  focusRing
)

type NumberFieldStepperProps = Omit<React.ComponentProps<typeof BaseNumberField.Decrement>, 'size'> & {
  size?: ControlSize
}

function NumberFieldDecrement({ className, children, size, ...props }: NumberFieldStepperProps) {
  const context = React.useContext(NumberFieldContext)
  const resolvedSize = size ?? context.size ?? 'default'

  if (context.showSteppers === false) return null

  return (
    <BaseNumberField.Decrement
      render={renderVerticalStepperButton(context.layout, resolvedSize)}
      data-slot='number-field-decrement'
      data-size={resolvedSize}
      className={cn(
        stepperClasses,
        context.grouped
          ? getStepperLayoutClassName(context.layout ?? 'horizontal', 'decrement')
          : 'border border-input bg-background',
        CONTROL_CHILD_SVG_CLASSES[resolvedSize],
        className
      )}
      {...props}
    >
      {children ??
        (context.layout === 'vertical' ? (
          <CaretDownIcon className={VERTICAL_STEPPER_ICON_CLASSES[resolvedSize]} />
        ) : (
          <CaretLeftIcon />
        ))}
    </BaseNumberField.Decrement>
  )
}

type NumberFieldIncrementProps = Omit<React.ComponentProps<typeof BaseNumberField.Increment>, 'size'> & {
  size?: ControlSize
}

function NumberFieldIncrement({ className, children, size, ...props }: NumberFieldIncrementProps) {
  const context = React.useContext(NumberFieldContext)
  const resolvedSize = size ?? context.size ?? 'default'

  if (context.showSteppers === false) return null

  return (
    <BaseNumberField.Increment
      render={renderVerticalStepperButton(context.layout, resolvedSize)}
      data-slot='number-field-increment'
      data-size={resolvedSize}
      className={cn(
        stepperClasses,
        context.grouped
          ? getStepperLayoutClassName(context.layout ?? 'horizontal', 'increment')
          : 'border border-input bg-background',
        CONTROL_CHILD_SVG_CLASSES[resolvedSize],
        className
      )}
      {...props}
    >
      {children ??
        (context.layout === 'vertical' ? (
          <CaretUpIcon className={VERTICAL_STEPPER_ICON_CLASSES[resolvedSize]} />
        ) : (
          <CaretRightIcon />
        ))}
    </BaseNumberField.Increment>
  )
}

function NumberFieldScrubArea({ className, ...props }: React.ComponentProps<typeof BaseNumberField.ScrubArea>) {
  return (
    <BaseNumberField.ScrubArea
      data-slot='number-field-scrub-area'
      className={cn(
        'group cursor-ew-resize select-none',
        'data-disabled:pointer-events-none data-disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
}

function NumberFieldScrubAreaCursor({
  className,
  ...props
}: React.ComponentProps<typeof BaseNumberField.ScrubAreaCursor>) {
  return (
    <BaseNumberField.ScrubAreaCursor
      data-slot='number-field-scrub-area-cursor'
      // Base UI portals this span to document.body (see NumberFieldScrubAreaCursor.js:61),
      // so it sits outside the scrub area's `group` scope. Gate visibility on its own
      // `data-scrubbing` attribute instead of a group selector.
      className={cn(
        'pointer-events-none flex items-center opacity-0 transition-opacity data-scrubbing:opacity-100',
        className
      )}
      {...props}
    />
  )
}

export {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor
}
export type { NumberFieldGroupLayout }
