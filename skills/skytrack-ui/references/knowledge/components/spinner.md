# Spinner

## Purpose

`Spinner` is a compact indeterminate activity indicator for work whose progress cannot be measured. It is a visual status primitive, not a progress meter or a page-loading pattern.

## API

Import `Spinner` and `SpinnerProps` from `skytrack-ui/spinner` or locally from `@/components/ui/spinner`.

`Spinner` accepts the standard Phosphor `CircleNotchIcon` SVG props. The default size is 16px (`size-4`); override its dimensions with `className`. The default `role` is `status` and the default `aria-label` is `Loading`. Pass a specific accessible name for known work, such as `aria-label="Saving mission"`.

Use [`InlineLoading`](inline-loading.md) when a local operation needs a visible status label and completion lifecycle. `Spinner` remains the compact icon primitive.

```tsx
<Spinner aria-label="Loading missions" />

<Button disabled>
  <Spinner aria-hidden="true" role="presentation" />
  Saving
</Button>
```

Set `aria-hidden="true"` and `role="presentation"` when visible text already communicates the state. Put `aria-busy="true"` on the affected region and let the owning operation remove it when work completes. The spinner itself does not announce completion.

The icon uses `text-current`, rotates with `animate-spin`, and disables rotation under `prefers-reduced-motion`. Use Progress for measurable progress and Skeleton for content-shaped placeholders. Keep loading scope local where the rest of the page remains usable.

## Evidence

- Package/version: `0.1.6`.
- Source: [`src/components/ui/spinner.tsx`](../../../../../src/components/ui/spinner.tsx).
- Demo: [`src/demos/spinner.demo.tsx`](../../../../../src/demos/spinner.demo.tsx).
- Reference: [shadcn Spinner](https://ui.shadcn.com/docs/components/base/spinner).
