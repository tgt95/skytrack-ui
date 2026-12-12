# Skeleton

## Usage

Use Skeleton while content is pending when the approximate content shape helps preserve layout
and set expectations. Use Progress when people need to understand completion of an operation.

## Behavior

Skeleton communicates that content is pending. Replace it with the resolved content when
available; avoid leaving placeholder shapes visible after loading completes.

## Layout

Match the size and grouping of the placeholders to the content that will replace them. Avoid
shifting surrounding content when the real content arrives.

## Accessibility

Keep placeholder shapes decorative; mark the containing region busy and provide one accessible
loading label for the region. Do not expose each shape as a separate announcement.

## Content

Skeletons contain no text. Put a concise loading label on the busy region when the loading state
needs to be announced.
