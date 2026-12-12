import type { ReactNode } from 'react'
import {
  SheetPreviewGroup,
  type SheetPreviewTheme,
  type SheetPreviewViewport
} from '@/workbench/pages/sheet/sheet-preview'

export function SpecimenPreviewPanel({
  label,
  theme,
  viewport,
  onThemeChange,
  onViewportChange,
  showControls = true,
  children
}: {
  label: string
  theme: SheetPreviewTheme
  viewport: SheetPreviewViewport
  onThemeChange: (theme: SheetPreviewTheme) => void
  onViewportChange: (viewport: SheetPreviewViewport) => void
  showControls?: boolean
  children: ReactNode
}) {
  return (
    <SheetPreviewGroup
      label={label}
      theme={theme}
      viewport={viewport}
      onThemeChange={onThemeChange}
      onViewportChange={onViewportChange}
      showControls={showControls}
    >
      {children}
    </SheetPreviewGroup>
  )
}
