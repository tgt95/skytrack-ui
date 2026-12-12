import type * as React from 'react'

export type SpecimenRenderer = (value: string) => React.ReactNode

export type ComponentSpecimens = Record<string, SpecimenRenderer | undefined> & {
  states?: (state?: string) => React.ReactNode
}

export type SpecimenSettings = Record<string, string>

export function setting(settings: SpecimenSettings, name: string, fallback: string) {
  return settings[name] ?? fallback
}
