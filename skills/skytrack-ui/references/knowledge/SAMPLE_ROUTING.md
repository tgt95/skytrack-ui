# Component sample routing

Use curated composition recipes when a task needs a concrete JSX starting point for a library component. Recipes are grouped by their primary component and describe a reusable composition, not a built-in `variant` prop.

## DataTable

| Recipe                          | Composition                                                              | Canonical artifact                                                                                                                                                                                                                                                                                        |
| ------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `1.0` — Search + toolbar        | `DataTable` with custom Search and an action Toolbar in its render slots | [`composition.json`](../../../../examples/compositions/data-table/search-toolbar/composition.json), [`Example.tsx`](../../../../examples/compositions/data-table/search-toolbar/Example.tsx), [`metadata.json`](../../../../examples/compositions/data-table/search-toolbar/metadata.json)                |
| `1.1` — Tabs + Search + toolbar | Status Tabs above `DataTable`, with custom Search and action Toolbar     | [`composition.json`](../../../../examples/compositions/data-table/tabs-search-toolbar/composition.json), [`Example.tsx`](../../../../examples/compositions/data-table/tabs-search-toolbar/Example.tsx), [`metadata.json`](../../../../examples/compositions/data-table/tabs-search-toolbar/metadata.json) |

Before adapting a sample, check its `skytrackUiVersion`, verify each used component against the current package exports/types/source/demo, and replace the sample rows and actions with task-supported behavior. A recipe is a composition reference; it does not certify product IA, content, or data semantics for a consuming app.

## Compact composition prompts

Agents can resolve short slot prompts directly to a recipe. For example:

```text
<DataTable>
[search] [toolbar]
[table]
```

Map the anchor and slots to the closest canonical recipe, then return JSX built from that recipe and its verified package API. `tabs`, `search`, and `toolbar` name the supported additions; `[table]` is the `DataTable` anchor, not a separate component. The order shown is a reading aid. Preserve the component's supported placement: tabs sit above the table, while search and toolbar use the table's render slots.

When a prompt asks for a combination without an exact recipe, infer the smallest composition from the closest canonical recipe. Keep only requested pieces, add a piece only when current exports/types/source support it, and preview the resulting JSX when the Composer is available. Mark the result as inferred until someone reviews and promotes it into the tracked examples. Do not present an inferred combination as a curated recipe or invent a new package API.

The Composer tool is available at `/tools/composer`. It previews the same composition model used to generate JSX. Exported `.recipe.json` bundles are drafts until reviewed and added to the tracked `examples/compositions/<primary-component>/` tree; update this route when a sample is promoted.
