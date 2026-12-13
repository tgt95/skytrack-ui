# Import policy

Use `@/...` aliases for source imports and `@root/...` for package-root assets. The guardrail rejects every parsed `../` specifier, UI/lib imports from `src/workbench` or `src/demos`, UI deep imports, layer violations, routing imports from unauthorized callers, UI cycles, file-size overruns, and split Sheet specimen catalog/dispatch trees. These rules are fixture-verified; run `npm run guardrails` against the live tree and require it to pass.

The exact messages come from `scripts/architecture-guardrails.cjs`; each layer violation names the importing file and specifier:

- `relative import must not climb out of its folder to ...`
- `workbench/shell may import only shell, shared, UI, lib, and non-workbench packages (...)`
- `workbench/shared must stay a leaf (...)`
- `workbench/data must stay a leaf (...)`
- `workbench/pages may import UI, lib, shell, shared, assets, data, the tools toolkit, its own page, and non-workbench packages (...)`
- `only src/main.tsx and workbench/testing may import workbench/routing (...)`
- `deep import ...; use the public component module`

## Layer rules

- `shell/**` may import `@/workbench/shell`, `@/workbench/shared`, `@/components/ui`, `@/lib`, and non-workbench packages. It cannot import pages, routing, data, or assets.
- `shared/**` may import `@/workbench/shared`, `@/components/ui`, `@/lib`, and non-workbench packages. It cannot import shell, routing, pages, data, or assets.
- `data/**` may import `@/workbench/data`, `@/components/ui`, `@/lib`, and non-workbench packages. It cannot import shell, routing, pages, shared, or assets.
- `pages/<name>/**` may import UI, lib, shell, shared, assets, `@/workbench/data/**`, the `@/workbench/pages/tools/**` toolkit, its own `@/workbench/pages/<name>` subtree, and non-workbench packages. It cannot import routing or another page outside the tools toolkit. Page `.test.ts` and `.test.tsx` files may import `@/workbench/testing/**` for the shared test harness.
- Only `src/main.tsx` and `src/workbench/testing/**` may import `@/workbench/routing/**`; routing files are exempt.

## Allowed relative forms

Same-folder imports such as `./button-helpers` and `import.meta.glob` patterns are relative exceptions. Vite does not resolve aliases in glob patterns, so recalculate their depth after a move. The final tree has globs in five files: `src/workbench/shell/registry.ts` and `src/workbench/testing/demo-harness.tsx` target `src/demos/*.demo.tsx`; `src/workbench/pages/sheet/sheet-snippet.ts` targets `src/lib/entries.json`; `src/workbench/shared/guidelines/index.ts` targets the knowledge markdown files under `skills/skytrack-ui/references/knowledge/` (including its designer and components subdirectories); and `src/workbench/pages/guidelines/index.ts` targets `src/workbench/pages/guidelines/practices/designer-practices-*.tsx`.

Package-root `?raw` assets use `@root/`, for example `@root/public/skytrack-logo-full.svg?raw`, `@root/CHANGELOG.md?raw`, and `@root/package.json?raw`. Workbench source assets can use aliases such as `@/workbench/assets/MiniPro_A8mini_blueprint_static.svg?raw`.

## Fix a violation

1. Identify the importing file and target layer with `rg --files` and `rg`.
2. Rewire the source import with `@/` and keep the target within the layer's allowed imports.
3. If the import is a glob, preserve its relative form and recalculate its depth. Keep package-root assets under `@root/`.
4. Run the applicable commands in [gate commands](gate-commands.md). The live-tree guardrail is meaningful only after the source move is complete.
