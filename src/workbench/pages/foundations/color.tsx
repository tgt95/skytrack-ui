import { useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import { GridFrame } from '@/workbench/shell/grid-frame'
import { PageHeader } from '@/workbench/shell/page-header'
import { ScreenshotCarousel, SurfaceLayerPreview, type SurfaceView } from './color-specimens'
import {
  DesignerColorAnatomy,
  DesignerColorGuidelinesTab,
  DesignerStatesAndContrast,
  DesignerTelemetryStatusMatrix,
  TokenSwatchTile
} from './color-sections'

type ColorTab = 'overview' | 'guidelines'

const ROLE_SWATCHES = [
  { name: 'primary', label: 'Primary action', className: 'bg-primary text-primary-foreground', subtleClassName: null },
  {
    name: 'success',
    label: 'Success',
    className: 'bg-success text-(--foreground-inverse)',
    subtleClassName: 'bg-success-subtle text-success'
  },
  {
    name: 'warning',
    label: 'Warning',
    className: 'bg-warning text-(--foreground-inverse)',
    subtleClassName: 'bg-warning-subtle text-warning'
  },
  {
    name: 'destructive',
    label: 'Destructive',
    className: 'bg-destructive text-(--foreground-inverse)',
    subtleClassName: 'bg-destructive-subtle text-destructive'
  },
  {
    name: 'info',
    label: 'Information',
    className: 'bg-info text-(--foreground-inverse)',
    subtleClassName: 'bg-info-subtle text-info'
  },
  {
    name: 'favorite',
    label: 'Favorite',
    className: 'bg-favorite text-(--foreground-inverse)',
    subtleClassName: 'bg-favorite-subtle text-favorite'
  }
] as const

const DEFAULT_CHART_TOKENS = Array.from({ length: 5 }, (_, index) => `chart-${index + 1}`)
const EXTENDED_CHART_TOKENS = Array.from({ length: 5 }, (_, index) => `chart-${index + 6}`)

const LIGHT_THEME_STYLE = {
  '--background': 'var(--color-white)',
  '--canvas': 'var(--color-neutral-100)',
  '--foreground': 'var(--color-neutral-950)',
  '--card': 'var(--color-white)',
  '--card-foreground': 'var(--color-neutral-950)',
  '--card-nested': 'color-mix(in oklch, var(--color-neutral-200) 35%, var(--color-white))',
  '--muted': 'var(--color-neutral-200)',
  '--muted-foreground': 'var(--color-neutral-500)',
  '--border': 'var(--color-neutral-200)'
} as CSSProperties

export function ColorPage({ onOpenTokensPage }: { onOpenTokensPage: () => void }) {
  const [activeTab, setActiveTab] = useState<ColorTab>('overview')
  const [surfaceView, setSurfaceView] = useState<SurfaceView>('flat')
  const [panelContainer, setPanelContainer] = useState<HTMLDivElement | null>(null)

  return (
    <div className='font-sans'>
      <PageHeader
        title='Color'
        description='Designer guidance for surface hierarchy, color roles, interaction states, and WCAG contrast across Light and Dark themes.'
      >
        <Tabs
          value={activeTab}
          onValueChange={(value) => {
            if (value === 'overview' || value === 'guidelines') setActiveTab(value)
          }}
          className='gap-0'
        >
          <TabsList variant='line' aria-label='Color sections' className='border-b-0'>
            <TabsTab value='overview'>Overview</TabsTab>
            <TabsTab value='guidelines'>Guidelines</TabsTab>
          </TabsList>
          {panelContainer &&
            createPortal(
              <>
                <TabsPanel value='overview' className='min-w-0 flex-1 outline-none'>
                  <GridFrame>
                    <div className='w-full'>
                      <section
                        className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
                        aria-labelledby='color-intro-heading'
                      >
                        <div className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
                          <header className='max-w-3xl space-y-2'>
                            <h2 id='color-intro-heading' className='h3'>
                              Introduction
                            </h2>
                            <p className='text-base leading-6 text-muted-foreground'>
                              A shared color language keeps flight telemetry, maps, and controls clear across Light and
                              Dark screens.
                            </p>
                          </header>
                          <Button size='sm' variant='outline' onClick={onOpenTokensPage}>
                            Open Tokens
                          </Button>
                        </div>

                        <ScreenshotCarousel />
                      </section>

                      <DesignerColorAnatomy />

                      <section
                        className='w-full space-y-6 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
                        aria-labelledby='color-layering-heading'
                      >
                        <header className='max-w-3xl space-y-2'>
                          <h2 id='color-layering-heading' className='h3'>
                            Surface hierarchy &amp; layering (L0–L3)
                          </h2>
                          <p className='text-base leading-6 text-muted-foreground'>
                            Start on canvas (L0), place primary modules on card (L1), group sub-sections on nested card
                            (L2), and alternate back to card (L3) for deeper groups.
                          </p>
                        </header>

                        <div className='space-y-4'>
                          <ToggleGroup
                            variant='segmented'
                            multiple={false}
                            aria-label='Surface hierarchy view'
                            className='w-fit'
                            value={[surfaceView]}
                            onValueChange={(values) => {
                              const next = values[0] as SurfaceView | undefined
                              if (next) setSurfaceView(next)
                            }}
                          >
                            <Toggle value='flat'>Flat</Toggle>
                            <Toggle value='3d'>3D</Toggle>
                          </ToggleGroup>

                          <div className='grid lg:grid-cols-2'>
                            <section
                              className='space-y-3'
                              aria-label='Light theme surface layers'
                              style={LIGHT_THEME_STYLE}
                            >
                              <div className='h4'>Light theme</div>
                              <SurfaceLayerPreview view={surfaceView} />
                            </section>
                            <section className='space-y-3' aria-label='Dark theme surface layers'>
                              <div className='h4'>Dark theme</div>
                              <div className='dark'>
                                <SurfaceLayerPreview view={surfaceView} />
                              </div>
                            </section>
                          </div>
                        </div>

                        {/* <div className='space-y-3 pt-4'>
                          <div className='text-xs sub-heading'>Interactive UI specimen</div>
                          <SurfaceLayering />
                        </div> */}
                      </section>

                      <section
                        className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
                        aria-labelledby='color-roles-heading'
                      >
                        <header className='max-w-3xl space-y-2'>
                          <div id='color-roles-heading' className='h3'>
                            Color roles
                          </div>
                          <p className='text-base leading-6 text-muted-foreground'>
                            Use primary for main actions and semantic roles for status or saved states. Pair every
                            status hue with an icon or explicit label.
                          </p>
                        </header>
                        <div className='grid gap-2 sm:grid-cols-2 lg:grid-cols-6'>
                          {ROLE_SWATCHES.map((token) => (
                            <div
                              key={token.name}
                              className='relative border border-border bg-card p-2 [--swatch-cut-corner:12px] [clip-path:polygon(0_0,100%_0,100%_calc(100%-var(--swatch-cut-corner)),calc(100%-var(--swatch-cut-corner))_100%,0_100%)]'
                            >
                              <div className='flex flex-col gap-8'>
                                <div className='grid grid-cols-2'>
                                  <div
                                    className={cn(
                                      'flex h-12 items-center justify-center border border-border first:border-r-0 text-xs sub-heading',
                                      token.className
                                    )}
                                  >
                                    Solid
                                  </div>
                                  {token.subtleClassName ? (
                                    <div
                                      className={cn(
                                        'flex h-12 items-center justify-center border border-border text-xs sub-heading',
                                        token.subtleClassName
                                      )}
                                    >
                                      Subtle
                                    </div>
                                  ) : (
                                    <div className='showcase-grid-pattern flex h-12 items-center justify-center border border-dashed border-border text-xs sub-heading'>
                                      N/A
                                    </div>
                                  )}
                                </div>
                                <div className='space-y-1'>
                                  <div className='text-sm font-medium'>{token.label}</div>
                                  <div className='font-mono text-xs text-muted-foreground'>--{token.name}</div>
                                </div>
                              </div>
                              <svg
                                aria-hidden='true'
                                className='pointer-events-none absolute right-0 bottom-0 h-(--swatch-cut-corner) w-(--swatch-cut-corner)'
                                focusable='false'
                                viewBox='0 0 8 8'
                              >
                                <path
                                  d='M0.5 7.5 7.5 0.5'
                                  fill='none'
                                  stroke='var(--border)'
                                  strokeWidth='1'
                                  vectorEffect='non-scaling-stroke'
                                />
                              </svg>
                            </div>
                          ))}
                        </div>
                      </section>

                      <DesignerStatesAndContrast />

                      <DesignerTelemetryStatusMatrix />

                      <section
                        className='w-full space-y-5 border-b border-border/60 px-6 py-10 sm:px-8 sm:py-14'
                        aria-labelledby='color-data-heading'
                      >
                        <header className='max-w-3xl space-y-2'>
                          <h2 id='color-data-heading' className='h3'>
                            Data colors
                          </h2>
                          <p className='text-base leading-6 text-muted-foreground'>
                            Use the 5-series categorical palette by default and extend to 6–10 only when a chart needs
                            more series. Never use chart colors to communicate warning or error states.
                          </p>
                        </header>
                        <div className='space-y-6'>
                          <div className='space-y-3'>
                            <div className='text-xs sub-heading'>Default 5-series palette</div>
                            <div className='grid grid-cols-2 gap-2 sm:grid-cols-5'>
                              {DEFAULT_CHART_TOKENS.map((token) => (
                                <TokenSwatchTile key={token} token={`--${token}`} />
                              ))}
                            </div>
                          </div>
                          <div className='space-y-3'>
                            <div className='text-xs sub-heading'>Extended series (6–10)</div>
                            <div className='grid grid-cols-2 gap-2 sm:grid-cols-5'>
                              {EXTENDED_CHART_TOKENS.map((token) => (
                                <TokenSwatchTile key={token} token={`--${token}`} />
                              ))}
                            </div>
                          </div>
                        </div>
                      </section>
                    </div>
                  </GridFrame>
                </TabsPanel>

                <TabsPanel value='guidelines' className='min-w-0 flex-1 outline-none'>
                  <GridFrame>
                    <DesignerColorGuidelinesTab />
                  </GridFrame>
                </TabsPanel>
              </>,
              panelContainer
            )}
        </Tabs>
      </PageHeader>
      <div ref={setPanelContainer} className='min-w-0 flex-1' />
    </div>
  )
}
