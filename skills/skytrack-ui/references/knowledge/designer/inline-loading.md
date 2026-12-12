# Inline Loading

## Usage

Use Inline Loading for brief work scoped to a control, row, or panel when the rest of the interface remains usable. Examples include saving a form or refreshing a local result. Use Spinner alone when only a compact activity glyph is needed; use Skeleton for pending content and Progress when completion can be measured.

## Behavior

The active state pairs a Spinner with a short ShinyText action label. When work succeeds, show a static check and success label for 1.5 seconds before an optional completion callback. Inactive and error states show no loading indicator. The owning form or nearby alert communicates failures.

Inline Loading describes status; the owning interface controls the operation. Disable the trigger and dependent actions while active, mark the affected region busy, and move the component to the appropriate next state.

## Layout

Place the status next to the action or content region that is waiting. Use one clear indicator for a local operation and avoid stacking unrelated loading messages in the same area.

## Accessibility

The active and finished message is exposed as a polite status update. The Spinner is decorative because the adjacent text carries the status. Set `aria-busy` on the affected region while the operation is active. Keep errors available through the form's validation or an alert after the indicator becomes inactive.

## Content

Describe the action in a short present-progressive phrase, such as “Saving mission…”. Use a concise completion label such as “Mission saved”. Keep the words understandable without relying on the shimmer effect.

## References

- [Carbon Inline Loading guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/inline-loading/guidelines)
