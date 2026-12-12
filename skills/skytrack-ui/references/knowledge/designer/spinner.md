# Spinner

## Usage

Use Spinner to show that an operation is active when its completion time or amount cannot be measured. Place it beside the control, row, or region that is waiting. Use Progress when measurable completion is available and Skeleton when the expected content shape is known.

Choose [Inline Loading](inline-loading.md) when a brief local operation needs a visible status label and a completion state. Spinner stays a compact activity glyph.

## Behavior

Spinner rotates continuously unless the user requests reduced motion. It has no interaction or completion behavior of its own; the owning operation controls when it appears and disappears.

## Layout

The default size is 16px. Set `className` to size the icon for its context. Keep the indicator close to the affected control or content and avoid showing multiple spinners for the same operation.

## Accessibility

The default icon exposes `role="status"` and the accessible label “Loading.” Set a more specific `aria-label` such as “Saving mission” when the operation is known. When the spinner is decorative beside visible status text, hide it from assistive technology with `aria-hidden="true"` and `role="presentation"`. Mark the affected region `aria-busy="true"` while it is loading.

## Content

Use a short, specific status label where possible. Do not use a spinner to imply a percentage, progress amount, or guaranteed completion time.

## References

- [shadcn Spinner](https://ui.shadcn.com/docs/components/base/spinner)
