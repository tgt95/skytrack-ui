# Scrambled Text

- Last checked against package version: `0.1.9`
- Public export: `skytrack-ui/scrambled-text`
- Implementation: [`src/components/ui/scrambled-text.tsx`](../../../../../src/components/ui/scrambled-text.tsx)
- Showcase demo id: `scrambled-text`
- Closest demo: [`src/demos/scrambled-text.demo.tsx`](../../../../../src/demos/scrambled-text.demo.tsx)

## Purpose

`ScrambledText` briefly replaces characters with random glyphs as they resolve into the original text. A pointer passing over the text scrambles nearby characters, with the effect fading by distance. Keep this effect to short, decorative copy.

## API

Import from `skytrack-ui/scrambled-text` or `@/components/ui/scrambled-text`:

```tsx
<ScrambledText radius={120} duration={1}>
  Mission control
</ScrambledText>
```

| Prop                 | Type                | Default            | Description                                    |
| -------------------- | ------------------- | ------------------ | ---------------------------------------------- |
| `children`           | `string`            | required           | Text to reveal and scramble.                   |
| `radius`             | `number`            | `100`              | Pointer influence radius in CSS pixels.        |
| `duration`           | `number`            | `1.2`              | Character settle time in seconds.              |
| `scrambleChars`      | `string`            | built-in glyph set | Characters used during the transient scramble. |
| `intro`              | `boolean`           | `true`             | Reveal the text once on mount.                 |
| `className`, `style` | standard span props | —                  | Add typography and layout styles.              |

The visible per-character rendering is `aria-hidden`; a visually hidden copy exposes the original text once to assistive technology. Reduced-motion preference shows the original text without scrambling. Pointer interaction is ignored for touch input. This effect does not require GSAP; its character reveal and distance falloff are implemented with browser timers and pointer geometry.

## Source

Behavior reference: [React Bits Scrambled Text](https://www.reactbits.dev/text-animations/scrambled-text). This implementation uses native pointer events, timers, and CSS without GSAP.

## Demo variants

| Variant | What it shows |
| --- | --- |
| `Intro reveal` | One-time reveal on mount |
| `Pointer radius` | Pointer influence and custom duration |
| `Static` | Text without entrance animation |
