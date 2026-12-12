# Inline Loading

## Purpose

`InlineLoading` communicates the status of a brief, local operation such as saving a form or refreshing a table row. It combines a compact Spinner with a short ShinyText label while active, then shows a static completion mark and label. It does not manage the operation itself.

## API

Import `InlineLoading`, `InlineLoadingProps`, and `InlineLoadingStatus` from `skytrack-ui/inline-loading` or locally from `@/components/ui/inline-loading`.

```tsx
<InlineLoading label='Saving mission…' />

<InlineLoading
  status={status}
  label='Saving mission…'
  successLabel='Mission saved'
  onSuccess={() => continueAfterSave()}
/>
```

`status` is `inactive`, `active`, `finished`, or `error` and defaults to `active`. `label` defaults to `Loading`; use a short description of the action. `successLabel` defaults to `Complete`. `onSuccess` is optional and runs 1.5 seconds after entering `finished`; without it, the finished state stays visible until the owner changes status. The callback timer is canceled when status changes or the component unmounts.

## State behavior

- **Active:** announces the short status label through a polite status region and renders a decorative Spinner beside ShinyText.
- **Finished:** renders a static success icon and `successLabel`; success text does not shimmer.
- **Inactive:** renders no indicator.
- **Error:** renders no indicator. Show an error message through the owning form or a nearby alert.

The component reports status but does not start work, disable controls, set `aria-busy` on an affected region, or own error handling. The caller should disable the triggering and dependent actions while active, mark the affected region busy, and set the next status when the operation completes or fails.

## Evidence

- Package/version: `0.1.6`.
- Source: [`src/components/ui/inline-loading.tsx`](../../../../../src/components/ui/inline-loading.tsx).
- Dependencies: [`Spinner`](spinner.md) and [`ShinyText`](shiny-text.md).
- Demo: [`src/demos/spinner.demo.tsx`](../../../../../src/demos/spinner.demo.tsx).
- Reference: [Carbon Inline Loading guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/inline-loading/guidelines).
