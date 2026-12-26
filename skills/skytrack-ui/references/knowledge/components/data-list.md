# Data List

> Semantic labels and values for inspecting one record.

- Last checked against package version: `0.1.9`
- Public export: `skytrack-ui/data-list`
- Implementation: [`src/components/ui/data-list.tsx`](../../../../../src/components/ui/data-list.tsx)
- Public type declaration: `./dist-lib/components/ui/data-list.d.ts` is declared in [`package.json`](../../../../../package.json) but is absent from this source checkout; public types are defined in the linked source.
- Showcase demo id: `data-list`
- Closest demo: [`src/demos/data-list.demo.tsx`](../../../../../src/demos/data-list.demo.tsx)

## Overview

Use Data List for a small set of named values belonging to one record. It renders a native definition list with a `dl` root and each label/value pair grouped in `div`, `dt`, and `dd` elements.

**Live demo variant:** `Sizes and orientations`

```tsx
import { DataList, DataListItem, DataListLabel, DataListValue } from 'skytrack-ui/data-list'

;<DataList>
  <DataListItem>
    <DataListLabel>Name</DataListLabel>
    <DataListValue>North Ridge survey</DataListValue>
  </DataListItem>
</DataList>
```

## Usage

Use a Data List when people inspect the attributes of one object, such as a record summary or selected item. Use Data Table when people need to compare many records across columns or sort, search, select, and page through rows. Data List is passive: compose a link, Badge, or Button inside a value when that content or action is useful.

Keep labels concise and values readable. `leading` and `trailing` accept arbitrary JSX around the main `children` content on both Label and Value. Value's `description` appears below the complete leading/main/trailing row. `DataListItem.trailing` places content to the right of the complete label/value group, including Value's description; it works in both orientations. Use it for a row-level control that applies to the whole item. Use `labelWidth` on the root when horizontal labels should share an explicit track. For responsive layouts, add a class to the root and use CSS media queries to change its grid to one column on narrow viewports; set `--data-list-label-width` back to `initial` in that rule. Do not rely on viewport JavaScript.

**Live demo variant:** `Shared label column`

**Live demo variant:** `Item trailing control`

## Anatomy

```text
DataList (`dl`)
└─ DataListItem (`div`)
   ├─ DataListLabel (`dt`)
   ├─ DataListValue (`dd`)
   └─ optional trailing slot (`div`)
```

Each item contains one label followed by its value. A Data List can contain zero or more items, and an empty value remains an empty `dd` element.

**Live demo variant:** `Long values and composition`

## Variants & states

- `size` is `sm`, `default`, or `lg`; it defaults to `default`. Vertical label/value sizes are 12/14px, 14/16px, and 16/18px. Horizontal label/value sizes are 14/14px, 16/16px, and 18/18px. Nested components retain their own typography. A responsive CSS layout change does not change the explicit orientation's typography.
- `orientation` is `horizontal` or `vertical`; it defaults to `horizontal`. Horizontal items share one label column and stack by row. Vertical items put the label above the value.
- `labelWidth` accepts `React.CSSProperties['width']`, defaults to automatic content sizing, and applies only to the shared horizontal label column. Use this root prop for consistent widths across items.
- `DataListItem.align` is `start`, `center`, `baseline`, or `end`; it defaults to `start` and applies only in horizontal orientation.
- `DataListItem.trailing` accepts a ReactNode and aligns it to the right of the complete label/value group. In horizontal orientation, it uses a shared trailing track; in vertical orientation, it spans the label, value, and description rows.
- Values shrink and wrap long text and URLs. The component adds no loading, error, disabled, empty-state, border, surface, or truncation behavior.

**Live demo variant:** `Item alignment`

## Accessibility

Data List keeps native `dl`, `dt`, and `dd` semantics and does not add a landmark, heading, keyboard role, or tab stop. The workbench shell supplies its own page structure. Links and buttons inside values or `DataListItem.trailing` keep their native semantics and require useful accessible names. Copy feedback is announced through a status region in the demo composition.

**Live demo variant:** `Long values and composition`

## API & examples

Import `DataList`, `DataListItem`, `DataListLabel`, and `DataListValue` from `skytrack-ui/data-list` or the package root. Their props extend the native `dl`, `div`, `dt`, and `dd` props, so native attributes, `className`, `style`, and matching refs are forwarded to the corresponding element. Public types are `DataListProps`, `DataListItemProps`, `DataListLabelProps`, `DataListValueProps`, `DataListSize`, `DataListOrientation`, and `DataListAlign`.

Label and Value accept `leading` and `trailing` as ReactNode slots, while `children` remains the main content. Value also accepts a ReactNode `description` below the complete value row. `DataListItem.trailing` accepts a ReactNode rendered to the right of the complete label/value group, including the description. Description inherits the value's font size and uses muted foreground; supplied JSX can apply its own styles. These slot props are consumed by the component and do not become DOM attributes. The root `labelWidth` controls the shared horizontal label track; a label's own style may change that label's rendered box without changing the root track. For a responsive layout, place the component in a named class and add this CSS:

```css
@media (max-width: 40rem) {
  .data-list-responsive[data-orientation='horizontal'] {
    grid-template-columns: minmax(0, 1fr);
    --data-list-label-width: initial !important;
  }

  .data-list-responsive[data-orientation='horizontal'] [data-slot='data-list-item'] {
    row-gap: 0.25rem;
  }
}
```

**Live demo variant:** `Responsive stack`

## Evidence and limits

- Package/version checked: `0.1.9`.
- Export: [`package.json`](../../../../../package.json) — `./data-list`.
- Source, public types, and demo: linked above.
- Packed consumer interoperability is deferred to package validation; this task does not build or pack the package.
