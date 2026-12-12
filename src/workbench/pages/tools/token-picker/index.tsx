import { useState } from 'react'
import { ArrowClockwiseIcon, ArrowLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { focusRing } from '@/lib/focus-ring'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { PageBreadcrumbs } from '@/workbench/shell/page-breadcrumbs'
import { PageHeader } from '@/workbench/shell/page-header'
import { GridFrame } from '@/workbench/shell/grid-frame'
import { ADVANCED_QUESTIONS } from '@/workbench/pages/tools/token-picker/questions-advanced'
import { CORE_QUESTIONS } from '@/workbench/pages/tools/token-picker/questions-core'
import { CopyTokenPill, ThemeSwatchPair } from '@/workbench/pages/tools/token-picker/recommendation-preview'
import type {
  HistoryStep,
  PickerOption,
  PickerQuestion,
  TokenRecommendation
} from '@/workbench/pages/tools/token-picker/types'

const QUESTIONS: Record<string, PickerQuestion> = { ...CORE_QUESTIONS, ...ADVANCED_QUESTIONS }

/**
 * Guided token decision tree inspired by Atlassian's Token Picker so designers and developers
 * can locate the exact SkyTrack UI token, utility class, pairing rule, and live Light/Dark preview.
 */
export function TokenPicker({ onBackToTools }: { onBackToTools?: () => void }) {
  const [history, setHistory] = useState<HistoryStep[]>([])
  const [currentQuestionId, setCurrentQuestionId] = useState<string>('root')
  const [results, setResults] = useState<TokenRecommendation[] | null>(null)

  const currentQuestion = QUESTIONS[currentQuestionId]

  function chooseOption(option: PickerOption) {
    const nextStep: HistoryStep = {
      questionId: currentQuestion.id,
      questionPrompt: currentQuestion.prompt,
      optionLabel: option.label
    }
    setHistory((prev) => [...prev, nextStep])

    if (option.results) {
      setResults(option.results)
    } else if (option.nextQuestionId) {
      setCurrentQuestionId(option.nextQuestionId)
      setResults(null)
    }
  }

  function jumpToStep(index: number) {
    const target = history[index]
    setHistory((prev) => prev.slice(0, index))
    setCurrentQuestionId(target.questionId)
    setResults(null)
  }

  function resetPicker() {
    setHistory([])
    setCurrentQuestionId('root')
    setResults(null)
  }

  return (
    <div className='flex w-full min-w-0 flex-col'>
      <PageHeader
        top={
          <PageBreadcrumbs
            items={[{ label: 'Tools', href: '/tools', onClick: onBackToTools }, { label: 'Token picker' }]}
          />
        }
        title='Token picker'
        description='Answer what the color, surface, border, or elevation is used for to pick the matching SkyTrack UI token and pairing rule.'
        bottom={
          <div className='flex items-center gap-2'>
            <Button
              variant='secondary'
              size='sm'
              onClick={resetPicker}
              disabled={history.length === 0 && results == null}
            >
              <ArrowClockwiseIcon aria-hidden='true' /> Reset
            </Button>
          </div>
        }
      />

      <GridFrame>
        <div className='mx-auto flex w-full max-w-7xl flex-col gap-8 px-8 py-10'>
          <Card size='lg'>
            <CardContent className='grid gap-8 md:grid-cols-[24rem_minmax(0,1fr)]'>
              {/* Left column: Decision trail */}
              <div className='flex flex-col gap-3'>
                <div className='text-xs sub-heading'>Decision path</div>

                {history.map((step, index) => (
                  <button
                    key={`${step.questionId}-${index}`}
                    type='button'
                    onClick={() => jumpToStep(index)}
                    className={cn(
                      'flex w-full cursor-pointer flex-col gap-1 rounded-(--radius) border border-border bg-card-nested p-3 text-left transition-colors',
                      'hover:bg-accent',
                      focusRing
                    )}
                  >
                    <span className='text-sm text-muted-foreground'>{step.questionPrompt}</span>
                    <span className='text-base font-medium text-foreground'>{step.optionLabel}</span>
                  </button>
                ))}

                {results == null ? (
                  <div className='rounded-(--radius) bg-primary p-3.5 text-base font-medium text-primary-foreground'>
                    {currentQuestion.prompt}
                  </div>
                ) : (
                  <div className='rounded-(--radius) border border-success/40 bg-success-subtle p-3.5 text-sm font-medium text-success'>
                    Recommended token{results.length > 1 ? 's' : ''} ready
                  </div>
                )}
              </div>

              {/* Right column: Selectable options or recommended tokens */}
              <div className='flex min-w-0 flex-col gap-4 border-t border-border pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8'>
                {results == null ? (
                  <>
                    <div className='text-xs sub-heading'>Select an answer</div>
                    <div className='flex flex-col gap-2.5'>
                      {currentQuestion.options.map((option) => (
                        <button
                          key={option.id}
                          type='button'
                          onClick={() => chooseOption(option)}
                          className={cn(
                            'flex w-full cursor-pointer items-center justify-between gap-4 rounded-(--radius) border border-border bg-card px-4 py-3 text-left transition-colors',
                            'hover:border-border-strong hover:bg-card-nested',
                            focusRing
                          )}
                        >
                          <div className='flex min-w-0 flex-col gap-0.5'>
                            <span className='text-base font-medium text-foreground'>{option.label}</span>
                            <span className='text-sm text-muted-foreground'>{option.hint}</span>
                          </div>
                          <CaretRightIcon aria-hidden='true' className='size-4 shrink-0 text-muted-foreground' />
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className='flex flex-col gap-5'>
                    <div className='flex items-center justify-between gap-2'>
                      <span className='text-xs sub-heading'>Recommended token{results.length > 1 ? 's' : ''}</span>
                      <Button variant='ghost' size='sm' onClick={() => jumpToStep(Math.max(history.length - 1, 0))}>
                        <ArrowLeftIcon aria-hidden='true' /> Change answer
                      </Button>
                    </div>

                    {results.map((rec) => (
                      <div
                        key={rec.id}
                        className='flex flex-col gap-4 rounded-(--radius) border border-border bg-card-nested p-4 text-card-nested-foreground'
                      >
                        <div className='flex flex-wrap items-center justify-between gap-2'>
                          <h2 className='text-base font-medium text-foreground'>{rec.title}</h2>
                          <Badge variant={rec.scope === 'Shared (Web + Android)' ? 'subtle' : 'outline'}>
                            {rec.scope}
                          </Badge>
                        </div>

                        <p className='text-sm text-muted-foreground'>{rec.summary}</p>

                        <div className='flex flex-wrap gap-2'>
                          <CopyTokenPill label='Tailwind' value={rec.utility} />
                          <CopyTokenPill label='CSS var' value={rec.cssVar} />
                        </div>

                        {rec.swatchClass && <ThemeSwatchPair swatchClass={rec.swatchClass} />}

                        {rec.preview && (
                          <div className='grid gap-2 sm:grid-cols-2'>
                            {(['light', 'dark'] as const).map((theme) => (
                              <div
                                key={theme}
                                className={cn(
                                  theme === 'dark' && 'dark',
                                  'flex flex-col gap-2 rounded-(--radius) border border-border bg-canvas p-3 text-foreground'
                                )}
                              >
                                <span className='text-[11px] sub-heading'>{theme} preview</span>
                                {rec.preview?.(theme)}
                              </div>
                            ))}
                          </div>
                        )}

                        {(rec.pairWith || rec.dont) && (
                          <>
                            <Separator />
                            <div className='flex flex-col gap-1.5 text-xs'>
                              {rec.pairWith && (
                                <p className='text-foreground'>
                                  <strong className='font-medium'>Pair with:</strong>{' '}
                                  <span className='text-muted-foreground'>{rec.pairWith}</span>
                                </p>
                              )}
                              {rec.dont && (
                                <p className='text-foreground'>
                                  <strong className='font-medium'>Avoid:</strong>{' '}
                                  <span className='text-muted-foreground'>{rec.dont}</span>
                                </p>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </GridFrame>
    </div>
  )
}
