import { Button } from '@/components/ui/button'
import { CheckboxRoot } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogPortal,
  DialogTitle
} from '@/components/ui/dialog'
import { FieldItem, FieldLabel, FieldRoot } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioRoot } from '@/components/ui/radio'
import { XIcon } from '@phosphor-icons/react'
import { UseCaseSection } from '@/workbench/pages/patterns/demos/shared'
import type { CommonActionsDemoProps } from '@/workbench/pages/patterns/demos/common-actions/types'

type Props = Pick<
  CommonActionsDemoProps,
  | 'query'
  | 'setQuery'
  | 'selectedStatuses'
  | 'setSelectedStatuses'
  | 'defaultedStatus'
  | 'setDefaultedStatus'
  | 'savedRouteName'
  | 'setSavedRouteName'
  | 'cancelDraftName'
  | 'setCancelDraftName'
  | 'cancelOpen'
  | 'setCancelOpen'
  | 'cancelFeedback'
  | 'setCancelFeedback'
>

export function CommonActionsCancelClear({
  query,
  setQuery,
  selectedStatuses,
  setSelectedStatuses,
  defaultedStatus,
  setDefaultedStatus,
  savedRouteName,
  setSavedRouteName,
  cancelDraftName,
  setCancelDraftName,
  cancelOpen,
  setCancelOpen,
  cancelFeedback,
  setCancelFeedback
}: Props) {
  return (
    <>
      <UseCaseSection
        title='Cancel'
        scenario='A pilot closes a route-edit dialog and discards the unsaved name, leaving the saved route unchanged.'
      >
        <p>Saved route: {savedRouteName}</p>
        <Button
          variant='outline'
          onClick={() => {
            setCancelDraftName(savedRouteName)
            setCancelOpen(true)
          }}
        >
          Edit route name
        </Button>
        <p role='status' aria-live='polite' className='text-sm text-muted-foreground'>
          {cancelFeedback}
        </p>
        <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
          <DialogPortal>
            <DialogBackdrop />
            <DialogPopup>
              <DialogHeader>
                <DialogTitle>Edit route name</DialogTitle>
                <DialogDescription>Cancel closes this dialog and discards the unsaved name.</DialogDescription>
              </DialogHeader>
              <FieldRoot>
                <FieldLabel>Route name</FieldLabel>
                <Input value={cancelDraftName} onChange={(event) => setCancelDraftName(event.target.value)} />
              </FieldRoot>
              <DialogFooter>
                <DialogClose
                  variant='outline'
                  onClick={() => {
                    setCancelDraftName(savedRouteName)
                    setCancelFeedback(`Edit canceled. Saved route: ${savedRouteName}.`)
                  }}
                >
                  Cancel edit
                </DialogClose>
                <Button
                  onClick={() => {
                    setSavedRouteName(cancelDraftName)
                    setCancelOpen(false)
                    setCancelFeedback(`Route name saved in this sample: ${cancelDraftName}.`)
                  }}
                >
                  Save route name
                </Button>
              </DialogFooter>
            </DialogPopup>
          </DialogPortal>
        </Dialog>
      </UseCaseSection>

      <UseCaseSection
        title='Clear'
        scenario='Clear removes active multi-select choices or search text; for a single-choice control, it restores the defined default.'
      >
        <div className='grid gap-4 md:grid-cols-2'>
          <FieldRoot>
            <FieldLabel nativeLabel={false} render={<span>Mission status filters</span>} />
            <CheckboxGroup
              aria-label='Mission status filters'
              value={selectedStatuses}
              onValueChange={setSelectedStatuses}
            >
              {[
                ['ready', 'Ready'],
                ['review', 'In review'],
                ['complete', 'Complete']
              ].map(([value, label]) => (
                <FieldItem key={value}>
                  <FieldLabel className='flex items-center gap-2 font-normal'>
                    <CheckboxRoot value={value} /> {label}
                  </FieldLabel>
                </FieldItem>
              ))}
            </CheckboxGroup>
            <Button size='sm' variant='outline' onClick={() => setSelectedStatuses([])}>
              Clear selections
            </Button>
          </FieldRoot>
          <FieldRoot>
            <FieldLabel>Search missions</FieldLabel>
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              endAdornment={
                query && (
                  <Button size='icon-xs' variant='ghost' aria-label='Clear search' onClick={() => setQuery('')}>
                    <XIcon />
                  </Button>
                )
              }
            />
            <p className='text-muted-foreground'>
              {query ? 'Showing matches for “' + query + '”.' : 'Showing all missions.'}
            </p>
          </FieldRoot>
        </div>
        <FieldRoot className='mt-4'>
          <FieldLabel nativeLabel={false} render={<span>Single status filter · default is Ready</span>} />
          <RadioGroup
            value={defaultedStatus}
            onValueChange={(value) => setDefaultedStatus(String(value))}
            aria-label='Single status filter with Ready as the default'
            className='flex flex-wrap gap-x-5 gap-y-2'
          >
            {['Ready', 'In review', 'Complete'].map((option) => (
              <label key={option} className='flex cursor-pointer items-center gap-2'>
                <RadioRoot value={option} />
                <span>{option}</span>
              </label>
            ))}
          </RadioGroup>
          <Button
            size='sm'
            variant='outline'
            disabled={defaultedStatus === 'Ready'}
            onClick={() => setDefaultedStatus('Ready')}
          >
            Clear to default
          </Button>
          <p role='status' aria-live='polite' className='text-sm text-muted-foreground'>
            Status filter: {defaultedStatus}.
          </p>
        </FieldRoot>
      </UseCaseSection>
    </>
  )
}
