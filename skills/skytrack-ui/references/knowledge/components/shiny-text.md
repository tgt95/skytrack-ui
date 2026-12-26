# Shiny Text

- Last checked against package version: `0.1.9`
- Public export: `skytrack-ui/shiny-text`
- Implementation: [`src/components/ui/shiny-text.tsx`](../../../../../src/components/ui/shiny-text.tsx)
- Showcase demo id: `shiny-text`
- Closest demo: [`src/demos/shiny-text.demo.tsx`](../../../../../src/demos/shiny-text.demo.tsx)

## Purpose

`ShinyText` adds a moving light sheen to short display text. Use it sparingly for a focal phrase or decorative label; keep instructions, data values, and long body copy static and readable.

## API

Import from `skytrack-ui/shiny-text` or `@/components/ui/shiny-text`. Text is provided as children:

```tsx
<ShinyText trigger='hover' shineColor='var(--primary)'>
  Flight planning
</ShinyText>
```

| Prop                 | Type                          | Default        | Description                                                     |
| -------------------- | ----------------------------- | -------------- | --------------------------------------------------------------- |
| `children`           | `ReactNode`                   | required       | Text or inline content receiving the sheen.                     |
| `color`              | `string`                      | `currentColor` | Base text color.                                                |
| `shineColor`         | `string`                      | `var(--muted)` | Highlight color; adapts with the active theme.                  |
| `speed`              | `number`                      | `2`            | Sweep duration in seconds; minimum 0.1.                         |
| `delay`              | `number`                      | `0`            | Delay before the sweep begins, in seconds.                      |
| `shineWidth`         | `number`                      | `40`           | Relative width of the highlight band, clamped to 2–200.         |
| `trigger`            | `'loop' \| 'hover' \| 'view'` | `'loop'`       | Repeat continuously, animate on hover, or animate when visible. |
| `disabled`           | `boolean`                     | `false`        | Render the base text without animation.                         |
| `className`, `style` | standard span props           | —              | Add typography and layout styles.                               |

It renders an inline `<span>` and forwards standard span attributes. Reduced-motion preference disables animation and restores solid text color. The highlight is decorative and does not add a second accessible copy.

## Source

Behavior reference: [React Bits Shiny Text](https://www.reactbits.dev/text-animations/shiny-text). This implementation uses Tailwind utilities for its gradient styling and the Web Animations API for the sweep.

## Demo variants

| Variant | What it shows |
| --- | --- |
| `Loop` | Repeating sheen |
| `On hover` | Sheen triggered by pointer hover |
| `On view` | Sheen triggered when visible |
