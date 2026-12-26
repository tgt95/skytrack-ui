import type { ControlSize } from '@/lib/control-sizes'
import {
  Statistic,
  StatisticLabel,
  StatisticValue,
  type StatisticSize,
  type StatisticOrientation
} from '@/components/ui/statistic'
import type { DataTableSize } from '@/components/ui/data-table'
import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
  type DataListAlign,
  type DataListOrientation,
  type DataListSize
} from '@/components/ui/data-list'
import { DatePicker } from '@/components/ui/date-picker'
import type { ProgressStepStatus } from '@/components/ui/progress-indicator'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import { Spinner } from '@/components/ui/spinner'
import { InlineLoading } from '@/components/ui/inline-loading'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  AttachmentSpecimen,
  AvatarSpecimen,
  CalendarSpecimen,
  ChartSpecimen,
  CodeBlockSpecimen,
  DataTableSpecimen,
  DatePickerSpecimen,
  EmptySpecimen,
  ResizableSpecimen,
  ScrollAreaSpecimen,
  SeparatorSpecimen
} from '@/workbench/pages/sheet/specimens/display'
import { MeterSpecimen, ProgressIndicatorSpecimen, ProgressSpecimen } from '@/workbench/pages/sheet/specimens/feedback'
import { AccordionSpecimen, CollapsibleSpecimen } from '@/workbench/pages/sheet/specimens/navigation'
import {
  type ComponentSpecimens,
  setting,
  type SpecimenSettings
} from '@/workbench/pages/sheet/specimens/registry/types'
import * as React from 'react'

export const displaySpecimens: Record<string, ComponentSpecimens> = {
  statistic: {
    size: (value) => <StatisticSpecimen size={value as StatisticSize} />,
    orientation: (value) => <StatisticSpecimen orientation={value as StatisticOrientation} />,
    states: (state) => <StatisticSpecimen state={state} />
  },
  'data-list': {
    size: (value) => <DataListSpecimen size={value as DataListSize} />,
    orientation: (value) => <DataListSpecimen orientation={value as DataListOrientation} />,
    align: (value) => <DataListSpecimen align={value as DataListAlign} />,
    'label width': (value) => <DataListSpecimen labelWidth={value === 'fixed'} />,
    states: () => <DataListSpecimen />
  },
  skeleton: {
    states: (state) => (
      <div className='flex w-56 flex-col gap-2'>
        <Skeleton className='h-4 w-3/4' />
        <Skeleton className='h-3 w-full' />
        <Skeleton className='h-3 w-2/3' />
        <Skeleton className={`mt-1 h-16 w-full ${state === 'reduced motion' ? 'animate-none' : ''}`} />
      </div>
    )
  },
  spinner: {
    states: (state) => (
      <div className='flex items-center gap-2'>
        <Spinner
          aria-label={state === 'reduced motion' ? 'Static loading indicator' : 'Loading mission data'}
          className={state === 'reduced motion' ? 'animate-none' : undefined}
        />
        <span className='text-sm'>Updating mission data</span>
      </div>
    )
  },
  'inline-loading': {
    states: (state) => {
      if (state === 'error') {
        return (
          <Alert variant='destructive' role='alert' className='w-full max-w-sm'>
            <AlertDescription>Mission save failed.</AlertDescription>
          </Alert>
        )
      }

      return (
        <InlineLoading
          status={state as 'inactive' | 'active' | 'finished' | 'error'}
          label='Saving mission…'
          successLabel='Mission saved'
        />
      )
    }
  },
  calendar: {
    states: (state) => <CalendarSpecimen state={state} />
  },
  'date-picker': {
    mode: (value) => <DatePickerSpecimen mode={value} />,
    states: (state) => {
      if (state === 'disabled') return <DatePicker disabled className='w-full max-w-xs' />
      if (state === 'preset selection') return <DatePicker defaultValue={new Date()} className='w-full max-w-xs' />
      return <DatePicker className='w-full max-w-xs' />
    }
  },
  attachment: {
    states: (state) => <AttachmentSpecimen state={state ?? 'done'} />
  },
  avatar: {
    size: (value) => <AvatarSpecimen size={value as ControlSize} />,
    states: (state) => {
      if (state === 'fallback') {
        return (
          <Avatar>
            <AvatarFallback>SK</AvatarFallback>
          </Avatar>
        )
      }
      return (
        <Avatar>
          <AvatarImage
            src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=faces'
            alt='Pilot'
          />
          <AvatarFallback>PL</AvatarFallback>
        </Avatar>
      )
    }
  },
  chart: {
    states: (state) => <ChartSpecimen state={state} />
  },
  'code-block': {
    variant: (value) => <CodeBlockSpecimen variant={value as 'default' | 'destructive'} />,
    size: (value) => <CodeBlockSpecimen size={value as 'default' | 'sm' | 'xs'} />,
    states: () => <CodeBlockSpecimen />
  },
  'data-table': {
    size: (value) => <DataTableSpecimen size={value as DataTableSize} />,
    selection: (value) => <DataTableSpecimen selection={value} />,
    states: () => <DataTableSpecimen />
  },
  'progress-indicator': {
    orientation: (value) => <ProgressIndicatorSpecimen orientation={value as 'horizontal' | 'vertical'} />,
    alignment: (value) => <ProgressIndicatorSpecimen alignment={value as 'start' | 'center'} />,
    states: (state) => <ProgressIndicatorSpecimen state={state as ProgressStepStatus} />
  },
  empty: {
    variant: (value) => <EmptySpecimen variant={value} />,
    size: (value) => <EmptySpecimen size={value} />,
    states: () => <EmptySpecimen />
  },
  resizable: {
    orientation: (value) => <ResizableSpecimen orientation={value} />,
    withHandle: (value) => <ResizableSpecimen withHandle={value} />,
    states: () => <ResizableSpecimen />
  },
  separator: {
    orientation: (value) => <SeparatorSpecimen orientation={value} />
  },
  'scroll-area': {
    orientation: (value) => <ScrollAreaSpecimen orientation={value} />
  },
  accordion: {
    states: (state) => <AccordionSpecimen state={state} />
  },
  collapsible: {
    states: (state) => <CollapsibleSpecimen state={state} />
  },
  meter: {
    states: () => <MeterSpecimen />
  },
  progress: {
    states: (state) => <ProgressSpecimen state={state} />
  }
}

function StatisticSpecimen({
  size = 'default',
  orientation = 'vertical',
  state
}: {
  size?: StatisticSize
  orientation?: StatisticOrientation
  state?: string
}) {
  return (
    <Statistic size={size} orientation={orientation} className='max-w-full'>
      <StatisticLabel>Active users</StatisticLabel>
      <StatisticValue
        value={state === 'missing' ? null : state === 'zero' ? 0 : 112893}
        loading={state === 'loading'}
      />
    </Statistic>
  )
}

function DataListSpecimen({
  size = 'default',
  orientation = 'horizontal',
  align = 'start',
  labelWidth = false
}: {
  size?: DataListSize
  orientation?: DataListOrientation
  align?: DataListAlign
  labelWidth?: boolean
}) {
  return (
    <DataList size={size} orientation={orientation} labelWidth={labelWidth ? '5rem' : undefined} className='w-64'>
      <DataListItem align={align}>
        <DataListLabel leading={<span aria-hidden='true'>↳</span>} trailing={<span>:</span>}>
          Name
        </DataListLabel>
        <DataListValue
          leading={<span aria-hidden='true'>•</span>}
          trailing={<span>record</span>}
          description='Primary record name'
        >
          North Ridge
        </DataListValue>
      </DataListItem>
      <DataListItem align={align}>
        <DataListLabel>ID</DataListLabel>
        <DataListValue>SK-8R4</DataListValue>
      </DataListItem>
      <DataListItem align={align}>
        <DataListLabel>Status</DataListLabel>
        <DataListValue>Review</DataListValue>
      </DataListItem>
    </DataList>
  )
}

export function renderConfiguredDisplaySpecimen(
  specId: string,
  settings: SpecimenSettings
): React.ReactNode | undefined {
  switch (specId) {
    case 'statistic':
      return (
        <StatisticSpecimen
          size={setting(settings, 'size', 'default') as StatisticSize}
          orientation={setting(settings, 'orientation', 'vertical') as StatisticOrientation}
          state={setting(settings, 'state', 'value')}
        />
      )
    case 'calendar':
      return <CalendarSpecimen />
    case 'date-picker':
      return <DatePickerSpecimen mode={setting(settings, 'mode', 'single')} />
    case 'attachment':
      return (
        <AttachmentSpecimen
          state={setting(settings, 'state', 'done')}
          size={setting(settings, 'size', 'default')}
          orientation={setting(settings, 'orientation', 'horizontal')}
          media={setting(settings, 'media variant', 'icon')}
        />
      )
    case 'avatar':
      return <AvatarSpecimen size={setting(settings, 'size', 'default') as ControlSize} />
    case 'chart':
      return <ChartSpecimen />
    case 'code-block':
      return (
        <CodeBlockSpecimen
          variant={setting(settings, 'variant', 'default') as 'default' | 'destructive'}
          size={setting(settings, 'size', 'default') as 'default' | 'sm' | 'xs'}
        />
      )
    case 'data-table':
      return (
        <DataTableSpecimen
          size={setting(settings, 'size', 'md') as DataTableSize}
          selection={setting(settings, 'selection', 'none')}
        />
      )
    case 'data-list':
      return (
        <DataListSpecimen
          size={setting(settings, 'size', 'default') as DataListSize}
          orientation={setting(settings, 'orientation', 'horizontal') as DataListOrientation}
          align={setting(settings, 'align', 'start') as DataListAlign}
          labelWidth={setting(settings, 'label width', 'auto') === 'fixed'}
        />
      )
    case 'progress-indicator':
      return (
        <ProgressIndicatorSpecimen
          orientation={setting(settings, 'orientation', 'horizontal') as 'horizontal' | 'vertical'}
          alignment={setting(settings, 'alignment', 'start') as 'start' | 'center'}
        />
      )
    case 'empty':
      return (
        <EmptySpecimen variant={setting(settings, 'variant', 'default')} size={setting(settings, 'size', 'default')} />
      )
    case 'resizable':
      return (
        <ResizableSpecimen
          orientation={setting(settings, 'orientation', 'horizontal')}
          withHandle={setting(settings, 'withHandle', 'false')}
        />
      )
    case 'separator':
      return <SeparatorSpecimen orientation={setting(settings, 'orientation', 'horizontal')} />
    case 'scroll-area':
      return <ScrollAreaSpecimen orientation={setting(settings, 'orientation', 'vertical')} />
    default:
      return undefined
  }
}
