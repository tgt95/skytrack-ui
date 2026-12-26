# Skeleton

> A decorative placeholder that echoes the shape of content while it loads.

- Last checked against package version: `0.1.6`
- Public export: `skytrack-ui/skeleton`
- Implementation: [`src/components/ui/skeleton.tsx`](../../../../../src/components/ui/skeleton.tsx)
- Showcase demo id: `skeleton`
- Closest demo: [`src/demos/skeleton.demo.tsx`](../../../../../src/demos/skeleton.demo.tsx)
- Reference: [shadcn/ui Skeleton](https://ui.shadcn.com/docs/components/base/skeleton)

## Usage

Use Skeleton to preserve the rough layout of pending content. Match the expected content's
shape and dimensions, and replace it with the loaded content when available. Keep the skeleton
decorative and expose loading state on its containing region.

```tsx
import { Skeleton } from '@/components/ui/skeleton'

;<section role='status' aria-label='Loading mission details' aria-busy='true'>
  <Skeleton className='mb-2 h-4 w-2/3' />
  <Skeleton className='h-4 w-full' />
</section>
```

## API

`Skeleton` accepts native `div` props. `className` controls width, height, and shape. Its
default treatment uses the muted surface token, the 2px radius token, and a pulse animation.

## Accessibility

- Skeleton itself is hidden from the accessibility tree because it contains no user-facing
  information.
- Mark the containing region `aria-busy='true'` while it is loading and give the region a
  useful accessible name or status message.
- Avoid adding a live region to each placeholder; expose one loading announcement per region.

## Evidence and limits

- Reference API: [shadcn/ui Skeleton](https://ui.shadcn.com/docs/components/base/skeleton).
- Source and closest demo are linked above.
