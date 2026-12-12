# Move playbook

For a move or removal, follow this order:

1. Pick the target layer using [structure-map](structure-map.md).
2. If you move a page, keep it inside its `pages/<name>/` folder; do not promote page-local content to `shared/`.
   Pages may read `workbench/data/**` and compose the `pages/tools/**` toolkit; imports from other page families and routing remain forbidden. Page test files may use `workbench/testing/**`.
3. Move the file with `mv` and preserve its contents.
4. Find every importer of the old specifier with `rg`.
5. Rewire source imports to `@/` aliases; retain only approved relative forms.
6. Recompute relative glob paths from the moved file's depth; package-root assets keep the `@root/` alias.
7. Rename any matching path key in `agents/file-size-baseline.json`.
8. Update the owning script's source/output path when it refers to the moved file.
9. Run `npm run generate:exports` when component modules change. For a path-only move with the same public exports, expect an empty generated diff.
10. If demos changed, regenerate stories with the repository generator at `scripts/generate-stories.mjs`.
11. Run the gates in [gate commands](gate-commands.md) in order.

The page import allowances are fixture-verified until the Leader runs the guardrail against the completed live tree.

Keep `package.json#exports` stable for internal moves. If a public subpath must change, treat it as an API change and get the package owner’s decision before editing the contract.
