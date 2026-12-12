import type { DesignerPracticeRegistry } from './practice-types'

export * from '@/workbench/shared/guidelines'

export * from './guideline-sheet'
export * from './designer-guideline-sheet'

const designerPracticeModules = import.meta.glob<{ designerPracticeRegistry: DesignerPracticeRegistry }>(
  './practices/designer-practices-*.tsx',
  { eager: true }
)

export const designerPracticesBySlug: DesignerPracticeRegistry = Object.assign(
  {},
  ...Object.values(designerPracticeModules).map((module) => module.designerPracticeRegistry)
)
