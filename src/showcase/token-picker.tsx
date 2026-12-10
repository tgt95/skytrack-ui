import { useState, type ReactNode } from 'react'
import {
  ArrowClockwiseIcon,
  ArrowLeftIcon,
  CaretRightIcon,
  CheckCircleIcon,
  CheckIcon,
  CopyIcon,
  InfoIcon,
  WarningCircleIcon
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { focusRing } from '@/lib/focus-ring'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardHeading, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { PageBreadcrumbs } from './app/page-breadcrumbs'
import { PageHeader } from './app/page-header'
import { ShowcaseGridFrame } from './app/showcase-grid-frame'

type TokenScope = 'Shared (Web + Android)' | 'Web only' | 'Tailwind utility'

type TokenRecommendation = {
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

type PickerOption = {
  id: string
  label: string
  hint: string
  nextQuestionId?: string
  results?: TokenRecommendation[]
}

type PickerQuestion = {
  id: string
  prompt: string
  options: PickerOption[]
}

const QUESTIONS: Record<string, PickerQuestion> = {
  root: {
    id: 'root',
    prompt: 'What is the token used for?',
    options: [
      {
        id: 'text-icon',
        label: 'Text & Icon',
        hint: 'Headings, body copy, muted captions, icons, links, or status text.',
        nextQuestionId: 'text-icon-kind'
      },
      {
        id: 'surface',
        label: 'Background or surface',
        hint: 'Page canvas, cards, nested sub-panels, hover/active states, or status fills.',
        nextQuestionId: 'surface-kind'
      },
      {
        id: 'border',
        label: 'Border & focus ring',
        hint: 'Dividers, card frames, input strokes, high-contrast boundaries, or focus outlines.',
        nextQuestionId: 'border-kind'
      },
      {
        id: 'shadow',
        label: 'Elevation & shadow',
        hint: 'Resting card lift, popovers, dialogs, or flat surface layering.',
        nextQuestionId: 'shadow-kind'
      },
      {
        id: 'chart',
        label: 'Chart or data visualisation',
        hint: 'Categorical series, gridlines, and axis labels.',
        results: [
          {
            id: 'chart-series',
            title: 'Categorical chart series (1–10)',
            cssVar: '--chart-1 .. --chart-10',
            utility: 'var(--chart-1) .. var(--chart-10)',
            scope: 'Web only',
            summary:
              'Five hue families (blue, orange, teal, purple, pink) in two shades tuned for light and dark surfaces.',
            pairWith: 'stroke="var(--border)" for gridlines and text-muted-foreground for axis labels.',
            dont: 'Never use --chart-* to encode success, warning, or error status; keep data categories separate from functional status.',
            preview: () => (
              <div className='flex items-center gap-1.5'>
                {['--chart-1', '--chart-2', '--chart-3', '--chart-4', '--chart-5'].map((token) => (
                  <span
                    key={token}
                    className='h-6 w-7 border border-border'
                    style={{ backgroundColor: `var(${token})` }}
                    title={token}
                  />
                ))}
              </div>
            )
          }
        ]
      },
      {
        id: 'other',
        label: 'Other (Radius, Typography, Theme)',
        hint: 'Corner radius, heading/mono fonts, or toggling dark mode.',
        nextQuestionId: 'other-kind'
      }
    ]
  },

  'text-icon-kind': {
    id: 'text-icon-kind',
    prompt: 'What role does the text or icon play?',
    options: [
      {
        id: 'text-primary-content',
        label: 'Default content (headings, body, primary icons)',
        hint: 'High-contrast foreground on page, card, or nested subtle surfaces.',
        results: [
          {
            id: 'foreground',
            title: 'Primary text & icon',
            cssVar: '--foreground',
            utility: 'text-foreground',
            scope: 'Shared (Web + Android)',
            summary: 'Highest-contrast neutral text and icon color across page and card backgrounds.',
            swatchClass: 'bg-foreground',
            dont: 'Do not use on solid brand or solid status fills; use text-primary-foreground or text-foreground-inverse instead.',
            preview: () => (
              <div className='flex items-center gap-2 text-sm font-medium text-foreground'>
                <CheckCircleIcon aria-hidden='true' className='size-4' />
                <span>Preflight telemetry ready</span>
              </div>
            )
          }
        ]
      },
      {
        id: 'text-secondary-content',
        label: 'Secondary, helper, or placeholder text & icon',
        hint: 'Descriptions, timestamps, table headers, or subdued metadata.',
        results: [
          {
            id: 'muted-foreground',
            title: 'Muted text & icon',
            cssVar: '--muted-foreground',
            utility: 'text-muted-foreground',
            scope: 'Shared (Web + Android)',
            summary: 'Secondary text and icon color (>= 4.5:1 on background, card, muted, and card-nested).',
            swatchClass: 'bg-muted-foreground',
            dont: 'Never use for primary actions or critical safety alerts that require maximum contrast.',
            preview: () => (
              <div className='flex items-center gap-2 text-xs text-muted-foreground'>
                <InfoIcon aria-hidden='true' className='size-4' />
                <span>Last synced 4 min ago · 24 waypoints</span>
              </div>
            )
          }
        ]
      },
      {
        id: 'text-on-colored',
        label: 'Text or icon sitting on a solid filled surface',
        hint: 'Inside a primary button, secondary chip, or solid status badge.',
        results: [
          {
            id: 'primary-foreground',
            title: 'On primary brand fill',
            cssVar: '--primary-foreground',
            utility: 'text-primary-foreground',
            scope: 'Shared (Web + Android)',
            summary: 'Paired text and icon color on bg-primary.',
            swatchClass: 'bg-primary-foreground',
            pairWith: 'bg-primary'
          },
          {
            id: 'secondary-foreground',
            title: 'On secondary or nested card surface',
            cssVar: '--secondary-foreground / --card-nested-foreground',
            utility: 'text-secondary-foreground / text-card-nested-foreground',
            scope: 'Shared (Web + Android)',
            summary: 'Paired foreground for bg-secondary chips/buttons and bg-card-nested L2 panels.',
            swatchClass: 'bg-secondary-foreground'
          },
          {
            id: 'foreground-inverse',
            title: 'On solid status fills',
            cssVar: '--foreground-inverse',
            utility: 'text-foreground-inverse',
            scope: 'Web only',
            summary: 'High-contrast inverse foreground used on bg-success, bg-warning, bg-destructive, and bg-info.',
            swatchClass: 'bg-foreground-inverse'
          }
        ]
      },
      {
        id: 'text-status',
        label: 'Semantic status or favorited state',
        hint: 'Success, warning, error/destructive, info, or starred indicator.',
        results: [
          {
            id: 'status-text-set',
            title: 'Semantic status text & icon tokens',
            cssVar: '--success / --warning / --destructive / --info / --favorite',
            utility: 'text-success | text-warning | text-destructive | text-info | text-favorite',
            scope: 'Shared (Web + Android)',
            summary:
              'All five status colors pass WCAG AA (>= 4.5:1) on white, canvas, dark card, and their matching bg-*-subtle surface.',
            pairWith:
              'Pair with bg-success-subtle, bg-warning-subtle, bg-destructive-subtle, bg-info-subtle, or bg-favorite-subtle.',
            dont: 'Never substitute raw palette classes like text-amber-600 or text-emerald-500, and reserve --favorite for starred states only.',
            preview: () => (
              <div className='flex flex-wrap items-center gap-3 text-xs font-medium'>
                <span className='inline-flex items-center gap-1 text-success'>
                  <CheckCircleIcon aria-hidden='true' className='size-4' /> Ready
                </span>
                <span className='inline-flex items-center gap-1 text-warning'>
                  <WarningCircleIcon aria-hidden='true' className='size-4' /> Low wind margin
                </span>
                <span className='inline-flex items-center gap-1 text-destructive'>
                  <WarningCircleIcon aria-hidden='true' className='size-4' /> Link lost
                </span>
                <span className='inline-flex items-center gap-1 text-info'>
                  <InfoIcon aria-hidden='true' className='size-4' /> Telemetry
                </span>
              </div>
            )
          }
        ]
      },
      {
        id: 'text-brand',
        label: 'Brand accent text, link, or active icon',
        hint: 'Inline links, active icons, or brand highlights.',
        results: [
          {
            id: 'primary-text',
            title: 'Brand accent text & icon',
            cssVar: '--primary',
            utility: 'text-primary',
            scope: 'Shared (Web + Android)',
            summary: 'Primary SkyTrack violet tuned for contrast on light and dark surfaces.',
            swatchClass: 'bg-primary',
            dont: 'Keep brand color separate from semantic success/warning/error states.'
          }
        ]
      }
    ]
  },

  'surface-kind': {
    id: 'surface-kind',
    prompt: 'Which surface or interaction layer are you styling?',
    options: [
      {
        id: 'surface-layout',
        label: 'Page canvas, card, or nested container (L0–L3)',
        hint: 'Building multi-level layouts without adding visual clutter.',
        results: [
          {
            id: 'canvas',
            title: 'L0 · Outer page canvas',
            cssVar: '--canvas',
            utility: 'bg-canvas',
            scope: 'Web only',
            summary: 'Subtle gray backdrop (#f5f5f5 Light, #202020 Dark) so L1 cards stand out cleanly.',
            swatchClass: 'bg-canvas',
            dont: 'Do not use bg-muted as page canvas; in Dark mode --muted is lighter than --card.'
          },
          {
            id: 'card',
            title: 'L1 & L3 · Primary card / alternating deep group',
            cssVar: '--card',
            utility: 'bg-card',
            scope: 'Shared (Web + Android)',
            summary: 'Primary module surface (#ffffff Light, #262626 Dark). Flip back to bg-card at L3 inside L2.',
            swatchClass: 'bg-card',
            pairWith: 'text-card-foreground + border border-border'
          },
          {
            id: 'card-nested',
            title: 'L2 · Nested group inside a Card',
            cssVar: '--card-nested',
            utility: 'bg-card-nested',
            scope: 'Web only',
            summary: 'Intermediate surface step between --card and --secondary (#fafafa Light, #303030 Dark).',
            swatchClass: 'bg-card-nested',
            pairWith: 'text-card-nested-foreground + border border-border',
            dont: 'Avoid opaque bg-muted for L2 containers in Dark mode if they hold bg-secondary buttons or chips.'
          },
          {
            id: 'popover',
            title: 'Floating menu, select popup, or popover',
            cssVar: '--popover',
            utility: 'bg-popover',
            scope: 'Shared (Web + Android)',
            summary: 'Surface for overlays rendered in a portal above page content.',
            swatchClass: 'bg-popover',
            pairWith: 'text-popover-foreground + border border-border + shadow-md'
          }
        ]
      },
      {
        id: 'surface-interaction',
        label: 'Interactive hover, pressed, or selected state',
        hint: 'List items, menu rows, sidebar items, or ghost buttons.',
        results: [
          {
            id: 'accent',
            title: 'Interactive hover, focus & selected highlight',
            cssVar: '--accent',
            utility: 'hover:bg-accent | bg-accent',
            scope: 'Shared (Web + Android)',
            summary:
              'Foreground-tinted alpha overlay (7% Light, 10% Dark) that stays visible on canvas, background, card, card-nested, and muted.',
            swatchClass: 'bg-accent',
            pairWith: 'text-accent-foreground',
            dont: 'Do not apply extra opacity modifiers like bg-accent/50; --accent is already translucent.'
          },
          {
            id: 'sidebar-accent',
            title: 'Sidebar item hover & active',
            cssVar: '--sidebar-accent',
            utility: 'hover:bg-sidebar-accent',
            scope: 'Web only',
            summary:
              'Alpha mix from --sidebar-foreground so sidebar items stay visible on both bg-sidebar and bg-card.',
            swatchClass: 'bg-sidebar-accent',
            pairWith: 'text-sidebar-accent-foreground'
          }
        ]
      },
      {
        id: 'surface-control',
        label: 'Button, chip, track, or table header fill',
        hint: 'Primary CTA, secondary chip, slider track, or skeleton.',
        results: [
          {
            id: 'primary',
            title: 'Primary action fill',
            cssVar: '--primary',
            utility: 'bg-primary',
            scope: 'Shared (Web + Android)',
            summary: 'Highest-emphasis interactive surface for the primary action in a decision surface.',
            swatchClass: 'bg-primary',
            pairWith: 'text-primary-foreground'
          },
          {
            id: 'secondary',
            title: 'Secondary action, tag chip, or active pill',
            cssVar: '--secondary',
            utility: 'bg-secondary',
            scope: 'Shared (Web + Android)',
            summary: 'Quiet filled control surface (ComboboxChip, secondary Button, active tab pill).',
            swatchClass: 'bg-secondary',
            pairWith: 'text-secondary-foreground'
          },
          {
            id: 'muted',
            title: 'Subdued track, table header, or skeleton',
            cssVar: '--muted',
            utility: 'bg-muted',
            scope: 'Shared (Web + Android)',
            summary: 'Non-elevated neutral fill for Slider/Progress/Meter tracks and DataTable <thead>.',
            swatchClass: 'bg-muted',
            pairWith: 'text-muted-foreground'
          }
        ]
      },
      {
        id: 'surface-status',
        label: 'Semantic status fill (strong vs subtle)',
        hint: 'Inline alert banner, status pill, or destructive confirmation.',
        results: [
          {
            id: 'status-subtle-surfaces',
            title: 'Subtle status banner / tag surfaces',
            cssVar: '--success-subtle / --warning-subtle / --info-subtle / --destructive-subtle / --favorite-subtle',
            utility:
              'bg-success-subtle | bg-warning-subtle | bg-info-subtle | bg-destructive-subtle | bg-favorite-subtle',
            scope: 'Web only',
            summary:
              'Low-emphasis tinted surfaces (7% Light, 10% Dark over --card) tuned so matching status text passes >= 4.5:1.',
            pairWith: 'text-success / text-warning / text-info / text-destructive / text-favorite',
            preview: () => (
              <div className='flex flex-col gap-2'>
                <div className='flex flex-wrap gap-1.5'>
                  <Badge status='success' variant='subtle' count='Ready' />
                  <Badge status='warning' variant='subtle' count='Caution' />
                  <Badge status='error' variant='subtle' count='Error' />
                  <Badge status='info' variant='subtle' count='Info' />
                </div>
                <Alert variant='success' className='bg-success-subtle border-success/40'>
                  <CheckCircleIcon aria-hidden='true' className='size-4' />
                  <AlertTitle>Flight plan validated</AlertTitle>
                  <AlertDescription>Uses bg-success-subtle paired with text-success icon.</AlertDescription>
                </Alert>
              </div>
            )
          },
          {
            id: 'status-solid-surfaces',
            title: 'Solid high-emphasis status fills',
            cssVar: '--destructive / --success / --warning / --info / --favorite',
            utility: 'bg-destructive | bg-success | bg-warning | bg-info | bg-favorite',
            scope: 'Shared (Web + Android)',
            summary: 'Solid fills for destructive buttons and high-priority status badges.',
            pairWith: 'text-foreground-inverse'
          }
        ]
      }
    ]
  },

  'border-kind': {
    id: 'border-kind',
    prompt: 'What kind of boundary or outline do you need?',
    options: [
      {
        id: 'border-default',
        label: 'Standard card, divider, or table border',
        hint: 'Subtle structural 1px separation.',
        results: [
          {
            id: 'border',
            title: 'Default hairline border',
            cssVar: '--border',
            utility: 'border-border',
            scope: 'Shared (Web + Android)',
            summary: 'Low-contrast structural stroke for Card, Dialog, Table rows, and Separator.',
            swatchClass: 'bg-border'
          }
        ]
      },
      {
        id: 'border-strong-opt',
        label: 'High-contrast boundary (>= 3:1 WCAG 1.4.11)',
        hint: 'Selected containers, standalone outlined controls, or stronger dividers.',
        results: [
          {
            id: 'border-strong',
            title: 'Strong border',
            cssVar: '--border-strong',
            utility: 'border-border-strong',
            scope: 'Web only',
            summary: 'High-contrast neutral border (>= 3:1 against light and dark card surfaces).',
            swatchClass: 'bg-border-strong',
            dont: 'Use --border for ordinary dense tables so the grid does not feel visually noisy.'
          }
        ]
      },
      {
        id: 'border-input-opt',
        label: 'Form input or control border',
        hint: 'Text fields, selects, checkboxes, radios, or switches.',
        results: [
          {
            id: 'input',
            title: 'Form input border',
            cssVar: '--input',
            utility: 'border-input',
            scope: 'Shared (Web + Android)',
            summary: 'Dedicated control border for Input, Field, SelectTrigger, Switch, and Radio.',
            swatchClass: 'bg-input',
            preview: () => <Input size='sm' aria-label='Sample input border' defaultValue='border-input' readOnly />
          }
        ]
      },
      {
        id: 'border-focus-opt',
        label: 'Keyboard focus outline / ring',
        hint: 'Accessible focus indicator for interactive elements.',
        results: [
          {
            id: 'ring',
            title: 'Focus ring',
            cssVar: '--ring',
            utility: 'ring-ring / outline-ring/50',
            scope: 'Shared (Web + Android)',
            summary: 'Applied via shared focusRing helper on interactive controls.',
            swatchClass: 'bg-ring'
          }
        ]
      }
    ]
  },

  'shadow-kind': {
    id: 'shadow-kind',
    prompt: 'What elevation level does the element sit at?',
    options: [
      {
        id: 'elevation-flat',
        label: 'Flat container or nested group (preferred)',
        hint: 'Standard cards, sub-panels, and page sections.',
        results: [
          {
            id: 'elevation-flat-rec',
            title: 'Surface step + 1px border (plus optional shadow-xs)',
            cssVar: '--card / --card-nested + --border',
            utility: 'bg-card border border-border shadow-xs',
            scope: 'Tailwind utility',
            summary:
              'SkyTrack relies on surface contrast and 1px borders first; Card adds only a subtle resting shadow-xs.',
            preview: () => (
              <Card size='sm' className='shadow-xs'>
                <CardHeader>
                  <CardHeading>
                    <CardTitle as='h4'>Resting Card</CardTitle>
                  </CardHeading>
                  <CardDescription>border-border + shadow-xs</CardDescription>
                </CardHeader>
              </Card>
            )
          }
        ]
      },
      {
        id: 'elevation-overlay',
        label: 'Floating popover, dropdown menu, or tooltip',
        hint: 'Transient portal layer above the page.',
        results: [
          {
            id: 'elevation-popover-rec',
            title: 'Popover / menu elevation',
            cssVar: '--popover + --border',
            utility: 'bg-popover border border-border shadow-md',
            scope: 'Tailwind utility',
            summary:
              'Uses Tailwind shadow-md paired with bg-popover and border-border; no custom shadow variable is needed.'
          }
        ]
      },
      {
        id: 'elevation-modal',
        label: 'Modal dialog, alert dialog, or drawer',
        hint: 'Top-most blocking layer over a backdrop.',
        results: [
          {
            id: 'elevation-modal-rec',
            title: 'Modal elevation',
            cssVar: '--background + --border',
            utility: 'bg-background border border-border shadow-lg',
            scope: 'Tailwind utility',
            summary: 'Uses Tailwind shadow-lg paired with a backdrop scrim.'
          }
        ]
      }
    ]
  },

  'other-kind': {
    id: 'other-kind',
    prompt: 'Which non-color token do you need?',
    options: [
      {
        id: 'other-radius',
        label: 'Corner radius',
        hint: 'Buttons, inputs, cards, dialogs, or chart marks.',
        results: [
          {
            id: 'radius',
            title: '2px component radius',
            cssVar: '--radius',
            utility: 'rounded-(--radius) (or rounded-sm / rounded-md)',
            scope: 'Shared (Web + Android)',
            summary: 'All Tailwind radius-2xs..3xl utilities map to --radius (2px).',
            dont: 'Use rounded-none (0px) for chart bars/areas and rounded-full only for genuinely circular avatars, radios, and status dots.'
          }
        ]
      },
      {
        id: 'other-type',
        label: 'Typography roles & monospace',
        hint: 'Display headings, eyebrow labels, or telemetry codes.',
        results: [
          {
            id: 'typography',
            title: 'Heading, sub-heading, and mono roles',
            cssVar: '--font-heading / --font-sans / --font-mono',
            utility: '.h1–.h6 / .sub-heading / <code>',
            scope: 'Web only',
            summary:
              'Headings use Host Grotesk Variable; body and .sub-heading use IBM Plex Sans; <code> and <pre> use IBM Plex Mono.',
            dont: 'In consumer apps using skytrack-ui/styles.css, prefer <code> or <pre> over class="font-mono".'
          }
        ]
      },
      {
        id: 'other-theme',
        label: 'Switching Light and Dark theme',
        hint: 'Activating .dark tokens in an app.',
        results: [
          {
            id: 'dark-mode',
            title: 'Class-based dark variant',
            cssVar: '.dark',
            utility: 'document.documentElement.classList.toggle("dark", isDark)',
            scope: 'Web only',
            summary: 'Add class="dark" on <html> or any ancestor container to swap the entire token set.'
          }
        ]
      }
    ]
  }
}

function CopyTokenPill({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type='button'
      onClick={handleCopy}
      aria-label={`Copy ${label}: ${value}`}
      className={cn(
        'inline-flex cursor-pointer items-center gap-1.5 rounded-(--radius) border border-border bg-card-nested px-2 py-1 font-mono text-xs text-foreground transition-colors',
        'hover:bg-accent',
        focusRing
      )}
    >
      <span className='text-muted-foreground'>{label}:</span>
      <span>{value}</span>
      {copied ? (
        <CheckIcon aria-hidden='true' className='size-3.5 text-success' />
      ) : (
        <CopyIcon aria-hidden='true' className='size-3.5 text-muted-foreground' />
      )}
    </button>
  )
}

function ThemeSwatchPair({ swatchClass }: { swatchClass: string }) {
  return (
    <div className='grid grid-cols-2 gap-2'>
      {(['light', 'dark'] as const).map((theme) => (
        <div
          key={theme}
          className={cn(
            theme === 'dark' && 'dark',
            'flex items-center gap-2 rounded-(--radius) border border-border bg-card px-2.5 py-2 text-card-foreground'
          )}
        >
          <span
            aria-hidden='true'
            className={cn('size-5 shrink-0 rounded-(--radius) border border-border', swatchClass)}
          />
          <span className='text-xs capitalize text-muted-foreground'>{theme}</span>
        </div>
      ))}
    </div>
  )
}

type HistoryStep = {
  questionId: string
  questionPrompt: string
  optionLabel: string
}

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

      <ShowcaseGridFrame>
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
      </ShowcaseGridFrame>
    </div>
  )
}
