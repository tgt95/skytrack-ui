import { useMemo, useState } from 'react'
import 'skytrack-ui/styles.css'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@/components/ui/sidebar'
import { PATTERNS, type PatternDefinition, type PatternId } from './catalog'
import { PatternDemo } from './demos'
import { PatternSourceContent } from './content-renderer'
import { PATTERN_PAGE_CONTENT, type ContentBlock, type PatternPageDraft, type SectionNode } from './page-content'
import { ShowcaseGridFrame } from '../app/showcase-grid-frame'
import { PageHeader } from '../app/page-header'

type Audience = 'designer' | 'developer'

type PatternsPageProps = {
  query: string
  audience: Audience
  onClearSearch: () => void
}

function blockSearchText(block: ContentBlock): string {
  switch (block.type) {
    case 'prose':
      return block.text
    case 'list':
      return block.items.join(' ')
    case 'table':
      return [...block.columns, ...block.rows.flat()].join(' ')
    case 'variants':
      return block.items
        .flatMap((item) => [item.title, item.whenToUse, item.whenNotToUse, ...(item.body ?? [])])
        .join(' ')
    case 'callout':
      return block.text
    case 'media-ref':
      return `${block.label} ${block.altIntent ?? ''}`
    case 'related':
      return block.items.map((item) => item.label).join(' ')
  }
}

function sectionSearchText(sections: SectionNode[]): string {
  return sections
    .flatMap((section) => [
      section.heading,
      ...section.blocks.map(blockSearchText),
      sectionSearchText(section.children ?? [])
    ])
    .join(' ')
}

function pageSearchText(page: PatternPageDraft): string {
  return [
    page.title,
    page.summary,
    sectionSearchText(page.sections),
    ...page.demos.flatMap((demo) => [
      demo.title,
      demo.scenario,
      demo.teaching.meaning,
      demo.teaching.decision,
      demo.teaching.consider
    ]),
    ...(page.notes ?? []).filter((note) => note.kind !== 'implementation').map((note) => note.text)
  ].join(' ')
}

function PatternNavigation({
  patterns,
  selectedPatternId,
  onSelect
}: {
  patterns: PatternDefinition[]
  selectedPatternId: PatternId | undefined
  onSelect: (id: PatternId) => void
}) {
  return (
    <nav aria-label='Pattern catalog navigation' className='space-y-5'>
      {(['Core', 'Community'] as const).map((group) => {
        const groupPatterns = patterns.filter((pattern) => pattern.group === group)
        if (!groupPatterns.length) return null
        return (
          <SidebarGroup key={group}>
            <SidebarGroupLabel size='default'>{group} patterns</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {groupPatterns.map((pattern) => (
                  <SidebarMenuItem key={pattern.id}>
                    <SidebarMenuButton
                      size='default'
                      isActive={pattern.id === selectedPatternId}
                      onClick={() => onSelect(pattern.id)}
                      className='h-auto min-h-10 py-2'
                    >
                      <span className='min-w-0 flex-1 whitespace-normal'>{pattern.title}</span>
                      {group === 'Core' && pattern.sourceStatus !== 'Universal' && (
                        <Badge count='Local' variant='outline' className='shrink-0 rounded-(--radius)' />
                      )}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )
      })}
    </nav>
  )
}

function SourceStatusBadge({ pattern }: { pattern: PatternDefinition }) {
  return <Badge count={pattern.sourceStatus} variant='outline' className='rounded-(--radius)' />
}

export function PatternsPage({ query, audience, onClearSearch }: PatternsPageProps) {
  const [selectedPatternId, setSelectedPatternId] = useState<PatternId>('common-actions')
  const normalizedQuery = query.trim().toLowerCase()

  const visiblePatterns = useMemo(() => {
    const queryTerms = normalizedQuery.split(/[^a-z0-9]+/).filter(Boolean)
    return PATTERNS.filter((pattern) => {
      const pageContent = PATTERN_PAGE_CONTENT[pattern.id]
      const searchableText = [
        pattern.title,
        pattern.group,
        pattern.sourceStatus,
        pageContent ? pageSearchText(pageContent) : pattern.summary,
        ...pattern.components
      ]
        .join(' ')
        .toLowerCase()
      const searchableTerms = searchableText.split(/[^a-z0-9]+/).filter(Boolean)
      return queryTerms.every((term) => searchableTerms.includes(term))
    })
  }, [normalizedQuery])

  const selectedPattern = visiblePatterns.find((pattern) => pattern.id === selectedPatternId) ?? visiblePatterns[0]
  const selectPattern = (id: PatternId) => {
    setSelectedPatternId(id)
  }

  return (
    <div className='flex min-h-0 min-w-0 flex-1'>
      <Sidebar
        data-showcase-sidebar
        collapsible='offcanvas'
        className='bg-card'
        gapClassName='h-[calc(100svh-3.5rem)]'
        containerClassName='top-14 h-[calc(100svh-3.5rem)]'
      >
        <SidebarContent>
          <PatternNavigation
            patterns={visiblePatterns}
            selectedPatternId={selectedPattern?.id}
            onSelect={selectPattern}
          />
        </SidebarContent>
      </Sidebar>

      <div className='flex min-w-0 flex-1 flex-col overflow-y-auto'>
        <PageHeader
          title='Design patterns'
          description={
            <span className='block max-w-3xl'>
              Each pattern explains the user need, the decision the team must make, and the result in a concrete
              example. Use the guidance to choose a fitting approach; demo controls update sample state only.
            </span>
          }
        />
        <ShowcaseGridFrame>
          <main className='min-w-0 flex-1'>
            <div className='mx-auto max-w-7xl space-y-8 px-6 py-10 sm:px-8'>
              {query.trim() ? (
                <p role='status' aria-live='polite' className='text-muted-foreground'>
                  Shared search: <span className='text-(--foreground)'>{query}</span> · {visiblePatterns.length}{' '}
                  matching patterns
                </p>
              ) : null}
              {!visiblePatterns.length ? (
                <section role='status' className='space-y-3 border-y border-border py-6'>
                  <div className='space-y-1'>
                    <h3 className='h5 text-foreground'>No patterns match</h3>
                    <p className='text-muted-foreground'>Clear the shared search or try another term.</p>
                  </div>
                  <Button type='button' variant='outline' onClick={onClearSearch}>
                    Clear search
                  </Button>
                </section>
              ) : selectedPattern ? (
                <article className='min-w-0 space-y-8' aria-labelledby='selected-pattern-title'>
                  <header className='space-y-2'>
                    <div className='flex flex-wrap items-center gap-3'>
                      <h2 id='selected-pattern-title' className='h3'>
                        {selectedPattern.title}
                      </h2>
                      <SourceStatusBadge pattern={selectedPattern} />
                    </div>
                    <div className='max-w-3xl'>
                      <p className='text-muted-foreground'>{PATTERN_PAGE_CONTENT[selectedPattern.id].summary}</p>
                    </div>
                  </header>

                  <PatternSourceContent page={PATTERN_PAGE_CONTENT[selectedPattern.id]} />

                  {audience === 'developer' && (
                    <section className='min-w-0 space-y-3 border-y border-border py-5'>
                      <h3 className='h5 text-foreground'>SkyTrack UI implementation notes</h3>
                      <div className='min-w-0 space-y-2'>
                        <ul className='list-disc space-y-2 ps-5 text-muted-foreground'>
                          {selectedPattern.implementationGuidance.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        <p className='text-muted-foreground'>Compose with: {selectedPattern.components.join(' · ')}</p>
                      </div>
                    </section>
                  )}

                  <PatternDemo patternId={selectedPattern.id} />
                </article>
              ) : null}
            </div>
          </main>
        </ShowcaseGridFrame>
      </div>
    </div>
  )
}
