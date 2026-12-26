import * as React from 'react'
import { cn } from '@/lib/utils'

export type DataListSize = 'sm' | 'default' | 'lg'
export type DataListOrientation = 'horizontal' | 'vertical'
export type DataListAlign = 'start' | 'center' | 'baseline' | 'end'

export type DataListProps = React.ComponentProps<'dl'> & {
  /** Label and value text sizes; values depend on orientation. */
  size?: DataListSize
  /** Place each label beside its value or above it. */
  orientation?: DataListOrientation
  /** Shared horizontal label track width. Ignored in vertical orientation. */
  labelWidth?: React.CSSProperties['width']
}

export type DataListItemProps = React.ComponentProps<'div'> & {
  /** Cross-axis alignment for horizontal label/value pairs. */
  align?: DataListAlign
  /** Content aligned to the right of the complete label/value group. */
  trailing?: React.ReactNode
}

export type DataListLabelProps = React.ComponentProps<'dt'> & {
  leading?: React.ReactNode
  trailing?: React.ReactNode
}
export type DataListValueProps = React.ComponentProps<'dd'> & {
  leading?: React.ReactNode
  trailing?: React.ReactNode
  description?: React.ReactNode
}

const ROOT_LAYOUT: Record<DataListOrientation, string> = {
  horizontal:
    'grid grid-cols-[minmax(0,var(--data-list-label-width,max-content))_minmax(0,1fr)] has-[[data-slot=data-list-item-trailing]]:grid-cols-[minmax(0,var(--data-list-label-width,max-content))_minmax(0,1fr)_auto]',
  vertical: 'flex flex-col'
}

const ROW_GAP: Record<DataListSize, string> = {
  sm: 'gap-y-2',
  default: 'gap-y-3',
  lg: 'gap-y-4'
}

const COLUMN_GAP: Record<DataListSize, string> = {
  sm: '12px',
  default: '16px',
  lg: '20px'
}

const TYPE_SCALE: Record<DataListSize, Record<DataListOrientation, [string, string]>> = {
  sm: { vertical: ['12px', '14px'], horizontal: ['14px', '14px'] },
  default: { vertical: ['14px', '16px'], horizontal: ['16px', '16px'] },
  lg: { vertical: ['16px', '18px'], horizontal: ['18px', '18px'] }
}

function cssWidthValue(width: React.CSSProperties['width']): string | undefined {
  if (width == null) return undefined
  return typeof width === 'number' ? `${width}px` : width
}

export function DataList({
  className,
  style,
  size = 'default',
  orientation = 'horizontal',
  labelWidth,
  ref,
  ...props
}: DataListProps) {
  const widthValue = orientation === 'horizontal' ? cssWidthValue(labelWidth) : undefined
  const [labelFontSize, valueFontSize] = TYPE_SCALE[size][orientation]
  const rootStyle = {
    ...style,
    '--data-list-label-width': widthValue,
    '--data-list-column-gap': COLUMN_GAP[size],
    '--data-list-label-font-size': labelFontSize,
    '--data-list-value-font-size': valueFontSize
  } as React.CSSProperties

  return (
    <dl
      ref={ref}
      data-slot='data-list'
      data-size={size}
      data-orientation={orientation}
      className={cn(
        'group/data-list w-full gap-x-[var(--data-list-column-gap)]',
        ROOT_LAYOUT[orientation],
        ROW_GAP[size],
        className
      )}
      style={rootStyle}
      {...props}
    />
  )
}

export function DataListItem({ align = 'start', className, ref, trailing, children, ...props }: DataListItemProps) {
  return (
    <div
      ref={ref}
      data-slot='data-list-item'
      data-align={align}
      data-has-trailing={trailing == null ? 'false' : 'true'}
      className={cn(
        'min-w-0',
        'group-data-[orientation=horizontal]/data-list:col-span-full group-data-[orientation=horizontal]/data-list:grid group-data-[orientation=horizontal]/data-list:grid-cols-subgrid',
        'group-data-[orientation=vertical]/data-list:gap-x-[var(--data-list-column-gap)]',
        'group-data-[orientation=horizontal]/data-list:items-start group-data-[orientation=horizontal]/data-list:data-[align=center]:items-center group-data-[orientation=horizontal]/data-list:data-[align=baseline]:items-baseline group-data-[orientation=horizontal]/data-list:data-[align=end]:items-end',
        'group-data-[orientation=vertical]/data-list:grid group-data-[orientation=vertical]/data-list:grid-cols-1',
        'group-data-[orientation=vertical]/data-list:data-[has-trailing=true]:grid-cols-[minmax(0,1fr)_auto]',
        'group-data-[size=sm]/data-list:gap-y-1 group-data-[size=default]/data-list:gap-y-1 group-data-[size=lg]/data-list:gap-y-2',
        className
      )}
      {...props}
    >
      {children}
      {trailing != null ? (
        <div
          className='shrink-0 self-center group-data-[orientation=vertical]/data-list:col-start-2 group-data-[orientation=vertical]/data-list:row-span-2'
          data-slot='data-list-item-trailing'
        >
          {trailing}
        </div>
      ) : null}
    </div>
  )
}

function DataListSlots({
  leading,
  children,
  trailing
}: {
  leading?: React.ReactNode
  children: React.ReactNode
  trailing?: React.ReactNode
}) {
  if (leading == null && trailing == null) return children

  return (
    <div className='flex min-w-0 items-center gap-2' data-slot='data-list-slots'>
      {leading != null ? (
        <div className='shrink-0' data-slot='data-list-leading'>
          {leading}
        </div>
      ) : null}
      {children != null ? (
        <div className='min-w-0 flex-1' data-slot='data-list-main'>
          {children}
        </div>
      ) : null}
      {trailing != null ? (
        <div className='shrink-0' data-slot='data-list-trailing'>
          {trailing}
        </div>
      ) : null}
    </div>
  )
}

export function DataListLabel({ className, ref, leading, trailing, children, ...props }: DataListLabelProps) {
  return (
    <dt
      ref={ref}
      data-slot='data-list-label'
      className={cn(
        'm-0 min-w-0 text-[length:var(--data-list-label-font-size)] text-muted-foreground [overflow-wrap:anywhere]',
        'group-data-[orientation=vertical]/data-list:col-start-1',
        className
      )}
      {...props}
    >
      <DataListSlots leading={leading} trailing={trailing}>
        {children}
      </DataListSlots>
    </dt>
  )
}

export function DataListValue({
  className,
  ref,
  leading,
  trailing,
  description,
  children,
  ...props
}: DataListValueProps) {
  return (
    <dd
      ref={ref}
      data-slot='data-list-value'
      className={cn(
        'm-0 min-w-0 text-[length:var(--data-list-value-font-size)] text-foreground [overflow-wrap:anywhere]',
        'group-data-[orientation=vertical]/data-list:col-start-1',
        className
      )}
      {...props}
    >
      <DataListSlots leading={leading} trailing={trailing}>
        {children}
      </DataListSlots>
      {description != null ? (
        <div className='mt-1 text-muted-foreground' data-slot='data-list-description'>
          {description}
        </div>
      ) : null}
    </dd>
  )
}
