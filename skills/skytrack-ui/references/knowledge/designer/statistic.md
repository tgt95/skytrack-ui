# Statistic

## Usage

Emphasize a metric with its unit and context. Use Data List for record attributes of equal weight and Chart for comparisons or trends. Compose a Card when a surface is needed.

**Live demo variant:** `Sizes`

## Types

Label is always 14px. Values use sm h5, default h4, lg h3, xl h2, including heading family/weight/tracking. Mobile sizes are 20/20/24/30px; at the lg breakpoint they are 20/24/30/36px. Equal sm/default mobile size is intentional. Both orientations share this scale.

**Live demo variant:** `Orientations`

## Behavior

Consumers choose numeric locale/precision/currency options. Zero stays zero; missing values use an em dash; strings stay exact. Values can animate on mount/updates; reduced motion shows the final value. Countdown derives time remaining from an absolute target, stops at zero and reports completion. Loading conceals stale values with Skeleton.

**Live demo variant:** `Countdown`

## Layout

Vertical label/value is default. Horizontal puts them in a wrapping row. Leading/trailing JSX decorates Label/Value; Value description sits below its entire row. Units default to 14px rather than scaling with the number. Values wrap instead of silently truncating.

**Live demo variant:** `Slots and formatting`

## Accessibility

Native definition-list semantics relate labels/values; the large value is not an HTML heading. Avoid announcing every frame/tick. Announce completion separately when useful. Interactive slot content needs names. Animation honors reduced motion.

**Live demo variant:** `Animated number`

## Content

Use concise labels, explicit units and a period/scope description when necessary. Do not infer good/bad status from a sign alone. Completion copy describes the timer finishing, not a separate operation succeeding.

**Live demo variant:** `Loading and empty`
