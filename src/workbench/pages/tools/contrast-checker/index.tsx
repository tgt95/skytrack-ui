import { useMemo, useState } from 'react'
import { ArrowsLeftRightIcon, CheckIcon, MoonIcon, SunIcon, WarningIcon, XIcon } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardHeading, CardTitle, CardToolbar } from '@/components/ui/card'
import { FieldLabel, FieldRoot } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup } from '@/components/ui/toggle-group'
import { normalizeHexColor } from '@/lib/color/color'
import { cn } from '@/lib/utils'
import { GridFrame } from '@/workbench/shell/grid-frame'
import { PageBreadcrumbs } from '@/workbench/shell/page-breadcrumbs'
import { PageHeader } from '@/workbench/shell/page-header'
import { contrastRatio, evaluateWcag, NEUTRAL_STEPS, SKYTRACK_TOKEN_SWATCHES } from './wcag'

type ThemeMode = 'light' | 'dark'

type ColorSlot = {
  hex: string
  token: string | null
}

function resolveTokenHex(tokenName: string, mode: ThemeMode): string | null {
  const found = SKYTRACK_TOKEN_SWATCHES.find((item) => item.token === tokenName)
  return found ? found[mode] : null
}

function StatusPill({ pass, label, threshold }: { pass: boolean; label: string; threshold: string }) {
  return (
    <div className='flex items-center justify-between gap-3 rounded-(--radius) border border-border bg-card-nested px-3 py-2.5'>
      <div>
        <div className='text-sm font-medium text-foreground'>{label}</div>
        <div className='text-xs text-muted-foreground'>{threshold}</div>
      </div>
      <Badge variant='subtle' status={pass ? 'success' : 'error'} className='gap-1'>
        {pass ? <CheckIcon aria-hidden='true' className='size-3' /> : <XIcon aria-hidden='true' className='size-3' />}
        {pass ? 'PASS' : 'FAIL'}
      </Badge>
    </div>
  )
}

export function ContrastChecker({ onBackToTools }: { onBackToTools: () => void }) {
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark')
  const [bgSlot, setBgSlot] = useState<ColorSlot>({ hex: '#262626', token: '--card' })
  const [fgSlot, setFgSlot] = useState<ColorSlot>({ hex: '#D4D4D4', token: '--muted-foreground' })
  const [bgInput, setBgInput] = useState('#262626')
  const [fgInput, setFgInput] = useState('#D4D4D4')

  const handleThemeChange = (next: ThemeMode) => {
    setThemeMode(next)
    if (bgSlot.token) {
      const nextHex = resolveTokenHex(bgSlot.token, next)
      if (nextHex) {
        setBgSlot({ hex: nextHex, token: bgSlot.token })
        setBgInput(nextHex)
      }
    }
    if (fgSlot.token) {
      const nextHex = resolveTokenHex(fgSlot.token, next)
      if (nextHex) {
        setFgSlot({ hex: nextHex, token: fgSlot.token })
        setFgInput(nextHex)
      }
    }
  }

  const updateSlot = (which: 'bg' | 'fg', hex: string, token: string | null = null) => {
    const normalized = normalizeHexColor(hex)
    if (which === 'bg') {
      setBgInput(hex)
      if (normalized) setBgSlot({ hex: normalized, token })
    } else {
      setFgInput(hex)
      if (normalized) setFgSlot({ hex: normalized, token })
    }
  }

  const swapColors = () => {
    setBgSlot(fgSlot)
    setFgSlot(bgSlot)
    setBgInput(fgSlot.hex)
    setFgInput(bgSlot.hex)
  }

  const evaluation = useMemo(() => evaluateWcag(bgSlot.hex, fgSlot.hex), [bgSlot.hex, fgSlot.hex])

  const neutralRatings = useMemo(
    () =>
      NEUTRAL_STEPS.map((item) => {
        const ratio = contrastRatio(bgSlot.hex, item.hex) ?? 1
        return {
          ...item,
          ratio,
          level: ratio >= 4.5 ? 'small' : ratio >= 3.0 ? 'large' : 'fail'
        } as const
      }),
    [bgSlot.hex]
  )

  return (
    <>
      <PageHeader
        top={
          <PageBreadcrumbs
            items={[{ label: 'Tools', href: '/tools', onClick: onBackToTools }, { label: 'Contrast checker' }]}
          />
        }
        title='Contrast checker'
        description='Check WCAG 2.1 AA/AAA ratios across SkyTrack tokens, Neutral steps, and custom hex pairs.'
      />
      <GridFrame>
        <div className='mx-auto w-full max-w-7xl space-y-8 px-6 py-8 sm:px-8'>
          <div className='flex flex-wrap items-center justify-between gap-3'>
            <div className='flex flex-wrap items-center gap-2'>
              <Button
                variant='outline'
                size='sm'
                onClick={() => {
                  const bg = resolveTokenHex('--card', themeMode) ?? '#262626'
                  const fg = resolveTokenHex('--foreground', themeMode) ?? '#FAFAFA'
                  updateSlot('bg', bg, '--card')
                  updateSlot('fg', fg, '--foreground')
                }}
              >
                Card + Text
              </Button>
              <Button
                variant='outline'
                size='sm'
                onClick={() => {
                  const bg = resolveTokenHex('--primary', themeMode) ?? '#AC9CFF'
                  const fg = resolveTokenHex('--primary-foreground', themeMode) ?? '#0A0A0A'
                  updateSlot('bg', bg, '--primary')
                  updateSlot('fg', fg, '--primary-foreground')
                }}
              >
                Primary CTA
              </Button>
              <Button
                variant='outline'
                size='sm'
                onClick={() => {
                  updateSlot('bg', '#0A0A0A', null)
                  updateSlot('fg', '#737373', null)
                }}
              >
                950 + 500 (3:1)
              </Button>
            </div>

            <div className='flex items-center gap-2'>
              <Button variant='outline' size='sm' onClick={swapColors}>
                <ArrowsLeftRightIcon aria-hidden='true' />
                Swap
              </Button>
              <ToggleGroup
                variant='segmented'
                size='icon-sm'
                multiple={false}
                aria-label='Token theme mode'
                value={[themeMode]}
                onValueChange={(values) => {
                  const next = values[0] as ThemeMode | undefined
                  if (next) handleThemeChange(next)
                }}
              >
                <Toggle value='light' aria-label='Light tokens'>
                  <SunIcon aria-hidden='true' />
                </Toggle>
                <Toggle value='dark' aria-label='Dark tokens'>
                  <MoonIcon aria-hidden='true' />
                </Toggle>
              </ToggleGroup>
            </div>
          </div>

          <div className='grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]'>
            <Card>
              <CardHeader className='border-b border-border pb-3'>
                <CardHeading>
                  <CardTitle size='h4' role='heading' aria-level={3}>
                    Color pair
                  </CardTitle>
                  <CardToolbar>
                    <Badge variant='outline' count={themeMode.toUpperCase()} />
                  </CardToolbar>
                </CardHeading>
              </CardHeader>
              <CardContent className='space-y-6 pt-5'>
                <div className='grid gap-4 sm:grid-cols-2'>
                  <FieldRoot>
                    <FieldLabel>Background (Color 1)</FieldLabel>
                    <div className='flex items-center gap-2'>
                      <input
                        type='color'
                        aria-label='Background color picker'
                        value={bgSlot.hex}
                        onChange={(event) => updateSlot('bg', event.target.value, null)}
                        className='h-9 w-11 shrink-0 cursor-pointer rounded-(--radius) border border-input bg-transparent p-0.5'
                      />
                      <Input
                        value={bgInput}
                        aria-label='Background hex'
                        onChange={(event) => updateSlot('bg', event.target.value, null)}
                        className='font-mono text-xs'
                      />
                    </div>
                    {bgSlot.token && <p className='text-xs text-muted-foreground'>Token: {bgSlot.token}</p>}
                  </FieldRoot>

                  <FieldRoot>
                    <FieldLabel>Foreground / Border (Color 2)</FieldLabel>
                    <div className='flex items-center gap-2'>
                      <input
                        type='color'
                        aria-label='Foreground color picker'
                        value={fgSlot.hex}
                        onChange={(event) => updateSlot('fg', event.target.value, null)}
                        className='h-9 w-11 shrink-0 cursor-pointer rounded-(--radius) border border-input bg-transparent p-0.5'
                      />
                      <Input
                        value={fgInput}
                        aria-label='Foreground hex'
                        onChange={(event) => updateSlot('fg', event.target.value, null)}
                        className='font-mono text-xs'
                      />
                    </div>
                    {fgSlot.token && <p className='text-xs text-muted-foreground'>Token: {fgSlot.token}</p>}
                  </FieldRoot>
                </div>

                <div className='space-y-2'>
                  <div className='text-xs font-medium text-muted-foreground'>Pick Background token ({themeMode})</div>
                  <div className='flex flex-wrap gap-1.5'>
                    {SKYTRACK_TOKEN_SWATCHES.filter((item) => item.role === 'surface' || item.role === 'accent').map(
                      (item) => (
                        <button
                          key={`bg-${item.token}`}
                          type='button'
                          onClick={() => updateSlot('bg', item[themeMode], item.token)}
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-(--radius) border px-2 py-1 font-mono text-xs transition-colors',
                            bgSlot.token === item.token
                              ? 'border-primary bg-accent text-foreground'
                              : 'border-border bg-card-nested text-muted-foreground hover:text-foreground'
                          )}
                        >
                          <span
                            aria-hidden='true'
                            className='size-3 rounded-(--radius) border border-border'
                            style={{ backgroundColor: item[themeMode] }}
                          />
                          {item.token}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className='space-y-2'>
                  <div className='text-xs font-medium text-muted-foreground'>
                    Pick Foreground / Border token ({themeMode})
                  </div>
                  <div className='flex flex-wrap gap-1.5'>
                    {SKYTRACK_TOKEN_SWATCHES.filter((item) => item.role !== 'surface').map((item) => (
                      <button
                        key={`fg-${item.token}`}
                        type='button'
                        onClick={() => updateSlot('fg', item[themeMode], item.token)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-(--radius) border px-2 py-1 font-mono text-xs transition-colors',
                          fgSlot.token === item.token
                            ? 'border-primary bg-accent text-foreground'
                            : 'border-border bg-card-nested text-muted-foreground hover:text-foreground'
                        )}
                      >
                        <span
                          aria-hidden='true'
                          className='size-3 rounded-(--radius) border border-border'
                          style={{ backgroundColor: item[themeMode] }}
                        />
                        {item.token}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className='border-b border-border pb-3'>
                <CardHeading>
                  <CardTitle size='h4' role='heading' aria-level={3}>
                    WCAG 2.1 result
                  </CardTitle>
                  <CardToolbar>
                    <span className='font-mono text-xl font-semibold text-foreground'>
                      {evaluation ? `${evaluation.ratio.toFixed(2)} : 1` : '—'}
                    </span>
                  </CardToolbar>
                </CardHeading>
              </CardHeader>
              <CardContent className='space-y-4 pt-5'>
                {evaluation && (
                  <div className='grid gap-2.5 sm:grid-cols-2'>
                    <StatusPill pass={evaluation.aaNormal} label='Small text (AA)' threshold='>= 4.5:1 (< 24px)' />
                    <StatusPill pass={evaluation.aaaNormal} label='Small text (AAA)' threshold='>= 7.0:1 (< 24px)' />
                    <StatusPill pass={evaluation.aaLarge} label='Large text (AA)' threshold='>= 3.0:1 (>= 24px)' />
                    <StatusPill pass={evaluation.uiComponent} label='Borders & UI' threshold='>= 3.0:1 (icon / ring)' />
                  </div>
                )}

                <div
                  className='space-y-3 rounded-(--radius) border p-5'
                  style={{ backgroundColor: bgSlot.hex, color: fgSlot.hex, borderColor: fgSlot.hex }}
                >
                  <div className='text-2xl font-medium tracking-tight heading'>Large heading specimen (24px)</div>
                  <p className='text-sm leading-5'>
                    Body copy specimen (14px): telemetry alerts and mission status remain legible across Light and Dark
                    themes.
                  </p>
                  <div className='inline-flex items-center gap-2 rounded-(--radius) border px-3 py-1.5 text-xs font-medium'>
                    <CheckIcon aria-hidden='true' className='size-3.5' />
                    <span>UI boundary &amp; icon (3:1)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className='border-b border-border pb-3'>
              <CardHeading>
                <CardTitle size='h4' role='heading' aria-level={3}>
                  Neutral 12-step compatibility against {bgSlot.token ?? bgSlot.hex}
                </CardTitle>
                <CardToolbar>
                  <span className='text-xs text-muted-foreground'>Click any step to set Foreground</span>
                </CardToolbar>
              </CardHeading>
            </CardHeader>
            <CardContent className='pt-5'>
              <div className='grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6'>
                {neutralRatings.map((item) => (
                  <button
                    key={item.step}
                    type='button'
                    onClick={() => updateSlot('fg', item.hex, null)}
                    className={cn(
                      'flex flex-col justify-between gap-2 rounded-(--radius) border p-3 text-left transition-colors hover:border-primary',
                      fgSlot.hex === item.hex && !fgSlot.token
                        ? 'border-primary bg-accent/40'
                        : 'border-border bg-card-nested'
                    )}
                  >
                    <div className='flex items-center justify-between gap-2'>
                      <span className='inline-flex items-center gap-1.5 text-xs font-medium text-foreground'>
                        <span
                          aria-hidden='true'
                          className='size-3.5 rounded-(--radius) border border-border'
                          style={{ backgroundColor: item.hex }}
                        />
                        {item.step}
                      </span>
                      <span className='font-mono text-xs text-muted-foreground'>{item.ratio.toFixed(1)}:1</span>
                    </div>
                    <Badge
                      variant='subtle'
                      status={item.level === 'small' ? 'success' : item.level === 'large' ? 'warning' : 'error'}
                      className='gap-1'
                    >
                      {item.level === 'small' ? (
                        <CheckIcon aria-hidden='true' className='size-3' />
                      ) : item.level === 'large' ? (
                        <WarningIcon aria-hidden='true' className='size-3' />
                      ) : (
                        <XIcon aria-hidden='true' className='size-3' />
                      )}
                      {item.level === 'small' ? 'SMALL TEXT' : item.level === 'large' ? 'LARGE / UI' : 'FAIL'}
                    </Badge>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </GridFrame>
    </>
  )
}
