import * as React from 'react'
import { ChoiceButton, ChoiceGroup } from '@/components/ui/choice-button'
import { cn } from '@/lib/utils'

export type SheetPreviewTheme = 'light' | 'dark'
export type SheetPreviewViewport = 'responsive' | 'compact'

export type SheetPreviewGroupProps = {
  children: React.ReactNode
  className?: string
  label?: string
  theme?: SheetPreviewTheme
  viewport?: SheetPreviewViewport
  onThemeChange?: (theme: SheetPreviewTheme) => void
  onViewportChange?: (viewport: SheetPreviewViewport) => void
  showControls?: boolean
}

/** Scoped theme and width controls shared by a row's configured/state previews. */
export function SheetPreviewGroup({
  children,
  className,
  label = 'Preview',
  theme: controlledTheme,
  viewport: controlledViewport,
  onThemeChange,
  onViewportChange,
  showControls = true
}: SheetPreviewGroupProps) {
  const [localTheme, setLocalTheme] = React.useState<SheetPreviewTheme>('light')
  const [localViewport, setLocalViewport] = React.useState<SheetPreviewViewport>('responsive')
  const theme = controlledTheme ?? localTheme
  const viewport = controlledViewport ?? localViewport
  const changeTheme = onThemeChange ?? setLocalTheme
  const changeViewport = onViewportChange ?? setLocalViewport

  return (
    <section aria-label={`${label} appearance`} className={cn('flex min-w-0 flex-col gap-2', className)}>
      {showControls ? (
        <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2'>
          <ChoiceGroup
            aria-label={`${label} theme`}
            value={theme}
            className='gap-1.5'
            onValueChange={(value) => changeTheme(String(value) as SheetPreviewTheme)}
          >
            <ChoiceButton value='light' size='sm' selectedVariant='subtle'>
              Light
            </ChoiceButton>
            <ChoiceButton value='dark' size='sm' selectedVariant='subtle'>
              Dark
            </ChoiceButton>
          </ChoiceGroup>

          <ChoiceGroup
            aria-label={`${label} width`}
            value={viewport}
            className='gap-1.5'
            onValueChange={(value) => changeViewport(String(value) as SheetPreviewViewport)}
          >
            <ChoiceButton value='responsive' size='sm' selectedVariant='subtle'>
              Responsive width
            </ChoiceButton>
            <ChoiceButton value='compact' size='sm' selectedVariant='subtle'>
              Narrow · 360px
            </ChoiceButton>
          </ChoiceGroup>
        </div>
      ) : null}

      <div className='w-full min-w-0 overflow-x-auto rounded-(--radius) border border-border'>
        <div
          data-sheet-preview-frame
          data-preview-theme={theme}
          data-preview-viewport={viewport}
          className={cn(theme === 'dark' && 'dark')}
        >
          <div
            className='min-h-16 bg-background p-3 text-foreground'
            style={{ width: viewport === 'compact' ? '360px' : '100%' }}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
