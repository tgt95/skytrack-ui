# Package architecture

## Package boundary

The published library is `src/components/ui/` plus the public barrel in `src/lib/index.ts`. The workbench app, demos, and stories are internal development tools. `package.json#exports` is the consumer contract; internal moves do not change it.

## Final structure

```text
src/
  main.tsx                         app entry -> @/workbench/routing/App
  index.css                        theme entry
  components/ui/                    component modules and flat public subpaths
  lib/                              barrel, generated entries, shared helpers
    variants/ date/ color/ dom/
  demos/                            demo modules used by stories and workbench
  stories/                          generated Storybook stories; do not hand-edit
  workbench/                        root for the application source
    shell/                          registry, shared navigation and headers
    routing/                        App.tsx, route-content.tsx, navigation hook
    pages/
      home/index.tsx                 home page entry; hero/ contains visuals
      foundations/index.tsx          foundations page entry
      catalog/index.tsx              catalog page entry
      overview/
        style/index.tsx              style overview entry and showcase modules
        dashboard/index.tsx          dashboard overview entry and modules
      sheet/index.tsx                sheet page entry
        panels/                       sheet panels
        specimens/
          forms/                     form specimen modules
          registry/
            catalog/                  specimen state catalogs
            dispatch/                 specimen render dispatch
      tools/index.tsx                tools page entry
        token-picker/                token picker modules and index.tsx entry
      patterns/index.tsx             patterns page entry
        content/                     content data modules
        demos/                       pattern demonstration modules
          common-actions/            split common-action demonstrations
        test-fixtures/                validation data fixtures, not production modules
      guidelines/index.ts             guidelines page entry
        practices/                   one designer-practices-<component>.tsx per component
      changelog/index.tsx            changelog page entry
    shared/                          shared workbench helpers
      thumbnails/                    thumbnail components
      guidelines/                    guideline parsing and rendering
    data/component-specs/             generated component spec data
      index.ts                        component spec access
      component-specs.overrides.ts    maintained overrides
      component-specs.generated.json  generated specs
    testing/                          demo harness and component tests
    assets/                           workbench images
```

Archived style sources live in `archived/styles/`. They are retained for possible future reference and must not be imported by active package or workbench code. Required semantic defaults live in `src/index.css`.

Page entries use `index.tsx`, except `guidelines/index.ts`; the overview is organized under its `style/` and `dashboard/` entries. A nested page module such as the token picker also uses `index.tsx`. The nav/route key `showcase` is a view label for the overview page, not a folder.

## Layers and ownership

| Layer | Owns | Import direction |
|---|---|---|
| `components/ui/**` | Reusable component modules and public subpaths. | `@/lib/**`, `@/components/ui/*`, and same-folder `./`; cycles are rejected. |
| `lib/**` | Public barrel, generated entries, and shared helpers. | `@/lib/**`; `@/components/ui/**` for types only. |
| `workbench/shell/**` | Registry, navigation, and shared headers. | Shell, shared, UI, lib, and non-workbench packages. |
| `workbench/routing/**` | App and route composition. | UI, lib, shell, shared, assets, pages, data, and non-workbench packages. |
| `workbench/pages/<name>/**` | A page entry and its page-local modules. | UI, lib, shell, shared, assets, data, tools toolkit, own page subtree, and non-workbench packages. |
| `workbench/shared/**` | Shared UI helpers, thumbnails, and guideline rendering. | Shared, UI, lib, and non-workbench packages; leaf layer. |
| `workbench/data/**` | Component spec index, overrides, and generated JSON. | Data, UI, lib, and non-workbench packages; leaf layer. |
| `workbench/testing/**` | Shared demo harness and test utilities. | UI, lib, shared, data, testing, and routing. |
| `main.tsx` | Application mount. | `@/workbench/routing/App`. |

These boundaries are enforced by `scripts/architecture-guardrails.cjs`. It also rejects parsed `../` imports, UI/lib imports from workbench or demos, deep UI imports, UI cycles, and file-size budget overruns. Only `src/main.tsx` and `src/workbench/testing/**` may import `@/workbench/routing/**`; routing itself is exempt. Page tests may import `@/workbench/testing/**` for the shared harness.

## Where new code goes

| Add | Put it here | Follow-up |
|---|---|---|
| Component | `src/components/ui/<name>.tsx` | Generate exports and sheet specs; add its guide and demo. |
| Component demo | `src/demos/<name>.demo.tsx` | Regenerate `src/stories/`. |
| Workbench page | `src/workbench/pages/<name>/index.tsx` | Compose it from `routing/route-content.tsx`; register its view in `shell/registry.ts`. |
| Page-local module | Inside `src/workbench/pages/<name>/` | Keep page-specific content local to its page. |
| Overview style/dashboard module | `src/workbench/pages/overview/style/` or `overview/dashboard/` | Keep modules grouped by overview view. |
| Pattern content or demo | `src/workbench/pages/patterns/content/` or `patterns/demos/` | Keep authored content separate from rendered examples. |
| Token picker module | `src/workbench/pages/tools/token-picker/` | Keep it within the tools toolkit. |
| Designer practice | `src/workbench/pages/guidelines/practices/designer-practices-<component>.tsx` | One file per documented component. |
| Shared workbench helper | `src/workbench/shared/` | Keep it independent of shell, pages, routing, data, and assets. |
| Thumbnail | `src/workbench/shared/thumbnails/` | Keep preview components in this shared leaf. |
| Component spec data | `src/workbench/data/component-specs/` | Maintain `index.ts` and overrides; generate the JSON file. |
| Workbench asset | `src/workbench/assets/` | Import it from pages where needed. |
| Test | Beside the package module, or `src/workbench/testing/` for harnessed tests | Keep test imports within the layer rules; test files have a 600-line maximum. |
| Story | Do not add by hand; generated into `src/stories/` from a demo | Run `node scripts/generate-stories.mjs`. |

## Relative import exceptions

Use `@/...` for source imports and `@root/...` for package-root assets. `@root/` is configured in Vite, TypeScript, and Storybook. `import.meta.glob` patterns remain relative because Vite does not resolve aliases in glob patterns. The seven glob declarations are in five files: `src/workbench/shell/registry.ts` and `src/workbench/testing/demo-harness.tsx` (both target `src/demos/*.demo.tsx`), `src/workbench/pages/sheet/sheet-snippet.ts` (targets `src/lib/entries.json`), `src/workbench/shared/guidelines/index.ts` (targets knowledge markdown under `skills/skytrack-ui/references/knowledge/`), and `src/workbench/pages/guidelines/index.ts` (targets `src/workbench/pages/guidelines/practices/designer-practices-*.tsx`). Recalculate each pattern's depth after any move.

## Script ownership map

| Script or file | Owns / checks | Move impact |
|---|---|---|
| `scripts/generate-stories.mjs` | Reads `src/demos/*.demo.tsx`; writes `src/stories/*.stories.tsx`. | Emitted demo imports target `@/workbench/shared/demo`; never hand-edit generated stories. |
| `scripts/generate-sheet-specs.mjs` | Reads component source; writes the generated JSON under `src/workbench/data/component-specs/`. | Keep the source and output paths aligned. |
| `scripts/sync-sheet-specs.mjs` | Checks component coverage, axes, previews, overrides, and specimen registry. | Reads and combines TypeScript files under `src/workbench/pages/sheet/specimens/registry/`. |
| `scripts/build-site.mjs` | Builds the workbench site and Storybook into `site/`. | Keep its input and output paths aligned. |
| `scripts/architecture-guardrails.cjs` | Checks imports, UI cycles, file-size limits, and `agents/file-size-baseline.json`. | Keep layer prefixes and baseline keys aligned with the final source tree. |
| `package.json` scripts | Defines development, checks, and release commands. | Check every documented `npm run` target against this file. |

Component specs are maintained at `src/workbench/data/component-specs/index.ts` and `component-specs.overrides.ts`; `component-specs.generated.json` is generated.

## Gates

| Command | What it proves |
|---|---|
| `npm run typecheck` | TypeScript project typechecks. |
| `npm run lint` | Sheet spec generation is current, UI practice rules pass, and sheet specs sync. |
| ESLint (`lint:eslint`, unavailable) | No ESLint gate exists: there is no config, script, or dependency, and `typescript-eslint@8.75.0` does not support this repository's TypeScript `^7.0.2`. |
| `npm run test:coverage` | Runs Vitest with coverage; current coverage is statements 51.03% (2477/4854), branches 53.30% (2169/4069), functions 50.95% (853/1674), and lines 51.85% (2296/4428). Floors are 50%, 52%, 50%, and 51%, respectively; each floor is met. |
| `npm run guardrails` | Architecture imports, cycles, deep imports, and file-size budgets pass. |
| `npm run guardrails:selftest` | 21/21 fixture cases pass: 13 negative cases and eight allowed controls, including the over-400-line `test-fixtures/*.ts` exemption. The guardrail must also pass against the live tree. |
| `npm run format:check` | Explicit package source, scripts, configs, and `README.md` match Prettier. It excludes `docs/**/*.md` and `skills/**/*.md`. |
| `npm test` | Runs 28 test files containing 298 cases, plus sheet-spec generator tests. |
| Test source size limit | `scripts/architecture-guardrails.cjs` enforces a 600-line limit for `.test.ts` and `.test.tsx` files. |

`npm run verify:lib` checks existing `dist-lib/` output; it does not build current source. `npm run build:lib` is a release step, not a routine gate.

## Known file-size debt

The production source limit is 400 lines by default. `agents/file-size-baseline.json` contains 40 explicit keyed legacy production thresholds; each key must point to an existing file. `.test.ts` and `.test.tsx` files have a 600-line limit. Files under `**/test-fixtures/**` are exempt from the size budget, as is generated `src/lib/index.ts`.
