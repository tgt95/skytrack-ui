import type { Dispatch, SetStateAction } from 'react'

type Setter<T> = Dispatch<SetStateAction<T>>

export type CommonActionsDemoProps = {
  availablePlans: { label: string; value: string }[]
  items: string[]
  setItems: Setter<string[]>
  selectedPlanToAdd: string
  setSelectedPlanToAdd: Setter<string>
  addImportance: 'primary' | 'secondary'
  setAddImportance: Setter<'primary' | 'secondary'>
  query: string
  setQuery: Setter<string>
  selectedStatuses: string[]
  setSelectedStatuses: Setter<string[]>
  defaultedStatus: string
  setDefaultedStatus: Setter<string>
  savedRouteName: string
  setSavedRouteName: Setter<string>
  cancelDraftName: string
  setCancelDraftName: Setter<string>
  cancelOpen: boolean
  setCancelOpen: Setter<boolean>
  cancelFeedback: string
  setCancelFeedback: Setter<string>
  copyState: 'ready' | 'copied' | 'unavailable'
  setCopyState: Setter<'ready' | 'copied' | 'unavailable'>
  copyMissionId: () => Promise<void>
  closed: boolean
  setClosed: Setter<boolean>
  step: number
  setStep: Setter<number>
  editing: boolean
  setEditing: Setter<boolean>
  draftName: string
  setDraftName: Setter<string>
  removed: boolean
  setRemoved: Setter<boolean>
  draftDeleted: boolean
  setDraftDeleted: Setter<boolean>
  savedViewDeleted: boolean
  setSavedViewDeleted: Setter<boolean>
  planDeleted: boolean
  setPlanDeleted: Setter<boolean>
  planConfirmation: string
  setPlanConfirmation: Setter<string>
  editFeedback: string
  setEditFeedback: Setter<string>
  refreshFailed: boolean
  setRefreshFailed: Setter<boolean>
  refreshed: boolean
  setRefreshed: Setter<boolean>
  resetFeedback: string
  setResetFeedback: Setter<string>
  resetAppliedFilters: { query: string; statuses: string[] }
  setResetAppliedFilters: Setter<{ query: string; statuses: string[] }>
  resetDraftQuery: string
  setResetDraftQuery: Setter<string>
  resetDraftStatuses: string[]
  setResetDraftStatuses: Setter<string[]>
  applyResetFilters: () => void
  reset: () => void
}
