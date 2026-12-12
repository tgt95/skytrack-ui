import { UseCaseSection } from '@/workbench/pages/patterns/demos/shared'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { FieldControl, FieldLabel, FieldRoot } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  Tooltip,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { CopyIcon, XIcon } from '@phosphor-icons/react'
import type { CommonActionsDemoProps } from '@/workbench/pages/patterns/demos/common-actions/types'

type Props = Pick<
  CommonActionsDemoProps,
  | 'closed'
  | 'setClosed'
  | 'copyState'
  | 'copyMissionId'
  | 'draftDeleted'
  | 'setDraftDeleted'
  | 'savedViewDeleted'
  | 'setSavedViewDeleted'
  | 'planDeleted'
  | 'setPlanDeleted'
  | 'planConfirmation'
  | 'setPlanConfirmation'
>

export function CommonActionsCloseCopyDelete({
  closed,
  setClosed,
  copyState,
  copyMissionId,
  draftDeleted,
  setDraftDeleted,
  savedViewDeleted,
  setSavedViewDeleted,
  planDeleted,
  setPlanDeleted,
  planConfirmation,
  setPlanConfirmation
}: Props) {
  return (
    <>
      <UseCaseSection title='Close' scenario='A user dismisses a non-blocking update after reading it.'>
        {closed ? (
          <Button variant='outline' onClick={() => setClosed(false)}>
            Show update again
          </Button>
        ) : (
          <Alert variant='info' className='relative pe-12'>
            <AlertTitle>Route review reminder</AlertTitle>
            <AlertDescription>Review the route before scheduling.</AlertDescription>
            <Button
              size='icon-xs'
              variant='ghost'
              className='absolute right-2 top-2'
              aria-label='Close route review reminder'
              onClick={() => setClosed(true)}
            >
              <XIcon />
            </Button>
          </Alert>
        )}
      </UseCaseSection>

      <UseCaseSection title='Copy' scenario='Copy a stable flight-plan ID and confirm when it is on the clipboard.'>
        <div className='flex flex-wrap items-center gap-3'>
          <code tabIndex={0} aria-label='Flight plan ID to copy' className='rounded-(--radius) bg-muted px-2 py-1'>
            mission-2048
          </code>
          <TooltipProvider>
            <Tooltip open={copyState === 'copied'}>
              <TooltipTrigger
                aria-label='Copy flight plan ID'
                onClick={copyMissionId}
                render={
                  <Button size='icon' variant='ghost'>
                    <CopyIcon aria-hidden='true' />
                  </Button>
                }
              />
              <TooltipPortal>
                <TooltipPositioner sideOffset={8}>
                  <TooltipPopup>{copyState === 'copied' ? 'Copied' : 'Copy ID'}</TooltipPopup>
                </TooltipPositioner>
              </TooltipPortal>
            </Tooltip>
          </TooltipProvider>
          <span role='status' className='text-muted-foreground'>
            {copyState === 'copied'
              ? 'Flight plan ID copied to the clipboard.'
              : copyState === 'unavailable'
                ? 'Clipboard access is unavailable. Select the ID and copy it manually.'
                : 'Copy mission-2048, then paste it into another field to verify.'}
          </span>
        </div>
      </UseCaseSection>

      <UseCaseSection
        title='Delete'
        scenario='Choose confirmation strength based on how much data the action destroys.'
      >
        <div className='grid min-w-0 grid-cols-1 gap-4 @xs:grid-cols-2 @lg:grid-cols-3'>
          <div className='min-w-0 space-y-2'>
            <h5 className='text-base font-medium text-(--foreground)'>Low impact · delete a draft row</h5>
            {draftDeleted ? (
              <p role='status'>Draft row deleted without a confirmation step. Reload to reset this sample.</p>
            ) : (
              <div className='flex items-center gap-2'>
                <span>Unsent draft row</span>
                <Button size='sm' variant='outline' onClick={() => setDraftDeleted(true)}>
                  Delete draft row
                </Button>
              </div>
            )}
          </div>
          <div className='min-w-0 space-y-2'>
            <h5 className='text-base font-medium text-(--foreground)'>Moderate impact · delete a saved view</h5>
            {savedViewDeleted ? (
              <p role='status'>Saved view deleted; its missions remain. Reload to reset this sample.</p>
            ) : (
              <AlertDialog>
                <AlertDialogTrigger
                  render={
                    <Button size='sm' variant='outline'>
                      Delete saved view
                    </Button>
                  }
                />
                <AlertDialogPortal>
                  <AlertDialogBackdrop />
                  <AlertDialogPopup>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete “Coastal survey” view?</AlertDialogTitle>
                      <AlertDialogDescription>
                        The saved view will be removed. Its underlying missions remain.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogClose>Cancel</AlertDialogClose>
                      <AlertDialogClose variant='destructive' onClick={() => setSavedViewDeleted(true)}>
                        Delete view
                      </AlertDialogClose>
                    </AlertDialogFooter>
                  </AlertDialogPopup>
                </AlertDialogPortal>
              </AlertDialog>
            )}
          </div>
          <div className='min-w-0 space-y-2'>
            <h5 className='text-base font-medium text-(--foreground)'>High impact · permanently delete a plan</h5>
            {planDeleted ? (
              <p role='status'>Flight plan permanently deleted in this sample. Reload to reset it.</p>
            ) : (
              <AlertDialog>
                <AlertDialogTrigger
                  render={
                    <Button size='sm' variant='destructive'>
                      Delete flight plan
                    </Button>
                  }
                />
                <AlertDialogPortal>
                  <AlertDialogBackdrop />
                  <AlertDialogPopup>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete flight plan permanently?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This deletes North coast survey, including its route and notes. This cannot be undone in this
                        sample.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <FieldRoot>
                      <FieldLabel>Type North coast survey to confirm</FieldLabel>
                      <FieldControl
                        render={
                          <Input
                            value={planConfirmation}
                            onChange={(event) => setPlanConfirmation(event.target.value)}
                            aria-label='Type North coast survey to confirm'
                          />
                        }
                      />
                    </FieldRoot>
                    <AlertDialogFooter>
                      <AlertDialogClose>Cancel</AlertDialogClose>
                      <AlertDialogClose
                        variant='destructive'
                        disabled={planConfirmation !== 'North coast survey'}
                        onClick={() => {
                          setPlanDeleted(true)
                        }}
                      >
                        Delete permanently
                      </AlertDialogClose>
                    </AlertDialogFooter>
                  </AlertDialogPopup>
                </AlertDialogPortal>
              </AlertDialog>
            )}
          </div>
        </div>
      </UseCaseSection>
    </>
  )
}
