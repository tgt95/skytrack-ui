import { useState } from 'react'
import { DemoFrame } from '@/workbench/pages/patterns/demos/shared'
import { CommonActionsAdd } from '@/workbench/pages/patterns/demos/common-actions/add'
import { CommonActionsCancelClear } from '@/workbench/pages/patterns/demos/common-actions/cancel-clear'
import { CommonActionsCloseCopyDelete } from '@/workbench/pages/patterns/demos/common-actions/close-copy-delete'
import { CommonActionsEditThroughReset } from '@/workbench/pages/patterns/demos/common-actions/edit-through-reset'
import type { CommonActionsDemoProps } from '@/workbench/pages/patterns/demos/common-actions/types'

export function CommonActionsDemo() {
  const [items, setItems] = useState(['North coast survey'])
  const availablePlans = [
    { label: 'River mapping', value: 'River mapping' },
    { label: 'Solar array scan', value: 'Solar array scan' }
  ]
  const [selectedPlanToAdd, setSelectedPlanToAdd] = useState(availablePlans[0].value)
  const [addImportance, setAddImportance] = useState<'primary' | 'secondary'>('primary')
  const [query, setQuery] = useState('Coast')
  const [selectedStatuses, setSelectedStatuses] = useState(['ready', 'review'])
  const [defaultedStatus, setDefaultedStatus] = useState('Ready')
  const [savedRouteName, setSavedRouteName] = useState('North coast survey')
  const [cancelDraftName, setCancelDraftName] = useState('North coast survey')
  const [cancelOpen, setCancelOpen] = useState(false)
  const [cancelFeedback, setCancelFeedback] = useState('The saved route name is unchanged.')
  const [copyState, setCopyState] = useState<'ready' | 'copied' | 'unavailable'>('ready')
  const [closed, setClosed] = useState(false)
  const [step, setStep] = useState(1)
  const [editing, setEditing] = useState(false)
  const [draftName, setDraftName] = useState('North coast survey')
  const [removed, setRemoved] = useState(false)
  const [draftDeleted, setDraftDeleted] = useState(false)
  const [savedViewDeleted, setSavedViewDeleted] = useState(false)
  const [planDeleted, setPlanDeleted] = useState(false)
  const [planConfirmation, setPlanConfirmation] = useState('')
  const [editFeedback, setEditFeedback] = useState('')
  const [refreshFailed, setRefreshFailed] = useState(true)
  const [refreshed, setRefreshed] = useState(false)
  const [resetFeedback, setResetFeedback] = useState('')
  const [resetAppliedFilters, setResetAppliedFilters] = useState({ query: 'Coast', statuses: ['ready'] })
  const [resetDraftQuery, setResetDraftQuery] = useState('Coast')
  const [resetDraftStatuses, setResetDraftStatuses] = useState(['ready', 'review'])

  const copyMissionId = async () => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard access is unavailable.')
      await navigator.clipboard.writeText('mission-2048')
      setCopyState('copied')
    } catch {
      setCopyState('unavailable')
    }
  }

  const applyResetFilters = () => {
    setResetAppliedFilters({ query: resetDraftQuery, statuses: resetDraftStatuses })
    setResetFeedback('Filters applied. Reset will return to this saved selection.')
  }

  const reset = () => {
    setResetDraftQuery(resetAppliedFilters.query)
    setResetDraftStatuses(resetAppliedFilters.statuses)
    setResetFeedback('Unapplied filter changes discarded. The last applied selection is restored.')
  }

  const demoProps: CommonActionsDemoProps = {
    availablePlans,
    items,
    setItems,
    selectedPlanToAdd,
    setSelectedPlanToAdd,
    addImportance,
    setAddImportance,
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
    setCancelFeedback,
    copyState,
    setCopyState,
    copyMissionId,
    closed,
    setClosed,
    step,
    setStep,
    editing,
    setEditing,
    draftName,
    setDraftName,
    removed,
    setRemoved,
    draftDeleted,
    setDraftDeleted,
    savedViewDeleted,
    setSavedViewDeleted,
    planDeleted,
    setPlanDeleted,
    planConfirmation,
    setPlanConfirmation,
    editFeedback,
    setEditFeedback,
    refreshFailed,
    setRefreshFailed,
    refreshed,
    setRefreshed,
    resetFeedback,
    setResetFeedback,
    resetAppliedFilters,
    setResetAppliedFilters,
    resetDraftQuery,
    setResetDraftQuery,
    resetDraftStatuses,
    setResetDraftStatuses,
    applyResetFilters,
    reset
  }

  return (
    <DemoFrame>
      <CommonActionsAdd {...demoProps} />
      <CommonActionsCancelClear {...demoProps} />
      <CommonActionsCloseCopyDelete {...demoProps} />
      <CommonActionsEditThroughReset {...demoProps} />
      <p role='status' aria-live='polite' className='text-muted-foreground'>
        These controls change only the preview; they do not update real mission data.
      </p>
    </DemoFrame>
  )
}
