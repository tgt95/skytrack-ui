# New component

Add `src/components/ui/<name>.tsx` and `src/demos/<name>.demo.tsx`. Add the matching component guide under `skills/skytrack-ui/references/knowledge/components/` because `npm run lint` checks guide coverage.

Then run:

1. `npm run generate:exports`
2. Regenerate stories with `scripts/generate-stories.mjs`.
3. `npm run generate:sheet-specs`
4. The gates in [gate commands](gate-commands.md)

`package.json#exports` is the public package contract and is maintained/checked separately from the generated `src/lib/index.ts` and `src/lib/entries.json`. The current export map has 62 component subpaths. Confirm its state in `package.json#exports` and `src/lib/entries.json` before making a public API change.
