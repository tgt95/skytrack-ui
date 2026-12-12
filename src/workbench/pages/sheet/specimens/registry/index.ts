import * as React from 'react'
import { SPECIMENS } from '@/workbench/pages/sheet/specimens/registry/catalog'
import type { SpecimenSettings } from '@/workbench/pages/sheet/specimens/registry/types'
import { renderConfiguredActionsSpecimen } from '@/workbench/pages/sheet/specimens/registry/dispatch/actions'
import { renderConfiguredFormsSpecimen } from '@/workbench/pages/sheet/specimens/registry/dispatch/forms'
import { renderConfiguredDisplaySpecimen } from '@/workbench/pages/sheet/specimens/registry/dispatch/display'
import { renderConfiguredFeedbackSpecimen } from '@/workbench/pages/sheet/specimens/registry/dispatch/feedback'
import { renderConfiguredNavigationSpecimen } from '@/workbench/pages/sheet/specimens/registry/dispatch/navigation'
export type { SpecimenRenderer, ComponentSpecimens } from '@/workbench/pages/sheet/specimens/registry/catalog'
export type { SpecimenSettings } from '@/workbench/pages/sheet/specimens/registry/types'
export { setting } from '@/workbench/pages/sheet/specimens/registry/types'

export { SPECIMENS }

export function renderConfiguredSpecimen(specId: string, settings: SpecimenSettings): React.ReactNode {
  return (
    renderConfiguredActionsSpecimen(specId, settings) ??
    renderConfiguredFormsSpecimen(specId, settings) ??
    renderConfiguredDisplaySpecimen(specId, settings) ??
    renderConfiguredFeedbackSpecimen(specId, settings) ??
    renderConfiguredNavigationSpecimen(specId, settings) ??
    SPECIMENS[specId]?.states?.()
  )
}

export function renderSpecimen(specId: string, axisName: string, value: string): React.ReactNode | undefined {
  return SPECIMENS[specId]?.[axisName]?.(value)
}

export function renderStateSpecimen(specId: string, state?: string): React.ReactNode | undefined {
  return SPECIMENS[specId]?.states?.(state)
}
