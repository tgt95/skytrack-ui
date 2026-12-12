# Gate commands

Run gates in this order. A worker may not claim a gate it did not run. Successful `tsc` checks may be silent; for those, the expected green result is exit status 0.

| Command | Proves | Expected green output |
|---|---|---|
| `npm run typecheck` | TypeScript project compiles. | No diagnostics; exit 0. |
| `npm run lint` | Generated sheet specs are current, UI practices pass, and sheet specs sync. | `PASS  generated sheet spec data matches <N> component sources`, `PASS  audited accessibility, shared-helper, type-safety, and class-name rules`, then `PASS  all <N> UI components: coverage, axis drift, preview coverage, and spec fields are in sync`; exit 0. |
| ESLint (`lint:eslint`, unavailable) | No ESLint command or gate is configured. | Do not run or claim this gate; the repository has no ESLint config, script, or dependency, and its TypeScript version is outside the `typescript-eslint@8.75.0` peer range. |
| `npm run test:coverage` | Vitest runs with statement, branch, function, and line coverage thresholds. | Current: statements 51.03% (2477/4854), branches 53.30% (2169/4069), functions 50.95% (853/1674), lines 51.85% (2296/4428). Floors are 50%, 52%, 50%, and 51%, respectively; each floor is met; exit 0. |
| `npm run guardrails` | Source import boundaries, cycles, file-size budgets, and deep imports pass. | `PASS  file-size budgets, import cycles, layer boundaries and deep imports`; exit 0. |
| `npm run guardrails:selftest` | Negative fixtures are caught and the allowed directions pass. | `Self-test cases: 21/21 passed` (13 negative cases and eight allowed controls, including the over-400-line `test-fixtures/*.ts` exemption); exit 0. |
| `npm run format:check` | Explicit source, script, config, and README globs are formatted. | `All matched files use Prettier code style!`; exit 0. Markdown in `docs/` and `skills/` is outside the configured globs. |
| Test file size limit | `.test.ts` and `.test.tsx` files are limited to 600 lines by the architecture guardrail. | Guardrail rejects files above 600 lines; 600-line files are allowed. |
| Production file size budget | Production files default to 400 lines; keyed legacy files may exceed that limit. | `**/test-fixtures/**` and generated `src/lib/index.ts` are exempt. |
| `npm test` | Vitest suite and sheet-spec generator tests pass. | `Test Files 28 passed`, `Tests 298 passed`, then TAP `ℹ fail 0`; exit 0. |

ESLint is unavailable: this repository has no ESLint config, script, or dependency. Do not run or claim an ESLint gate. `typescript-eslint@8.75.0` peers on TypeScript `>=4.8.4 <6.1.0`, while this repository uses TypeScript `^7.0.2`.

`npm run verify:lib` is a separate check of existing `dist-lib/` output, not a source build. `npm run build:lib` is reserved for release validation.
