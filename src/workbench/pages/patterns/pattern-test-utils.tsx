import type { ReactNode } from 'react'
import { afterEach } from 'vitest'
import { cleanup, render, type RenderResult } from '@testing-library/react'
import { SidebarProvider } from '@/components/ui/sidebar'
import { PATTERNS, type PatternId } from '@/workbench/pages/patterns/catalog'
import { PatternDemo } from '@/workbench/pages/patterns/demos'
import { PatternSourceContent } from '@/workbench/pages/patterns/content-renderer'
import { PatternsPage } from '@/workbench/pages/patterns/index'
import { PATTERN_PAGE_CONTENT, type PatternPageDraft, type SectionNode } from '@/workbench/pages/patterns/content'

afterEach(cleanup)

export { PATTERNS, PatternDemo, PatternSourceContent, PatternsPage, PATTERN_PAGE_CONTENT }
export type { PatternId, PatternPageDraft, SectionNode }

export function renderWithSidebar(ui: ReactNode): RenderResult {
  if (typeof window.matchMedia !== 'function') {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: (media: string) => ({
        matches: false,
        media,
        onchange: null,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false
      })
    })
  }

  return render(ui, { wrapper: SidebarProvider })
}

export function renderPatternDemo(patternId: PatternId) {
  return renderWithSidebar(
    <>
      <PatternSourceContent page={PATTERN_PAGE_CONTENT[patternId]} />
      <PatternDemo patternId={patternId} />
    </>
  )
}

export function renderPatternPage(query = '', onClearSearch = () => undefined) {
  return renderWithSidebar(<PatternsPage query={query} audience='designer' onClearSearch={onClearSearch} />)
}
