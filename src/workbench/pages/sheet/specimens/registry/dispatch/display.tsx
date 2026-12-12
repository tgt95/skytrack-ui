import * as React from 'react'
import type { ControlSize } from '@/lib/control-sizes'
import { type DataTableSize } from '@/components/ui/data-table'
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
import { ProgressIndicatorSpecimen } from '@/workbench/pages/sheet/specimens/feedback'
import { setting, type SpecimenSettings } from '@/workbench/pages/sheet/specimens/registry/types'

export function renderConfiguredDisplaySpecimen(
  specId: string,
  settings: SpecimenSettings
): React.ReactNode | undefined {
  switch (specId) {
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
