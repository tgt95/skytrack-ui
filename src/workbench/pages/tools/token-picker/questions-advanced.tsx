import { CheckCircleIcon } from '@phosphor-icons/react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Card, CardDescription, CardHeader, CardHeading, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import type { PickerQuestion } from '@/workbench/pages/tools/token-picker/types'

export const ADVANCED_QUESTIONS: Record<string, PickerQuestion> = {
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
                    <CardTitle size='h4'>Resting Card</CardTitle>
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
