# Progress Indicator

> A non-interactive-by-default ordered list of completed, current, and upcoming steps in a linear task.

- Last checked against package version: `0.1.5`
- Public subpath: `skytrack-ui/progress-indicator`
- Implementation and source types: [`src/components/ui/progress-indicator.tsx`](../../../../../src/components/ui/progress-indicator.tsx)
- Showcase demo: [`src/demos/progress-indicator.demo.tsx`](../../../../../src/demos/progress-indicator.demo.tsx)
- Official reference: [Carbon Progress indicator guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/progress-indicator/guidelines)

## Usage

Use Progress Indicator to orient people in a linear task with three or more steps. It is distinct from `Progress`, which communicates completion of an operation, and from `Meter`, which compares a current value with a known range. This component does not advance the workflow; the form or task flow owns navigation and validation.

**Live demo variant:** `HORIZONTAL`

```tsx
import { ProgressStepIndicator } from 'skytrack-ui/progress-indicator'

;<ProgressStepIndicator
  aria-label='Workspace setup'
  currentStep={1}
  steps={[
    { label: 'Workspace', description: 'Choose a team workspace.' },
    { label: 'Flight plan', description: 'Add sample route details.' },
    { label: 'Review' }
  ]}
/>
```

## Anatomy

### Composition Tree

```text
<ProgressStepIndicator
  steps={[
    { label: 'Step 1', status: 'complete' },
    { label: 'Step 2', status: 'current' },
    { label: 'Step 3', status: 'upcoming' }
  ]}
  currentStep={1}
  orientation='horizontal|vertical'
/>
(Internally renders semantic <ol> list with <li> step items and status markers)
```

## Types and states

- `orientation`: `horizontal` or `vertical` (used when `variant='default'`).
- `variant`: `'default'` (stacked markers + descriptions) or `'inline'` (compact stage bar with numbered badges, active bottom underline, and `h-px w-6` connectors).
- `currentStep`: zero-based current position; earlier steps default to `complete`, the current one to `current`, and later ones to `upcoming`.
- Per-step `status`: optionally set `complete`, `current`, `upcoming`, `error`, or `disabled` to represent validation and availability states.
- `optional`: adds an “Optional” label beside the step title (`variant='default'`).
- `description`: concise helper information for a step (`variant='default'`).
- `onStepChange`: optional callback `(index: number) => void` making `variant='inline'` steps interactive buttons (disabled steps stay non-clickable).

Steps remain informational when `onStepChange` is omitted. Do not use status treatment alone to imply navigation without passing `onStepChange`.

**Live demo variants:** `VERTICAL WITH ERROR`, `INLINE STAGE BAR`

## Accessibility

The component renders an ordered list. The current item exposes `aria-current='step'`; disabled items expose `aria-disabled`. Status is conveyed in text to assistive technology as well as by the marker. Give the list an `aria-label` that names the task.

## API

`ProgressStepIndicator` accepts standard ordered-list props plus `steps`, `currentStep`, `orientation`, `alignment`, `variant` (`ProgressIndicatorVariant`: `'default' | 'inline'`), and `onStepChange`. `ProgressIndicatorStep` contains `label`, optional `description`, `optional`, and optional `status`. The root barrel and component subpath both expose it as `ProgressStepIndicator` to avoid colliding with the progress bar's nested `ProgressIndicator` part.

## Evidence and limits

- Source, types, demo, and export subpath are in this workspace package (`src/components/ui/progress-indicator.tsx`, `src/demos/progress-indicator.demo.tsx`, `src/lib/index.ts`).
- Interactive step clicking is supported via `onStepChange` on `variant='inline'`; `variant='default'` remains informational unless the owning form/flow manages navigation externally.
