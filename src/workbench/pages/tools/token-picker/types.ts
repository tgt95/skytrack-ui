import type { ReactNode } from 'react'

export type TokenScope = 'Shared (Web + Android)' | 'Web only' | 'Tailwind utility'

export type TokenRecommendation = {
  id: string
  title: string
  cssVar: string
  utility: string
  scope: TokenScope
  summary: string
  pairWith?: string
  dont?: string
  swatchClass?: string
  preview?: (theme: 'light' | 'dark') => ReactNode
}

export type PickerOption = {
  id: string
  label: string
  hint: string
  nextQuestionId?: string
  results?: TokenRecommendation[]
}

export type PickerQuestion = {
  id: string
  prompt: string
  options: PickerOption[]
}

export type HistoryStep = {
  questionId: string
  questionPrompt: string
  optionLabel: string
}
