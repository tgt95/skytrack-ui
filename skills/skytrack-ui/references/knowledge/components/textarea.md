# Textarea

> A multi-line text control for longer messages and notes.

- Last checked against package version: `0.1.6`
- Public export: `skytrack-ui/textarea`
- Implementation: [`src/components/ui/textarea.tsx`](../../../../../src/components/ui/textarea.tsx)
- Showcase demo id: `textarea`
- Closest demo: [`src/demos/textarea.demo.tsx`](../../../../../src/demos/textarea.demo.tsx)
- Reference: [shadcn/ui Textarea](https://ui.shadcn.com/docs/components/base/textarea)

## Usage

Use Textarea for user-authored multi-line notes, descriptions, and messages. Use Input for a
short single-line value. Pair the control with `FieldLabel` and `FieldDescription`; connect a
native label with `htmlFor` and the Textarea's `id`.

```tsx
import { FieldDescription, FieldLabel, FieldRoot } from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'

;<FieldRoot>
  <FieldLabel htmlFor='mission-notes'>Mission notes</FieldLabel>
  <Textarea id='mission-notes' placeholder='Add mission details' />
  <FieldDescription>Share details for the next operator.</FieldDescription>
</FieldRoot>
```

## API

`Textarea` accepts native `textarea` props, including `rows`, `maxLength`, `disabled`,
`required`, `aria-invalid`, and resize controls. It renders a native `<textarea>` with a
minimum height and vertical resize enabled by default. Use `className` to adjust the dimensions
or set `resize-none` when resizing is not appropriate.

## Accessibility

- Give the control an accessible name using a visible label or `aria-label`.
- Set `aria-invalid='true'` when validation fails and associate error text with `aria-describedby`.
- Disabled controls retain native keyboard and form behavior.

## Evidence and limits

- The installed Base UI package does not export a Textarea primitive; this component uses the
  native HTML element and native textarea attributes.
- Source and closest demo are linked above.
