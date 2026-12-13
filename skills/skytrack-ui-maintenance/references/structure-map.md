# Structure map

The app source root is `src/workbench/`. The nav/route key `showcase` labels the overview view; it is not a folder. Use `ls` and `rg --files` to confirm paths before editing. `npm run guardrails` checks imports and layer rules; `npm run typecheck` checks source references compile.

```text
src/main.tsx                         -> workbench/routing/App
src/index.css                        theme entry
src/components/ui/                   reusable component modules and public subpaths
src/lib/                             public barrel, helpers, color/date/dom/variants
archived/styles/                     brand.css, primitive.css, shared-tokens.css (reference only; do not import)
src/demos/                           demo modules
src/stories/                         generated Storybook stories
src/workbench/shell/                 registry, shared navigation and headers
src/workbench/routing/               App.tsx, route-content.tsx, navigation hook
src/workbench/pages/<name>/index.tsx page entry convention
src/workbench/pages/overview/style/  style overview modules (8 files; max 346 lines)
src/workbench/pages/overview/dashboard/ dashboard modules (6 files; max 358 lines)
src/workbench/pages/tools/token-picker/ token picker modules (5 files; max 364 lines)
src/workbench/pages/patterns/content/ authored pattern content data
src/workbench/pages/guidelines/practices/ 56 designer-practices-<component>.tsx files
src/workbench/pages/home/hero/       home-page visuals
src/workbench/pages/sheet/specimens/ sheet specimen components and registry
src/workbench/pages/sheet/specimens/registry/families/ per-family axis/state catalogs and configured renderers
src/workbench/shared/                shared workbench helpers
src/workbench/shared/thumbnails/     thumbnail components (7 files; max 273 lines)
src/workbench/assets/                workbench images
src/workbench/data/component-specs/  index.ts, overrides, generated JSON
src/workbench/testing/               demo harness and component tests
```

Import boundaries from `scripts/architecture-guardrails.cjs`:

| Layer                       | Allowed imports                                                                                                                                    |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `components/ui/**`          | `@/lib/**`, `@/components/ui/*`, same-folder `./`; cycles are rejected.                                                                            |
| `lib/**`                    | `@/lib/**`, `@/components/ui/**` for types; no workbench or demos.                                                                                 |
| `workbench/shell/**`        | shell, shared, UI, lib, and non-workbench packages.                                                                                                |
| `workbench/shared/**`       | shared, UI, lib, and non-workbench packages; leaf layer.                                                                                           |
| `workbench/data/**`         | data, UI, lib, and non-workbench packages; leaf layer.                                                                                             |
| `workbench/pages/<name>/**` | UI, lib, shell, shared, assets, data, the tools toolkit, its own page subtree, and non-workbench packages; page tests may use the testing harness. |
| `workbench/routing/**`      | May compose pages; routing itself is exempt from the routing-import caller rule.                                                                   |
| `workbench/testing/**`      | May import UI, lib, shared, data, testing, and routing.                                                                                            |
| `main.tsx`                  | `@/workbench/routing/App`.                                                                                                                         |

The Sheet specimen registry keeps each family's axis/state catalog and configured renderer in one
`registry/families/<family>.tsx` module. `registry/catalog.tsx` and `registry/index.ts` aggregate
those family modules. Do not split the family catalog and configured renderer into parallel trees;
`npm run guardrails` enforces this path rule.

Every parsed `../` import is rejected. Only `src/main.tsx` and `src/workbench/testing/**` may import `@/workbench/routing/**`. Pages may read `@/workbench/data/**` and compose `@/workbench/pages/tools/**`; other page-to-page imports remain forbidden. Page `.test.ts` and `.test.tsx` files may import `@/workbench/testing/**`. UI/lib imports from workbench or demos and deep UI imports are rejected. Guardrail rules are fixture-verified until the Leader runs them against the completed live tree.
