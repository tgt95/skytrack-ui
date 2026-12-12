import * as React from 'react'
import { actionsSpecimens } from '@/workbench/pages/sheet/specimens/registry/catalog/actions'
import { formsSpecimens } from '@/workbench/pages/sheet/specimens/registry/catalog/forms'
import { displaySpecimens } from '@/workbench/pages/sheet/specimens/registry/catalog/display'
import { feedbackSpecimens } from '@/workbench/pages/sheet/specimens/registry/catalog/feedback'
import { navigationSpecimens } from '@/workbench/pages/sheet/specimens/registry/catalog/navigation'
import { textEffectSpecimens } from '@/workbench/pages/sheet/specimens/registry/catalog/text-effects'
import type { ComponentSpecimens } from '@/workbench/pages/sheet/specimens/registry/types'

export type SpecimenRenderer = (value: string) => React.ReactNode
export type { ComponentSpecimens }

export const SPECIMENS: Record<string, ComponentSpecimens> = {
  ...actionsSpecimens,
  ...formsSpecimens,
  ...displaySpecimens,
  ...feedbackSpecimens,
  ...navigationSpecimens,
  ...textEffectSpecimens
}
