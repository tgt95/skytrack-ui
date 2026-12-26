# Data List

> A compact way to scan labels and values for one record.

## Usage

Use Data List when someone needs to inspect a few attributes of one object. Use a Data Table when people compare multiple records across columns or need sorting, filtering, selection, or paging.

Keep labels short and specific. Put supplementary details or links in the value where they help someone continue their task. Use `DataListItem.trailing` for a control or action that applies to the whole label/value group. Use a consistent root `labelWidth` when a horizontal list needs aligned labels; choose vertical orientation when the available width is limited.

**Live demo variant:** `Item trailing control`

**Live demo variant:** `Shared label column`

## Types

Data List has three text sizes: `sm`, `default`, and `lg`. Vertical label/value sizes are 12/14px, 14/16px, and 16/18px. Horizontal label/value sizes are 14/14px, 16/16px, and 18/18px. Its two orientations are `horizontal` (the default) and `vertical`. Horizontal items share one label column. `DataListItem.align` can position a label/value pair at the start, center, baseline, or end; it affects horizontal items only. Items accept a trailing slot for content aligned beside the complete label/value group. Labels and values can place arbitrary JSX in leading and trailing slots; values can show a description below that row.

**Live demo variant:** `Sizes and orientations`

## Behavior

The component is passive. Labels and values stay in document order, and nested links or buttons use their usual browser interactions. Long values, including URLs, wrap so they remain within the available value space. Description follows the full value row and uses muted foreground while inheriting value typography. The item trailing slot stays beside that full group, including its description.

**Live demo variant:** `Long values and composition`

## Layout

Stack items vertically and keep the label/value relationship easy to scan. Horizontal orientation uses a shared content-sized label column by default; set `labelWidth` when a known width improves alignment. On narrow viewports, CSS can switch the root to one grid column and clear the custom label track so each item stacks its label above its value.

**Live demo variant:** `Responsive stack`

## Accessibility

Data List uses a native definition list. Keep each label next to its matching value in the markup. Give any nested action a clear name, and preserve native link and button keyboard behavior.

**Live demo variant:** `Right-to-left`

## Content

Use concise labels such as “Name”, “ID”, and “Status”. Values should be specific enough to identify the record or explain its current attribute. Do not add a placeholder for an empty value unless the consuming workflow needs one.

**Live demo variant:** `Sizes and orientations`
