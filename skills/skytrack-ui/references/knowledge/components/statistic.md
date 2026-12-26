# Statistic

> Highlighted metrics with units, formatting, number animation and countdown.

- Last checked against package version: `0.1.9`
- Public export: `skytrack-ui/statistic`
- Implementation and public types: [statistic.tsx](../../../../../src/components/ui/statistic.tsx). The manifest declares `dist-lib/components/ui/statistic.d.ts`; it has not been built or verified in this source task.
- Showcase demo id: `statistic`
- Closest demo: [statistic.demo.tsx](../../../../../src/demos/statistic.demo.tsx)

## Overview

Use one Statistic for one named, highlighted metric. Native definition-list semantics pair its label and value without heading semantics.

```tsx
import { Statistic, StatisticLabel, StatisticValue } from 'skytrack-ui/statistic'

;<Statistic size='default'>
  <StatisticLabel>Active users</StatisticLabel>
  <StatisticValue value={112893} trailing={<span>users</span>} />
</Statistic>
```

**Live demo variant:** `Sizes`

## Usage

Use Statistic to emphasize a metric, Data List for equally weighted record attributes, Data Table to compare records, and Chart for relationships. Compose a Card outside Statistic when a surface is needed. There is no built-in border/background.

**Live demo variant:** `Slots and formatting`

## Anatomy

Statistic renders dl, StatisticLabel dt and StatisticValue dd. StatisticCountdown replaces Value in the same position. Put Label before Value or Countdown. Native attributes and refs are forwarded. Leading/trailing slots and Value description accept block-flow JSX. Description is below the complete value row.

**Live demo variant:** `Orientations`

## Variants & states

- Root size sm/default/lg/xl (default default) maps to actual h5/h4/h3/h2 classes, including heading family/weight/tracking/responsive sizes. Label is always 14px. Mobile value sizes are 20/20/24/30px; desktop lg breakpoint sizes are 20/24/30/36px. Equal sm/default mobile size is intentional.
- Orientation vertical/horizontal defaults to vertical. Horizontal wraps in narrow space; typography is identical across orientations.
- Value numbers format using Intl.NumberFormat; locale defaults to en-US. formatOptions passes Intl options. Strings remain exact, including leading zeroes and large integer strings. Null/undefined/nonfinite numbers display an em dash; zero is valid. formatter returns ReactNode; explicit children override value/formatter.
- Label/Value leading and trailing accept JSX. Unit slots default to 14px; nested JSX can style itself. Value description is muted 14px below the row.
- loading uses Skeleton, hides the number, sets aria-busy, and preserves label/description.

**Live demo variant:** `Loading and empty`

## Accessibility

There are no heading elements or passive tab stops. Interactive slot content needs an accessible name. animated is opt-in; duration defaults to 800ms. Reduced motion skips interpolation; a mid-animation preference change settles immediately. Updates are not live-announced every frame. Countdown uses a timer region with aria-live off; announce completion separately when useful, as in the demo.

**Live demo variant:** `Animated number`

## API & examples

All four parts and public types are named root/subpath exports. Root owns size/orientation. Value accepts value, locale, formatOptions, formatter, loading, animated and duration plus slots/native props. Finite numbers animate from zero on mount and from the last displayed value on updates. Retarget/unmount cancels the previous animation; strings never interpolate.

StatisticCountdown accepts target as epoch milliseconds or Date; format is HH:mm:ss (default) or DD HH:mm:ss. onTick receives remaining milliseconds; onFinish fires once for that target at zero. Every tick derives remaining time from Date.now, so delayed callbacks do not accumulate drift. New targets restart; invalid targets show an em dash without callbacks; past targets finish at zero. Server/initial client markup shows an em dash until the clock effect starts. It shares Value sizing, slots/loading/description but does not interpolate countdown digits.

**Live demo variant:** `Countdown`

## Evidence and limits

Reference: [Ant Design Statistic](https://ant.design/components/statistic/). This is a SkyTrack compound API, not an Ant wrapper. Source tests cover formatting, slots, heading classes, loading, motion/cancellation and countdown drift/retargeting/cleanup. Tests do not prove computed CSS/layout. Build/packed consumer verification is deferred; browser results belong in task evidence.
