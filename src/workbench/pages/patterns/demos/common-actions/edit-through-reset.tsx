import { UseCaseSection } from '@/workbench/pages/patterns/demos/shared'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { CheckboxRoot } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'
import { Button } from '@/components/ui/button'
import { FieldItem, FieldLabel, FieldRoot } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ArrowClockwiseIcon, ArrowRightIcon, PencilSimpleIcon } from '@phosphor-icons/react'
import type { CommonActionsDemoProps } from '@/workbench/pages/patterns/demos/common-actions/types'

type Props = Pick<
  CommonActionsDemoProps,
  | 'editing'
  | 'setEditing'
  | 'draftName'
  | 'setDraftName'
  | 'editFeedback'
  | 'setEditFeedback'
  | 'refreshFailed'
  | 'setRefreshFailed'
  | 'step'
  | 'setStep'
  | 'refreshed'
  | 'setRefreshed'
  | 'removed'
  | 'setRemoved'
  | 'resetAppliedFilters'
  | 'resetDraftStatuses'
  | 'setResetDraftStatuses'
  | 'resetDraftQuery'
  | 'setResetDraftQuery'
  | 'applyResetFilters'
  | 'reset'
  | 'resetFeedback'
>

export function CommonActionsEditThroughReset({
  editing,
  setEditing,
  draftName,
  setDraftName,
  editFeedback,
  setEditFeedback,
  refreshFailed,
  setRefreshFailed,
  step,
  setStep,
  refreshed,
  setRefreshed,
  removed,
  setRemoved,
  resetAppliedFilters,
  resetDraftStatuses,
  setResetDraftStatuses,
  resetDraftQuery,
  setResetDraftQuery,
  applyResetFilters,
  reset,
  resetFeedback
}: Props) {
  return (
    <>
      <UseCaseSection title='Edit' scenario='A coordinator changes a route name inline and saves it.'>
        {editing ? (
          <div className='flex flex-wrap items-end gap-2'>
            <FieldRoot className='min-w-56 flex-1'>
              <FieldLabel>Flight plan name</FieldLabel>
              <Input value={draftName} onChange={(event) => setDraftName(event.target.value)} />
            </FieldRoot>
            <Button
              size='sm'
              onClick={() => {
                setEditing(false)
                setEditFeedback(`Saved name: ${draftName}`)
              }}
            >
              Save
            </Button>
            <Button
              size='sm'
              variant='outline'
              onClick={() => {
                setEditing(false)
                setDraftName('North coast survey')
                setEditFeedback('Edit canceled; the saved name was restored.')
              }}
            >
              Cancel
            </Button>
          </div>
        ) : (
          <div className='flex items-center gap-3'>
            <span>{draftName}</span>
            <Button size='sm' variant='outline' onClick={() => setEditing(true)}>
              <PencilSimpleIcon aria-hidden='true' />
              Edit name
            </Button>
          </div>
        )}
        {editFeedback && (
          <p role='status' className='text-sm text-muted-foreground'>
            {editFeedback}
          </p>
        )}
      </UseCaseSection>

      <UseCaseSection title='Errors' scenario='When refreshing fails, explain what happened and offer a retry.'>
        {refreshFailed ? (
          <Alert variant='destructive'>
            <AlertTitle>Could not refresh flight plans</AlertTitle>
            <AlertDescription className='flex flex-wrap items-center justify-between gap-3'>
              Check the connection, then try again.
              <Button size='sm' variant='outline' onClick={() => setRefreshFailed(false)}>
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        ) : (
          <Alert variant='success' role='status'>
            <AlertTitle>Flight plans refreshed</AlertTitle>
            <AlertDescription>The retry succeeded in this local example.</AlertDescription>
          </Alert>
        )}
      </UseCaseSection>

      <UseCaseSection title='Next' scenario='A user advances through a short mission setup flow.'>
        <div className='flex items-center gap-3'>
          <span>Step {step} of 3 · Flight area</span>
          <Button variant='outline' disabled={step >= 3} onClick={() => setStep((value) => Math.min(3, value + 1))}>
            Next step
            <ArrowRightIcon aria-hidden='true' />
          </Button>
        </div>
      </UseCaseSection>

      <UseCaseSection title='Refresh' scenario='A user requests the latest mission list without changing filters.'>
        <div className='flex flex-wrap items-center gap-3'>
          <Button variant='outline' onClick={() => setRefreshed(true)}>
            <ArrowClockwiseIcon aria-hidden='true' />
            Refresh missions
          </Button>
          <span role='status' className='text-muted-foreground'>
            {refreshed ? 'Sample mission list refreshed just now; filters were kept.' : 'Last refreshed 5 minutes ago.'}
          </span>
        </div>
      </UseCaseSection>

      <UseCaseSection
        title='Remove'
        scenario='Remove a mission from a shared collection while keeping its original data.'
      >
        {removed ? (
          <div className='space-y-2'>
            <p role='status'>Removed from “Team review”.</p>
            <p className='text-muted-foreground'>The mission remains in the owner’s workspace.</p>
            <Button size='sm' variant='outline' onClick={() => setRemoved(false)}>
              Undo removal
            </Button>
          </div>
        ) : (
          <div className='flex items-center justify-between gap-3 rounded-(--radius) border border-border p-3'>
            <span>North coast survey</span>
            <Button size='sm' variant='outline' onClick={() => setRemoved(true)}>
              Remove from shared list
            </Button>
          </div>
        )}
      </UseCaseSection>

      <UseCaseSection
        title='Reset'
        scenario='Discard pending filter edits and return to the last applied settings, not factory defaults.'
      >
        <div className='grid gap-4 sm:grid-cols-2'>
          <FieldRoot>
            <FieldLabel nativeLabel={false} render={<span>Mission status filters · pending</span>} />
            <CheckboxGroup
              aria-label='Pending mission status filters'
              value={resetDraftStatuses}
              onValueChange={setResetDraftStatuses}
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
          </FieldRoot>
          <FieldRoot>
            <FieldLabel>Mission search · pending</FieldLabel>
            <Input value={resetDraftQuery} onChange={(event) => setResetDraftQuery(event.target.value)} />
          </FieldRoot>
        </div>
        <div className='space-y-2 rounded-(--radius) border border-border p-3'>
          <p className='font-medium'>Last applied mission view</p>
          <p className='text-muted-foreground'>
            {resetAppliedFilters.statuses.join(', ') || 'No status'} · {resetAppliedFilters.query || 'All missions'}
          </p>
          <p className='text-sm text-muted-foreground'>Pending values above do not change this view until Apply.</p>
        </div>
        <div className='flex flex-wrap gap-2'>
          <Button size='sm' onClick={applyResetFilters}>
            Apply filters
          </Button>
          <Button size='sm' variant='ghost' onClick={reset}>
            Reset to last applied
          </Button>
        </div>
        {resetFeedback && (
          <p role='status' className='text-sm text-muted-foreground'>
            {resetFeedback}
          </p>
        )}
      </UseCaseSection>
    </>
  )
}
