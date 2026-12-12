# Component reference wireframes

ASCII previews for the 27 externally verified reference examples collected for SkyTrack UI. These sketches communicate hierarchy and controls; they are not pixel specifications. Each item retains the source, recorded version/date, and the original applicability note.

**Coverage:** 27 examples across 26 components. The other 42 component pages had no verified external customization example in the T-639 audit.

## Actions

### Alert — Alert with a next-step action

```text
+------------------------------------------------------+
| [i]  Mission needs attention                          |
|      Check the route before launch.        [Review]  |
+------------------------------------------------------+
```

Source: [Material UI — Alert](https://mui.com/material-ui/react-alert/)  
Version: MUI v7 docs, checked 2026-12-12  
Applicability: Pair a concise message with an action that resolves or explains the alert. Use the local AlertAction slot to keep the action aligned with its content.

### Button — Icon with an explicit action label

```text
+------------------------+
| [↓]  Export mission    |
+------------------------+
```

Source: [Material UI — Button](https://mui.com/material-ui/react-button/)  
Version: MUI v7 docs, checked 2026-12-12  
Applicability: Icons reinforce an action; keep the label so the action remains clear. Local Button accepts icons as children.

## Selection and feedback

### Checkbox — Parent checkbox for a group

```text
+----------------------------------+
| [-] Assigned operators           |
|     [x] Pilot                    |
|     [ ] Observer                 |
|     [ ] Reviewer                 |
+----------------------------------+
```

Source: [Material UI — Checkbox, indeterminate example](https://mui.com/material-ui/react-checkbox/)  
Version: MUI v7 docs, checked 2026-12-12  
Applicability: The parent reflects whether all, some, or none of its child options are selected. Local CheckboxRoot supports checked and indeterminate states.

### Accordion — Single-open accordion group

```text
+----------------------------------+
| Route settings               [v] |
+----------------------------------+
| Airspace checks              [>] |
+----------------------------------+
| Payload                      [>] |
+----------------------------------+
```

Source: [Material UI — Accordion, controlled example](https://mui.com/material-ui/react-accordion/)  
Version: MUI v7 docs, checked 2026-12-12  
Applicability: Keep one detail panel open at a time when sections are alternatives in a long settings page. Local Accordion supports the single-open default and a multiple mode.

### Tooltip — Explain a disabled action

```text
          +---------------------------+
          | Export permission required|
          +---------------------------+
                   ^
             [Export mission] (disabled)

  Export permission required
```

Source: [Material UI — Tooltip, disabled elements](https://mui.com/material-ui/react-tooltip/)  
Version: MUI v7 docs, checked 2026-12-12  
Applicability: Wrap a disabled control in a non-disabled element so pointer hover can expose the reason. Keep the reason available outside the tooltip when keyboard access is required.

### Inline Loading — Show inline progress and completion

```text
  (spinner) Saving mission
  (check)   Mission saved
```

Source: [Carbon Design System v10 — Inline Loading usage](https://v10.carbondesignsystem.com/components/inline-loading/usage/)  
Version: Carbon Design System v10 docs, checked 2026-12-12  
Applicability: Use beside a local action such as saving or importing, then switch to a clear completed state. SkyTrack InlineLoading exposes active and finished states with labels.

## Data and navigation

### Data Table — Search with a table toolbar

```text
+----------------------------------------------------------------+
| [ Search missions...                    ]   [Columns v]        |
+----------+----------------------+----------------+-------------+
| ID       ^| Mission             ^| Operator      ^| Status     ^|
+----------+----------------------+----------------+-------------+
| MS-204    | North ridge survey   | Ari Kim        | Ready      |
| MS-205    | River corridor       | Morgan Lee     | Review     |
| MS-206    | East field scan      | Jules Park     | Ready      |
+----------+----------------------+----------------+-------------+
| 1-3 records                                  < Previous  Next > |
+----------------------------------------------------------------+
```

Source: [Carbon Design System — Data table guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)  
Version: Carbon Core, stable; documentation updated 2026-09-30  
Applicability: Use for dense operational lists where search and table settings act on the whole dataset. The local DataTable exposes renderSearch and renderColumnVisibility.

### Data Table — Expandable detail rows

```text
+----------------------------------------------------------------+
| [Search records...]                         [Columns v]        |
+----+----------+----------------------+----------------+--------+
| v  | MS-205   | River corridor       | Morgan Lee     | Review |
|    +------------------------------------------------------------+
|    | Review notes                                               |
|    | River corridor is awaiting a route and airspace review.    |
+----+----------+----------------------+----------------+--------+
```

Source: [Carbon Design System — Data table guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)  
Version: Carbon Core, stable; documentation updated 2026-09-30  
Applicability: Use when secondary record details should stay in context. The local API supports getRowCanExpand and renderExpandedRow.

### Date Picker — Controlled planning range with unavailable past dates

```text
+--------------------------------------+
| Planning window                      |
| [ 12 Dec 2026 ]  —  [ 18 Dec 2026 ]  |
+--------------------------------------+
| < December 2026                  >   |
| Mo Tu We Th Fr Sa Su                 |
|     1  2  3  4  5  6                 |
|  7  8  9 10 11 [12][13]              |
|[14][15][16][17][18] 19 20            |
+--------------------------------------+
```

Source: [Adobe React Spectrum — DatePicker](https://react-spectrum.adobe.com/DatePicker)  
Version: React Spectrum official docs, checked 2026-12-12  
Applicability: For planning windows, expose both range endpoints and prevent dates before the valid planning window. Local DateRangePicker accepts controlled values and calendarProps.

### Dropzone — Drag and drop with file type guidance

```text
+--------------------------------------------+
|            [upload]                        |
|       Drop files to upload                 |
|       or [Browse files]                    |
|                                            |
|       GeoJSON or CSV · up to 20 MB         |
+--------------------------------------------+
| route-north.geojson                 [x]    |
| crew.csv                            [x]    |
+--------------------------------------------+
```

Source: [Carbon Design System v10 — File uploader usage](https://v10.carbondesignsystem.com/components/file-uploader/usage/)  
Version: Carbon Design System v10 docs, checked 2026-12-12  
Applicability: Offer both drag-and-drop and a browse action, state accepted formats, and handle validation after files are selected. Local Dropzone supports accept, multiple, hint and onFilesSelected.

### Menu — Menu with grouped column toggles

```text
                         +----------------------+
                         | Table columns        |
                         | [x] Mission          |
                         | [x] Operator         |
                         | [ ] Last updated     |
                         +----------------------+
                                  ^
                             [Columns v]
```

Source: [Radix UI — Dropdown Menu, checkbox items](https://www.radix-ui.com/primitives/docs/components/dropdown-menu)  
Version: Radix Primitives current docs, checked 2026-12-12  
Applicability: Group related display settings and use checkbox menu items when choices can be toggled independently. Local Menu exports grouped checkbox item parts.

### Pagination — Compact pagination with a collapsed range

```text
  < Previous     1   2   3   …   12     Next >
```

Source: [Material UI — Pagination](https://mui.com/material-ui/react-pagination/)  
Version: MUI v7 docs, checked 2026-12-12  
Applicability: For longer result sets, show nearby pages, an ellipsis, and direct access to the last page. Local pagination parts support this composition.

### Scroll Area — Provide horizontal scrolling for a wide timeline

```text
+-------------------------------------------------------------------+
| Mission      | 08:00 | 09:00 | 10:00 | 11:00 | 12:00 | 13:00 | -> |
| North ridge  | [plan---------][capture--------][review]              |
| River route  |     [plan---------][capture------------][review]      |
+-------------------------------------------------------------------+
| <==============================>                                  |
+-------------------------------------------------------------------+
```

Source: [Radix UI — Scroll Area, horizontal example](https://www.radix-ui.com/primitives/docs/components/scroll-area)  
Version: Radix Primitives current docs, checked 2026-12-12  
Applicability: Keep a wide, comparable timeline inside its own scroll region so the page itself remains stable. Local ScrollArea exposes viewport and orientation-specific scrollbar parts.

### Toggle Group — Single-choice display mode

```text
  Display mode
  +--------+--------+----------+
  | List   | Map    | Timeline |
  +--------+--------+----------+
          selected: List
```

Source: [Radix UI — Toggle Group, single selection](https://www.radix-ui.com/primitives/docs/components/toggle-group)  
Version: Radix Primitives current docs, checked 2026-12-12  
Applicability: Use a single-choice group for mutually exclusive display modes such as list, map, or timeline. Give the group and each icon-only option accessible names.

## Form controls

### Autocomplete — Group suggestions by category

```text
+--------------------------------+
| Search locations...            |
+--------------------------------+
| RECENT                          |
|   North survey                  |
|   East field                    |
| WORKSPACES                      |
|   Coastal mapping               |
+--------------------------------+
```

Source: [Base UI — Autocomplete, Grouped example](https://base-ui.com/react/components/autocomplete)  
Version: Base UI React 1.9.0 package API; official docs checked 2026-12-12  
Applicability: Useful when suggestions have meaningful categories. Local Autocomplete exports group, group-label, collection, and item parts.

### Combobox — Searchable selection with grouped options

```text
+--------------------------------+
| [North                    v]   |
+--------------------------------+
| REGIONS                         |
|   North                 [check] |
|   Central                       |
| TEAMS                           |
|   North crew                    |
+--------------------------------+
```

Source: [Base UI — Combobox, grouped and async examples](https://base-ui.com/react/components/combobox)  
Version: Base UI React 1.9.0 package API; official docs checked 2026-12-12  
Applicability: Choose Combobox when the selected option is retained; use Autocomplete for free-form text suggestions.

### Select — Grouped multi-select

```text
+--------------------------------+
| [2 regions selected       v]   |
+--------------------------------+
| REGIONS                         |
| [x] North                       |
| [x] Central                     |
| TEAMS                           |
| [ ] North crew                  |
+--------------------------------+
```

Source: [Base UI — Select, multiple selection](https://base-ui.com/react/components/select)  
Version: Base UI React 1.9.0 package API; official docs checked 2026-12-12  
Applicability: For choosing several known values from a compact set. Local Select wraps Base UI and exposes group and item parts.

### Number Field — Scrub-enabled numeric field

```text
  Overlap                         [−] [  75 ] [+]
  <--------- drag label to adjust --------->
```

Source: [Base UI — Number Field](https://base-ui.com/react/components/number-field)  
Version: Base UI React 1.9.0 package API; official docs checked 2026-12-12  
Applicability: Good for precise numeric values with direct manipulation. Pair the scrub label with visible increment/decrement controls.

### Tabs — Vertical tabs for a settings navigator

```text
+--------------+----------------------------+
| General      | Mission settings           |
| Routes       |                            |
| Crew         | Home point       [Edit]    |
| Payload      | Return altitude  [120 m]   |
|              |                            |
+--------------+----------------------------+
```

Source: [Radix UI — Tabs, orientation](https://www.radix-ui.com/primitives/docs/components/tabs)  
Version: Radix Primitives current docs, checked 2026-12-12  
Applicability: Use for a short set of peer sections when horizontal tabs would consume too much width. Local Tabs accepts orientation.

### Progress — Indeterminate task progress

```text
  Uploading mission package
  [====================]  100%   (complete)
  [----------spinning----------]  (indeterminate)
```

Source: [Adobe React Spectrum — ProgressBar](https://react-spectrum.adobe.com/ProgressBar)  
Version: React Spectrum official docs, checked 2026-12-12  
Applicability: Use indeterminate progress only when completion cannot be estimated. Local Progress accepts null for an indeterminate value.

### Skeleton — Match the skeleton to the content shape

```text
+--------------------------------------+
| [========== title ==========]        |
| [==============================]     |
| [====================]               |
|                                      |
| [  avatar  ] [=======]               |
+--------------------------------------+
```

Source: [Material UI — Skeleton](https://mui.com/material-ui/react-skeleton/)  
Version: MUI v7 docs, checked 2026-12-12  
Applicability: Use text, circular, and rectangular placeholders that approximate the incoming content geometry; avoid replacing actionable status messages.

### Switch — Place a setting label beside its switch

```text
+------------------------------------------------+
| Enable terrain following              [ OFF ]  |
| Adjust altitude to match ground elevation.      |
+------------------------------------------------+
```

Source: [Material UI — Switch](https://mui.com/material-ui/react-switch/)  
Version: MUI v7 docs, checked 2026-12-12  
Applicability: Use for an immediate on/off preference. Pair the control with a clear text label and supporting description when the effect is not obvious.

## Data visualization and identity

### Chart — Stack related series for comparison

```text
  Missions by region
  12 |             +-----+
   9 |      +------+|  C  |
   6 |      |  B   ||  B  |   +------+
   3 | +----|  A   ||  A  |   |   A  |
   0 +----------------------------->
       North   Central   Coastal
       [A Completed] [B Active] [C Review]
```

Source: [Recharts — StackedBarChart example](https://recharts.github.io/en-US/examples/StackedBarChart/)  
Version: Recharts 3.10.1 package API; official docs checked 2026-12-12  
Applicability: Use stacked series when people need to compare both total volume and category contribution. The local chart demo provides a responsive stacked-bar composition.

### Avatar — Group assigned operators

```text
  Assigned operators
       (AK)(ML)(JP)
  3 operators assigned
```

Source: [Material UI — Avatar](https://mui.com/material-ui/react-avatar/)  
Version: MUI v7 docs, checked 2026-12-12  
Applicability: Use a compact avatar group to summarize a small crew; keep an accessible label or adjacent text for the full roster.

### Card — Card with a clear action area

```text
+--------------------------------------+
| Mission 204                          |
| North survey · 09:30 UTC             |
|                                      |
| Coverage 82% · 3 operators assigned  |
|                                      |
|                         [View mission]|
+--------------------------------------+
```

Source: [Material UI — Card](https://mui.com/material-ui/react-card/)  
Version: MUI v7 docs, checked 2026-12-12  
Applicability: Keep the main content and related actions in one surface; use a button for the action rather than making the entire card an ambiguous click target.

### Breadcrumb — Collapse long breadcrumb trails

```text
  Missions  /  …  /  North survey  /  Flight plan
               ^ collapsed ancestors
```

Source: [Material UI — Breadcrumbs](https://mui.com/material-ui/react-breadcrumbs/)  
Version: MUI v7 docs, checked 2026-12-12  
Applicability: For deeply nested locations, collapse middle ancestors while keeping the current page and a route back to a parent.

### Slider — Range slider with a minimum gap

```text
  Altitude window                         40–120 m
  0 m  |----[low]==========[high]----------|  200 m
                 minimum gap
```

Source: [Material UI — Slider](https://mui.com/material-ui/react-slider/)  
Version: MUI v7 docs, checked 2026-12-12  
Applicability: Use a range only when users need to set both bounds; enforce a minimum distance for meaningful intervals.

## Reference counts

| Component                                                                      | Examples |
| ------------------------------------------------------------------------------ | -------: |
| Alert, Button, Checkbox, Accordion, Tooltip, Inline Loading                    |   1 each |
| Data Table                                                                     |        2 |
| Date Picker, Dropzone, Menu, Pagination, Scroll Area, Toggle Group             |   1 each |
| Autocomplete, Combobox, Select, Number Field, Tabs, Progress, Skeleton, Switch |   1 each |
| Chart, Avatar, Card, Breadcrumb, Slider                                        |   1 each |
| **Total**                                                                      |   **27** |
