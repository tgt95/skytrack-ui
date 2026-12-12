import { InfoIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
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
import type { ComponentSpecimens } from '@/workbench/pages/sheet/specimens/registry/types'

export const feedbackSpecimens: Record<string, ComponentSpecimens> = {
  alert: {
    variant: (value) => <AlertSpecimen variant={value} />,
    states: (state) => {
      if (state === 'informative role') {
        return (
          <Alert role='status' variant='info' className='w-full max-w-xl'>
            <InfoIcon className='size-5 shrink-0' aria-hidden='true' />
            <div className='grid gap-1'>
              <AlertTitle>New flight plan tools (role=&quot;status&quot;)</AlertTitle>
              <AlertDescription>Drafts now support reusable routes and shared checkpoints.</AlertDescription>
            </div>
          </Alert>
        )
      }
      return (
        <Alert role='alert' variant='destructive' className='w-full max-w-xl'>
          <WarningCircleIcon className='size-5 shrink-0' aria-hidden='true' />
          <div className='grid gap-1'>
            <AlertTitle>Connection lost (role=&quot;alert&quot;)</AlertTitle>
            <AlertDescription>Telemetry stopped. Confirm the aircraft link before proceeding.</AlertDescription>
          </div>
        </Alert>
      )
    }
  },
  'alert-dialog': {
    'trigger/close variant': (value) => <AlertDialogSpecimen buttonVariant={value} />,
    'trigger/close size': (value) => <AlertDialogSpecimen buttonSize={value} />,
    states: () => <AlertDialogSpecimen />
  },
  dialog: {
    'trigger/close variant': (value) => <DialogSpecimen buttonVariant={value} />,
    'trigger/close size': (value) => <DialogSpecimen buttonSize={value} />,
    states: () => <DialogSpecimen />
  },
  drawer: {
    side: (value) => <DrawerSpecimen side={value} />,
    'trigger/close variant': (value) => <DrawerSpecimen buttonVariant={value} />,
    'trigger/close size': (value) => <DrawerSpecimen buttonSize={value} />
  },
  popover: {
    'trigger variant': (value) => <PopoverSpecimen variant={value} />,
    'trigger size': (value) => <PopoverSpecimen size={value} />,
    states: () => <PopoverSpecimen variant='outline' size='sm' />
  },
  'preview-card': {
    'trigger variant': (value) => <PreviewCardSpecimen variant={value} />,
    'trigger size': (value) => <PreviewCardSpecimen size={value} />,
    states: () => <PreviewCardSpecimen />
  },
  toast: {
    layout: (value) => <ToastSpecimen label={value} layout={value as 'stacked' | 'flat'} />,
    type: (value) => <ToastSpecimen label={value} type={value as ToastType} />,
    'close size': (value) => <ToastSpecimen label={value} closeSize={value as 'default' | 'sm' | 'icon'} />,
    'close variant': (value) => <ToastSpecimen label={value} closeVariant={value as 'outline' | 'ghost'} />,
    'action size': (value) => <ToastSpecimen label='Undo' actionSize={value as 'default' | 'sm' | 'icon'} />,
    'action variant': (value) => <ToastSpecimen label='Undo' actionVariant={value as 'outline' | 'ghost'} />
  },
  tooltip: {
    'trigger variant': (value) => <TooltipSpecimen variant={value} />,
    'trigger size': (value) => <TooltipSpecimen size={value} />,
    states: () => <TooltipSpecimen variant='outline' size='sm' />
  }
}
