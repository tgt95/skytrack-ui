---
name: skytrack-ui-maintenance
description: Use when adding, moving, or removing files in this package; fixing import-layer violations; regenerating exports, stories, or sheet specs; or running the package gates.
---

# skytrack-ui maintenance

## When to use

Use this skill for package structure changes, import-boundary fixes, generated package artifacts, and their validation. For component API and design usage, route to the component expertise in [`../skytrack-ui/SKILL.md`](../skytrack-ui/SKILL.md).

## Hard rules

1. `package.json#exports` is the public API contract. Internal moves must preserve it.
2. Use `@/` aliases for source imports and `@root/` for package-root assets. Keep `import.meta.glob` patterns relative as described in [import policy](references/import-policy.md).
3. Keep one writer per path. Coordinate before another worker edits a path you own.
4. In the Sheet specimen registry, keep each family's axis/state catalog and configured renderer together in `registry/families/<family>.tsx`; the root registry composes families. `npm run guardrails` rejects the old parallel `catalog/` and `dispatch/` trees.
5. Treat `archived/` as reference-only. Do not import archived files into active source; keep active theme tokens in `src/index.css`.

## Work loop

**Locate → decide the layer → move → rewire → regenerate → gate.** Use the move checklist before changing paths, then run the applicable generators and gates.

## Reference router

| Need                                              | Read                                                 |
| ------------------------------------------------- | ---------------------------------------------------- |
| Find a file's layer and its allowed edges         | [Structure map](references/structure-map.md)         |
| Resolve an import violation or relative exception | [Import policy](references/import-policy.md)         |
| Move or remove a file safely                      | [Move playbook](references/move-playbook.md)         |
| Choose and run package checks                     | [Gate commands](references/gate-commands.md)         |
| Add a public component and demo                   | [New component](references/new-component.md)         |
| Add a showcase view                               | [New showcase page](references/new-showcase-page.md) |
