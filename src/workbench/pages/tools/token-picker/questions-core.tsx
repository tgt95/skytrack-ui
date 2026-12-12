import { CheckCircleIcon, InfoIcon, WarningCircleIcon } from '@phosphor-icons/react'
import type { PickerQuestion } from '@/workbench/pages/tools/token-picker/types'

export const CORE_QUESTIONS: Record<string, PickerQuestion> = {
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
  }
}
