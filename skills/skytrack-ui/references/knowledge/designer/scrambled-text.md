# Scrambled Text

## Usage

Use Scrambled Text for short decorative phrases where a character-resolving or pointer-reactive treatment supports the tone. Do not use it for instructions, changing data, navigation labels, or long passages.

## Behavior

Characters briefly scramble on entrance and near pointer movement, then resolve to the original phrase. Touch input does not trigger pointer scrambling. Reduced-motion settings present the original text directly.

## Layout

The component stays inline and follows the surrounding font styles. Keep words intact and allow the line to wrap naturally; use short strings to avoid excessive per-character work.

## Accessibility

Assistive technology receives one visually hidden copy of the original phrase; animated glyphs are hidden from it. The text remains readable without animation.

## Content

Do not encode meaning in the scramble. The final text must communicate the complete message on its own.

## Types

- **Intro reveal:** resolves characters once when the component mounts.
- **Pointer proximity:** scrambles characters near a mouse or pen pointer and settles them afterward.
- **Static:** set `intro={false}`; reduced-motion preference also shows the original text without motion.
