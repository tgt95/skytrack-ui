import * as React from 'react'
import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { CONTROL_CHILD_SVG_CLASSES, CONTROL_FONT_SIZE_CLASSES } from '@/lib/control-sizes'
import { focusRing } from '@/lib/focus-ring'

type TabsRootProps = React.ComponentProps<typeof BaseTabs.Root>

const TabsOrientationContext = React.createContext<'horizontal' | 'vertical'>('horizontal')

function Tabs({ className, orientation = 'horizontal', ...props }: TabsRootProps) {
  return (
    <TabsOrientationContext.Provider value={orientation}>
      <BaseTabs.Root
        data-slot='tabs'
        orientation={orientation}
        className={cn('flex w-full flex-col gap-2', className)}
        {...props}
      />
    </TabsOrientationContext.Provider>
  )
}

/* ------------------------------------------------------------------ List */

const tabsListVariants = cva('group/tabs-list relative z-0 flex items-center text-muted-foreground', {
  variants: {
    variant: {
      line: 'gap-4 rounded-none border-b border-border bg-transparent p-0 data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-l data-[orientation=vertical]:border-border data-[orientation=vertical]:data-[indicator-side=right]:border-l-0 data-[orientation=vertical]:data-[indicator-side=right]:border-r data-[orientation=vertical]:data-[indicator-side=right]:border-border',
      filled: 'gap-1 rounded-(--radius) bg-card-nested p-0.5 dark:bg-background',
      pill: 'gap-1 rounded-none bg-transparent p-0'
    },
    width: {
      full: 'w-full',
      hug: 'w-fit'
    },
    size: {
      xs: 'h-6',
      sm: 'h-8',
      default: 'h-10',
      lg: 'h-12'
    }
  },
  compoundVariants: [{ variant: 'filled', size: 'xs', class: 'p-0' }],
  defaultVariants: { variant: 'line', width: 'hug' }
})

export type TabsListVariantProps = VariantProps<typeof tabsListVariants>
type TabsVariant = NonNullable<TabsListVariantProps['variant']>
const TabsVariantContext = React.createContext<TabsVariant>('line')
type TabsSize = 'xs' | 'sm' | 'default' | 'lg'
const TabsSizeContext = React.createContext<TabsSize>('default')
type TabsIndicatorSide = 'left' | 'right'
const TabsIndicatorSideContext = React.createContext<TabsIndicatorSide>('left')

type TabsListProps = React.ComponentProps<typeof BaseTabs.List> &
  TabsListVariantProps & {
    indicatorClassName?: string
    indicatorSide?: TabsIndicatorSide
    showIndicator?: boolean
    size?: TabsSize
  }

function TabsList({
  children,
  className,
  indicatorClassName,
  variant = 'line',
  indicatorSide = 'left',
  showIndicator = true,
  size = 'default',
  width = 'hug',
  ...props
}: TabsListProps) {
  const resolvedVariant = variant ?? 'line'
  const indicatorVariant = resolvedVariant === 'line' ? 'line' : 'pill'
  const orientation = React.useContext(TabsOrientationContext)
  const orientationClassName = orientation === 'vertical' ? 'h-auto self-start flex-col items-stretch' : undefined
  return (
    <TabsVariantContext.Provider value={resolvedVariant}>
      <TabsSizeContext.Provider value={size}>
        <TabsIndicatorSideContext.Provider value={indicatorSide}>
          <BaseTabs.List
            data-slot='tabs-list'
            data-variant={resolvedVariant}
            data-indicator={showIndicator ? 'true' : 'false'}
            data-indicator-side={indicatorSide}
            data-orientation={orientation}
            data-size={size}
            className={cn(tabsListVariants({ variant: resolvedVariant, width, size }), orientationClassName, className)}
            {...props}
          >
            {children}
            {showIndicator && (
              <TabsIndicator variant={indicatorVariant} data-side={indicatorSide} className={indicatorClassName} />
            )}
          </BaseTabs.List>
        </TabsIndicatorSideContext.Provider>
      </TabsSizeContext.Provider>
    </TabsVariantContext.Provider>
  )
}

/* ------------------------------------------------------------------- Tab */

const tabsTabVariants = cva(
  cn(
    'relative z-10 inline-flex h-full cursor-pointer flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-(--radius) font-medium transition-colors select-none',
    'hover:text-foreground',
    'disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50',
    focusRing
  ),
  {
    variants: {
      variant: {
        line: 'rounded-none data-active:text-primary',
        filled:
          'hover:not-data-active:bg-accent hover:not-data-active:text-accent-foreground data-active:text-foreground group-data-[indicator=false]/tabs-list:data-active:border group-data-[indicator=false]/tabs-list:data-active:border-border group-data-[indicator=false]/tabs-list:data-active:bg-background group-data-[indicator=false]/tabs-list:dark:data-active:bg-secondary group-data-[indicator=false]/tabs-list:data-active:shadow-xs',
        pill: 'hover:not-data-active:bg-accent hover:not-data-active:text-accent-foreground data-active:text-secondary-foreground group-data-[indicator=false]/tabs-list:data-active:bg-secondary'
      },
      size: {
        xs: cn('px-2 py-0.5', CONTROL_FONT_SIZE_CLASSES.xs, CONTROL_CHILD_SVG_CLASSES.xs),
        sm: cn('px-2.5 py-1', CONTROL_FONT_SIZE_CLASSES.sm, CONTROL_CHILD_SVG_CLASSES.sm),
        default: cn('px-3 py-1.5', CONTROL_FONT_SIZE_CLASSES.default, CONTROL_CHILD_SVG_CLASSES.default),
        lg: cn('px-4 py-2', CONTROL_FONT_SIZE_CLASSES.lg, CONTROL_CHILD_SVG_CLASSES.lg)
      }
    },
    compoundVariants: [{ variant: 'filled', size: 'xs', class: 'px-1.5 py-0' }],
    defaultVariants: { variant: 'line', size: 'default' }
  }
)

export type TabsTabVariantProps = VariantProps<typeof tabsTabVariants>

function TabsTab({
  className,
  style,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof BaseTabs.Tab> & TabsTabVariantProps) {
  const listVariant = React.useContext(TabsVariantContext)
  const listSize = React.useContext(TabsSizeContext)
  const indicatorSide = React.useContext(TabsIndicatorSideContext)
  const orientation = React.useContext(TabsOrientationContext)
  const resolvedVariant = variant ?? listVariant
  const resolvedSize = size ?? listSize
  const verticalLine = resolvedVariant === 'line' && orientation === 'vertical'
  const verticalFilled = resolvedVariant === 'filled' && orientation === 'vertical'
  const verticalStyle: React.CSSProperties | undefined = verticalLine
    ? {
        justifyContent: indicatorSide === 'right' ? 'flex-end' : 'flex-start',
        textAlign: indicatorSide === 'right' ? 'right' : 'left'
      }
    : undefined
  const mergedStyle =
    typeof style === 'function'
      ? (state: Parameters<typeof style>[0]) => ({ ...style(state), ...verticalStyle })
      : { ...style, ...verticalStyle }

  return (
    <BaseTabs.Tab
      data-slot='tabs-tab'
      data-variant={resolvedVariant}
      data-orientation={orientation}
      data-indicator-side={indicatorSide}
      className={cn(
        tabsTabVariants({ variant: resolvedVariant, size: resolvedSize }),
        verticalFilled && 'transition-[color,background-color,border-color]',
        className
      )}
      style={mergedStyle}
      {...props}
    />
  )
}

/* ------------------------------------------------------------- Indicator */

const tabsIndicatorVariants = cva(
  cn('absolute z-0', 'transition-[left,top,width,height] duration-200 ease-out motion-reduce:transition-none'),
  {
    variants: {
      variant: {
        pill: cn(
          'left-[var(--active-tab-left)] top-[var(--active-tab-top)] h-[var(--active-tab-height)] w-[var(--active-tab-width)] rounded-(--radius)',
          'group-data-[variant=filled]/tabs-list:border group-data-[variant=filled]/tabs-list:border-border group-data-[variant=filled]/tabs-list:bg-background group-data-[variant=filled]/tabs-list:dark:bg-secondary group-data-[variant=filled]/tabs-list:shadow-xs',
          'group-data-[variant=pill]/tabs-list:bg-secondary'
        ),
        /* Follow active tab edge: bottom for horizontal, left or right for vertical. */
        line: 'top-auto bottom-0 left-[var(--active-tab-left)] h-0.5 w-[var(--active-tab-width)] rounded-none bg-primary shadow-none data-[orientation=vertical]:left-0 data-[orientation=vertical]:top-[var(--active-tab-top)] data-[orientation=vertical]:bottom-auto data-[orientation=vertical]:h-[var(--active-tab-height)] data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:data-[side=right]:left-auto data-[orientation=vertical]:data-[side=right]:right-0'
      }
    },
    defaultVariants: { variant: 'line' }
  }
)

export type TabsIndicatorVariantProps = VariantProps<typeof tabsIndicatorVariants>

function TabsIndicator({
  className,
  variant,
  ...props
}: React.ComponentProps<typeof BaseTabs.Indicator> & TabsIndicatorVariantProps) {
  return (
    <BaseTabs.Indicator
      data-slot='tabs-indicator'
      data-variant={variant ?? 'line'}
      className={cn(tabsIndicatorVariants({ variant }), className)}
      {...props}
    />
  )
}

/* ----------------------------------------------------------------- Panel */

function TabsPanel({ className, ...props }: React.ComponentProps<typeof BaseTabs.Panel>) {
  return (
    <BaseTabs.Panel
      data-slot='tabs-panel'
      className={cn(
        'flex-1 outline-none',
        'transition-opacity duration-150 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none',
        focusRing,
        className
      )}
      {...props}
    />
  )
}

/** shadcn-style aliases. */
const TabsTrigger = TabsTab
const TabsContent = TabsPanel

export { Tabs, TabsList, TabsTab, TabsIndicator, TabsPanel, TabsTrigger, TabsContent }
