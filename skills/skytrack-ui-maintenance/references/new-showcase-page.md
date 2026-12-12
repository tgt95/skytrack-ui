# New showcase page

Create the page entry at `src/workbench/pages/<name>/index.tsx`. Page-local modules go under the same `pages/<name>/` directory. Compose the page from `src/workbench/routing/route-content.tsx` and register its selectable view in `src/workbench/shell/registry.ts`.

The exact page import allowances enforced by `scripts/architecture-guardrails.cjs` are: pages may import UI, lib, shell, shared, assets, data, the tools toolkit, its own page subtree, and non-workbench packages. They may not import routing or another page outside the tools toolkit. Page `.test.ts` and `.test.tsx` files may import `@/workbench/testing/**` for the shared test harness. Run `npm run guardrails` against the completed tree to check these boundaries.
