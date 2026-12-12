import * as React from 'react'
import {
  AlertDialogSpecimen,
  AlertSpecimen,
  DialogSpecimen,
  DrawerSpecimen,
  PopoverSpecimen,
  PreviewCardSpecimen,
  ToastSpecimen,
  ToastType,
  TooltipSpecimen
} from '@/workbench/pages/sheet/specimens/feedback'
import { setting, type SpecimenSettings } from '@/workbench/pages/sheet/specimens/registry/types'

export function renderConfiguredFeedbackSpecimen(
  specId: string,
  settings: SpecimenSettings
): React.ReactNode | undefined {
  switch (specId) {
    case 'alert':
      return <AlertSpecimen variant={setting(settings, 'variant', 'default')} />
    case 'alert-dialog':
      return (
        <AlertDialogSpecimen
          buttonVariant={setting(settings, 'trigger/close variant', 'outline')}
          buttonSize={setting(settings, 'trigger/close size', 'default')}
        />
      )
    case 'dialog':
      return (
        <DialogSpecimen
          buttonVariant={setting(settings, 'trigger/close variant', 'outline')}
          buttonSize={setting(settings, 'trigger/close size', 'default')}
        />
      )
    case 'drawer':
      return (
        <DrawerSpecimen
          side={setting(settings, 'side', 'bottom')}
          buttonVariant={setting(settings, 'trigger/close variant', 'outline')}
          buttonSize={setting(settings, 'trigger/close size', 'default')}
        />
      )
    case 'popover':
      return (
        <PopoverSpecimen
          variant={setting(settings, 'trigger variant', 'default')}
          size={setting(settings, 'trigger size', 'default')}
        />
      )
    case 'preview-card':
      return (
        <PreviewCardSpecimen
          variant={setting(settings, 'trigger variant', 'link')}
          size={setting(settings, 'trigger size', 'default')}
        />
      )
    case 'toast':
      return (
        <ToastSpecimen
          label={setting(settings, 'type', 'success')}
          layout={setting(settings, 'layout', 'stacked') as 'stacked' | 'flat'}
          type={setting(settings, 'type', 'success') as ToastType}
          closeSize={setting(settings, 'close size', 'default') as 'default' | 'sm' | 'icon'}
          closeVariant={setting(settings, 'close variant', 'outline') as 'outline' | 'ghost'}
          actionSize={setting(settings, 'action size', 'default') as 'default' | 'sm' | 'icon'}
          actionVariant={setting(settings, 'action variant', 'outline') as 'outline' | 'ghost'}
        />
      )
    case 'tooltip':
      return (
        <TooltipSpecimen
          variant={setting(settings, 'trigger variant', 'default')}
          size={setting(settings, 'trigger size', 'default')}
        />
      )
    default:
      return undefined
  }
}
