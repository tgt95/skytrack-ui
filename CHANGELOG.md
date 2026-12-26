# Changelog

Changes to the SkyTrack UI component package. The package is private (see `DR-036`): it is consumed
as a locally built tarball, so entries describe what changed in `dist-lib` and in the docs surfaces
that ship with it.

This file is the single source for the showcase `Changelogs` view. Draft entries from commit history
with `npm run changelog:draft` (print) or `npm run changelog:write` (append), then edit the wording.
Cut the current section for a release with `npm run changelog:cut -- <version>`. Format:

- `## Unreleased` for changes not yet released, or `## [<version>] - YYYY-MM-DD` for a release.
- `### Added`, `### Changed`, `### Fixed`, `### Accessibility`, and `### Docs` groups.
- One `-` bullet per user-visible change; wrapped bullets continue on an indented line.

## Unreleased

### Added

- Add surface hierarchy view switcher <!-- commit:433da90 -->
- Refresh showcase navigation and components <!-- commit:c724e17 -->
- Refresh SkyTrack UI showcase and tokens <!-- commit:f7dbde6 -->
- Restructure workbench and add text components <!-- commit:2dd1e22 -->
- Add `InlineLoading` for inline progress with status-aware labels.
- Reorganize foundations and token surfaces <!-- commit:4c0e132 -->
- Refine foundation color guidance and contrast tools <!-- commit:a6b5177 -->
- Update skytrack-ui skill: add progress indicator and workbench shell <!-- commit:6a44909 -->
- Update skytrack-ui skill: add statistic and data list components <!-- commit:0d5300e -->
- Fill Foundations gaps (T-686) <!-- commit:3431f29 -->

### Changed

- `CardTitle` always renders a `div` and uses its `size` prop to select `h1`–`h6` typography, defaulting to `h4`.
- Use an inset focus ring on inputs, selects, and fields that sit flush against clipped containers.
- `NumberField` gains horizontal and vertical group layouts with size-aware steppers.
- `ToggleGroup` segmented items gain a pressed border and size-aware padding.
- Page headers use roomier `p-6` padding.

### Fixed

- Support direct GitHub Pages routes <!-- commit:66db464 -->
- Publish changelog route entrypoint <!-- commit:4c4271f -->
- Deploy Pages with an extended sync timeout <!-- commit:1c47d00 -->
- Trigger Pages workflow after publishing <!-- commit:aeca348 -->
- Deploy published Pages branch on dispatch <!-- commit:7cb6b3c -->
- Improve foundations token examples <!-- commit:6175a7d -->
- Include skytrack-ui skill changes in changelog <!-- commit:cd5d84a -->
- Limit Tailwind source scanning to src <!-- commit:d2c3848 -->
- Explicitly scan UI source for Tailwind <!-- commit:e68b022 -->
- Accept generated changelog before deploy <!-- commit:f97a707 -->

### Docs

- Record foundations and token changes <!-- commit:40c9f37 -->
- Record Pages route fix <!-- commit:17ff4e0 -->
- Record changelog route release <!-- commit:3775439 -->
- Record Pages deployment workflow <!-- commit:95b0432 -->
- Record automated Pages deploy <!-- commit:caa86fa -->
- Record foundations token update <!-- commit:935095a -->
- Record skill changelog policy <!-- commit:ff03daf -->
- Record Tailwind build fixes <!-- commit:e7151ef -->
- Update changelog for Pages deploy <!-- commit:d4f475b -->

## [0.1.6] - 2026-12-07

<!-- release-base:995d4b9 -->

### Added

- `ColorPicker` family with popover and inline presentation, preset and custom selection, optional
  alpha, two sizes, labeled presets, and a developer and designer guide.
- `CodeBlockContent` accepts an optional Shiki `language` for source-string children, including Python and JSON. Plain-text fallback, line numbers, and copy behavior remain available.
- axe-core accessibility gate inside `npm test`: every demo variant is rendered through the shared
  harness and audited against `src/showcase/a11y-baseline.json`. A new finding fails the run unless
  `A11Y_ACCEPT_NEW=1` is set; `A11Y_WRITE_BASELINE=1` rebaselines deliberately.
- Typed date entry for all three pickers (single, range, week): accepted text includes
  `2026-11-11`, locale numeric (`11/11/2026`) and month-name (`11 Nov 2026`).
- Dedicated `Calendar` demo and story page, so Storybook covers every component (68 pages: 61
  components + 7 UI shells).
- New `Empty` component and `skytrack-ui/empty` subpath: `Empty`, `EmptyMedia`, `EmptyTitle`,
  `EmptyDescription` and `EmptyContent` compose a placeholder for regions with no records or
  results. `variant` switches between a framed media tile and a bare mark; `size` scales spacing,
  media and copy. Includes a showcase demo, reference sheet entry and developer/designer guides.
- New `Split Button` component and `skytrack-ui/split-button` subpath: `SplitButton`,
  `SplitButtonAction` and `SplitButtonTrigger` join one primary action with a `Menu` of related
  actions. It reuses the Button variant and size axes, so control height, font size, padding, and
  the square trigger width stay on the shared scale. Includes a showcase demo, reference sheet
  entry and developer/designer guides.

### Changed

- **Date Range Picker and Week Picker are editable.** They were pick-only; they now share the single
  picker's field behaviour: click the text to edit, click the calendar icon to open the popover,
  `Enter`/blur commits, `Escape` reverts.
- Typing a complete start date in the range field appends the en dash automatically (`20 Nov 2026 – `)
  once the year has four digits, so a partially typed year never gains a separator.
- Range and week validation: a reversed range, a range end on a disabled day, a week whose start or
  end is disabled, and non-existent ISO weeks are rejected — the field shows `aria-invalid`, refuses
  to commit, and reverts to the last value on blur.
- Showcase header below `sm` switches views through a compact select instead of a 72 px window onto
  the toggle row.

### Fixed

- Tabs no longer nest a button inside a button: the close affordance is decorative and keyboard
  users close a tab with `Delete`/`Backspace`.
- Deep-linked showcase views start at the top of the page. An inline `Command` scrolled its selected
  item into view on mount, which dragged `?view=sheet` thousands of pixels down.
- `dist-lib` no longer copies the showcase `public/` assets: the tarball drops from 14.1 MB to about
  1.1 MB.

### Accessibility

- Remaining accepted finding: `tabs::aria-required-children`, because the "Add tab" button has to sit
  inside the tablist to keep the current layout; documented with the probe that proves it.
- Contrast is audited in the browser pass, not in jsdom (`color-contrast` is disabled in the harness
  because jsdom has no layout).
