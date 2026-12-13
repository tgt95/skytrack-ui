import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import { GridFrame } from '@/workbench/shell/grid-frame'
import { PageHeader } from '@/workbench/shell/page-header'
import { TokenBrowserTool } from '@/workbench/pages/tools/token-browser'
import type { FoundationTokensTab } from '@/workbench/shell/registry'
import { HowTokensWork } from './how-tokens-work'
import { firstFamily, RadiusScale, THEME_TOKENS, TOKEN_GROUPS, TokenTable, TypeScaleTable } from './tokens-shared'

export function TokensPage({
  activeTab,
  onSelectTab,
  onOpenColorPage,
  onOpenTokenPicker
}: {
  activeTab: FoundationTokensTab
  onSelectTab: (tab: FoundationTokensTab) => void
  onOpenColorPage: () => void
  onOpenTokenPicker: () => void
}) {
  const [panelContainer, setPanelContainer] = useState<HTMLDivElement | null>(null)

  return (
    <>
      <PageHeader
        title='Tokens'
        description='Designer-first token dictionary: understand how roles are named, verify Light and Dark values, and look up where each token belongs.'
      >
        <Tabs
          value={activeTab}
          onValueChange={(value) => value && onSelectTab(value as FoundationTokensTab)}
          className='gap-0'
        >
          <TabsList variant='line' aria-label='Token sections' className='border-b-0'>
            <TabsTab value='overview'>Overview</TabsTab>
            <TabsTab value='all-tokens'>All tokens</TabsTab>
          </TabsList>
          {panelContainer &&
            createPortal(
              <>
                <TabsPanel value='overview' className='min-w-0 flex-1 outline-none'>
                  <GridFrame>
                    <div className='mx-auto w-full max-w-7xl'>
                      <HowTokensWork onOpenColorPage={onOpenColorPage} onOpenTokenPicker={onOpenTokenPicker} />

                      {TOKEN_GROUPS.map((group) => (
                        <section
                          key={group.id}
                          className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
                          aria-labelledby={`tokens-${group.id}-heading`}
                        >
                          <div>
                            <h2 id={`tokens-${group.id}-heading`} className='h3'>
                              {group.title}
                            </h2>
                            <p className='mt-2 max-w-3xl text-base text-muted-foreground'>{group.description}</p>
                          </div>
                          <TokenTable tokens={group.tokens} />
                        </section>
                      ))}

                      <section
                        className='w-full space-y-6 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
                        aria-labelledby='tokens-shape-type-heading'
                      >
                        <div>
                          <h2 id='tokens-shape-type-heading' className='h3'>
                            Shape &amp; type tokens
                          </h2>
                          <p className='mt-2 max-w-3xl text-base text-muted-foreground'>
                            Fixed corner radius and font families shared across every Light and Dark surface.
                          </p>
                        </div>

                        <div className='grid gap-4 md:grid-cols-4'>
                          <div className='flex flex-col justify-between border border-border bg-card p-5'>
                            <div className='text-xs sub-heading'>Corner radius (--radius)</div>
                            <div className='pt-4'>
                              <RadiusScale />
                            </div>
                          </div>
                          <div className='flex flex-col justify-between border border-border bg-card p-5'>
                            <div className='text-xs sub-heading'>Heading (--font-heading)</div>
                            <div className='pt-6 text-2xl heading'>
                              {firstFamily(THEME_TOKENS['--font-heading'], 'Host Grotesk Variable')}
                            </div>
                          </div>
                          <div className='flex flex-col justify-between border border-border bg-card p-5'>
                            <div className='text-xs sub-heading'>Body (--font-sans)</div>
                            <div className='pt-6 text-2xl'>
                              {firstFamily(THEME_TOKENS['--font-sans'], 'IBM Plex Sans')}
                            </div>
                          </div>
                          <div className='flex flex-col justify-between border border-border bg-card p-5'>
                            <div className='text-xs sub-heading'>Mono (--font-mono)</div>
                            <code className='pt-6 text-2xl'>
                              {firstFamily(THEME_TOKENS['--font-mono'], 'IBM Plex Mono')}
                            </code>
                          </div>
                        </div>

                        <TypeScaleTable />
                      </section>
                    </div>
                  </GridFrame>
                </TabsPanel>
                <TabsPanel value='all-tokens' className='min-w-0 flex-1 outline-none'>
                  <TokenBrowserTool embedded onOpenTokenPicker={onOpenTokenPicker} />
                </TabsPanel>
              </>,
              panelContainer
            )}
        </Tabs>
      </PageHeader>
      <div ref={setPanelContainer} className='min-w-0 flex-1' />
    </>
  )
}
