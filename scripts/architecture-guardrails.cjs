#!/usr/bin/env node
/**
 * Architecture guardrails for the skytrack-ui package.
 *
 * Enforces the package architecture rules:
 *   1. File-size budgets never grow beyond the recorded baseline.
 *   2. No import cycles between files in src/components/ui.
 *   3. UI components and src/lib never import src/workbench or src/demos.
 *   4. No deep imports under @/components/ui/<name>/... .
 *   5. No parsed import specifier begins with ../.
 *   6. Workbench shell, shared, data, and pages follow their layer rules, including page data/toolkit and test-harness allowances.
 *   7. Only src/main.tsx and src/workbench/testing/** may import routing/**.
 *   8. Sheet specimen family catalogs and configured renderers stay together under registry/families/**.
 *
 * Run `npm run guardrails:selftest` to check negative fixtures and permitted
 * shell/page directions without depending on the live source tree.
 */
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const baselinePath = path.join(root, 'agents', 'file-size-baseline.json')
const TEST_MAX_LINES = 600

function listSourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return listSourceFiles(full)
    return /\.(ts|tsx|css)$/.test(entry.name) ? [full] : []
  })
}

function toRelative(file) {
  return path.relative(root, file).split(path.sep).join('/')
}

function parseImports(source) {
  const imports = new Set()
  const patterns = [/from\s+['"]([^'"]+)['"]/g, /import\s+['"]([^'"]+)['"]/g, /import\s*\(\s*['"]([^'"]+)['"]\s*\)/g]
  for (const pattern of patterns) {
    for (const match of source.matchAll(pattern)) imports.add(match[1])
  }
  return [...imports]
}

function resolveFromFile(file, specifier) {
  if (specifier.startsWith('@/')) return `src/${specifier.slice(2)}`
  if (!specifier.startsWith('.')) return null
  return path.posix.normalize(path.posix.join(path.posix.dirname(file), specifier))
}

function uiId(file) {
  const match = /^src\/components\/ui\/([^/]+?)(?:\.tsx)?$/.exec(file)
  return match ? match[1] : null
}

function hasCycle(edges) {
  const state = new Map()
  const stack = []
  let found = null

  function visit(id) {
    if (found) return
    if (state.get(id) === 'visiting') {
      const start = stack.indexOf(id)
      found = [...stack.slice(start), id]
      return
    }
    if (state.get(id) === 'done') return
    state.set(id, 'visiting')
    stack.push(id)
    for (const next of edges.get(id) ?? []) visit(next)
    stack.pop()
    state.set(id, 'done')
  }

  for (const id of edges.keys()) visit(id)
  return found
}

function matchesGlob(relative, pattern) {
  const escaped = pattern
    .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
    .replace(/\*\*/g, '\u0000')
    .replace(/\*/g, '[^/]*')
    .replace(/\u0000/g, '.*')
  return new RegExp(`^${escaped}$`).test(relative)
}

const LAYER_RULES = [
  {
    name: 'shell',
    prefix: 'src/workbench/shell/',
    allowed: ['@/workbench/shell', '@/workbench/shared', '@/components/ui', '@/lib'],
    message: 'workbench/shell may import only shell, shared, UI, lib, and non-workbench packages'
  },
  {
    name: 'shared',
    prefix: 'src/workbench/shared/',
    allowed: ['@/workbench/shared', '@/components/ui', '@/lib'],
    message: 'workbench/shared must stay a leaf'
  },
  {
    name: 'data',
    prefix: 'src/workbench/data/',
    allowed: ['@/workbench/data', '@/components/ui', '@/lib'],
    message: 'workbench/data must stay a leaf'
  },
  {
    name: 'pages',
    prefix: 'src/workbench/pages/',
    allowed: [
      '@/components/ui',
      '@/lib',
      '@/workbench/shell',
      '@/workbench/shared',
      '@/workbench/assets',
      '@/workbench/data',
      '@/workbench/pages/tools'
    ],
    message:
      'workbench/pages may import UI, lib, shell, shared, assets, data, the tools toolkit, its own page, and non-workbench packages'
  }
]

function matchesAllowed(specifier, prefix) {
  return specifier === prefix || specifier.startsWith(`${prefix}/`)
}

function analyze({ files, baseline, existingPaths = new Set(files.map((file) => file.path)) }) {
  const failures = []
  const exclusionPatterns = baseline.exclude ?? []
  const exclusions = new Set(exclusionPatterns.filter((pattern) => !pattern.includes('*')))
  const edges = new Map()

  for (const relative of [...Object.keys(baseline.thresholds), ...exclusions]) {
    if (!existingPaths.has(relative)) {
      failures.push(`baseline key points at a missing file: ${relative} (drop or remap it)`)
    }
  }

  for (const file of files) {
    const relative = file.path
    if (
      relative.startsWith('src/workbench/pages/sheet/specimens/registry/catalog/') ||
      relative.startsWith('src/workbench/pages/sheet/specimens/registry/dispatch/')
    ) {
      failures.push(
        `${relative}: keep each Sheet specimen family's catalog and configured renderer together under registry/families/`
      )
    }
    if (exclusions.has(relative)) continue

    const lines = file.content.split(/\r?\n/).length
    const isTestFile = /\.test\.tsx?$/.test(relative)
    const isSizeBudgetExcluded = exclusionPatterns.some((pattern) => matchesGlob(relative, pattern))
    const budget = isTestFile ? TEST_MAX_LINES : (baseline.thresholds[relative] ?? baseline.defaultMaxLines)
    if (!isSizeBudgetExcluded && lines > budget) {
      failures.push(
        isTestFile
          ? `${relative}: test file exceeds its 600-line budget; split it by behaviour`
          : `${relative}: ${lines} lines exceeds the ${budget}-line budget`
      )
    }

    const id = uiId(relative)
    if (id) {
      const targets = new Set()
      for (const specifier of parseImports(file.content)) {
        const resolved = resolveFromFile(relative, specifier)
        const target = resolved ? uiId(resolved) : null
        if (target) targets.add(target)
      }
      edges.set(id, targets)
    }
  }

  const cycle = hasCycle(edges)
  if (cycle) failures.push(`import cycle between UI components: ${cycle.join(' -> ')}`)

  for (const file of files) {
    const relative = file.path
    const isUi = relative.startsWith('src/components/ui/')
    const isLib = relative.startsWith('src/lib/')
    const isRouting = relative.startsWith('src/workbench/routing/')
    const isRoutingCaller = relative === 'src/main.tsx' || relative.startsWith('src/workbench/testing/')
    const isTestFile = /\.test\.tsx?$/.test(relative)
    const pageMatch = /^src\/workbench\/pages\/([^/]+)\//.exec(relative)

    for (const specifier of parseImports(file.content)) {
      const resolved = resolveFromFile(relative, specifier)
      if (specifier.startsWith('../')) {
        failures.push(`${relative}: relative import must not climb out of its folder to ${resolved} (${specifier})`)
      }

      const layer = LAYER_RULES.find((rule) => relative.startsWith(rule.prefix))
      if (layer && specifier.startsWith('@/workbench/')) {
        const isOwnPage =
          layer.name === 'pages' && pageMatch && matchesAllowed(specifier, `@/workbench/pages/${pageMatch[1]}`)
        const isTestHarness = layer.name === 'pages' && isTestFile && matchesAllowed(specifier, '@/workbench/testing')
        const isAllowed =
          layer.allowed.some((prefix) => matchesAllowed(specifier, prefix)) || isOwnPage || isTestHarness
        if (!isAllowed) failures.push(`${relative}: ${layer.message} (${specifier})`)
      }

      if (/^@\/workbench\/routing(?:\/|$)/.test(specifier) && !isRouting && !isRoutingCaller) {
        failures.push(
          `${relative}: only src/main.tsx and workbench/testing may import workbench/routing (${specifier})`
        )
      }

      if ((isUi || isLib) && resolved && /^src\/(workbench|demos)(\/|$)/.test(resolved)) {
        failures.push(`${relative}: must not import ${resolved} (${specifier})`)
      }
      if ((isUi || isLib) && /^@\/components\/ui\/[^'"]+\//.test(specifier)) {
        failures.push(`${relative}: deep import ${specifier}; use the public component module`)
      }
    }
  }

  return failures
}

function loadRepository() {
  const baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8'))
  const baselinePaths = [...Object.keys(baseline.thresholds), ...(baseline.exclude ?? [])]
  const files = listSourceFiles(path.join(root, 'src')).map((file) => ({
    path: toRelative(file),
    content: fs.readFileSync(file, 'utf8')
  }))
  const existingPaths = new Set(baselinePaths.filter((relative) => fs.existsSync(path.join(root, relative))))
  return { files, baseline, existingPaths }
}

function fixture(path, content) {
  return { path, content }
}

function runSelfTest() {
  const baseline = { defaultMaxLines: 500, thresholds: {}, exclude: [] }
  const cases = [
    {
      name: 'import cycle',
      files: [
        fixture('src/components/ui/a.tsx', "import { B } from '@/components/ui/b'"),
        fixture('src/components/ui/b.tsx', "import { A } from '@/components/ui/a'")
      ],
      expected: /import cycle/
    },
    {
      name: 'wrong layer',
      files: [fixture('src/components/ui/a.tsx', "import { x } from '@/workbench/shared/demo'")],
      expected: /must not import src\/workbench.*@\/workbench\/shared\/demo/
    },
    {
      name: 'deep import',
      files: [fixture('src/components/ui/a.tsx', "import { x } from '@/components/ui/button/parts'")],
      expected: /deep import/
    },
    {
      name: 'split Sheet specimen registry',
      files: [fixture('src/workbench/pages/sheet/specimens/registry/dispatch/forms.tsx', '')],
      expected: /keep each Sheet specimen family's catalog and configured renderer together under registry\/families\//
    },
    {
      name: 'relative climb inside src',
      files: [fixture('src/workbench/shell/a.tsx', "import { x } from '../pages/sheet'")],
      expected: /relative import must not climb.*\.\.\//
    },
    {
      name: 'relative climb outside src',
      files: [fixture('scripts/a.ts', "import packageJson from '../../../package.json?raw'")],
      expected: /scripts\/a\.ts: relative import must not climb.*\.\.\//
    },
    {
      name: 'page imports page',
      files: [fixture('src/workbench/pages/sheet/a.tsx', "import { x } from '@/workbench/pages/catalog'")],
      expected: /workbench\/pages may import.*@\/workbench\/pages\/catalog/
    },
    {
      name: 'page imports routing',
      files: [fixture('src/workbench/pages/home/a.tsx', "import { x } from '@/workbench/routing/route-content'")],
      expected: /workbench\/pages may import.*@\/workbench\/routing/
    },
    {
      name: 'shell imports page',
      files: [fixture('src/workbench/shell/a.tsx', "import { x } from '@/workbench/pages/tools/index'")],
      expected: /workbench\/shell may import.*@\/workbench\/pages/
    },
    {
      name: 'shared is a leaf',
      files: [fixture('src/workbench/shared/a.tsx', "import { x } from '@/workbench/pages/sheet'")],
      expected: /workbench\/shared must stay a leaf.*@\/workbench\/pages/
    },
    {
      name: 'data is a leaf',
      files: [fixture('src/workbench/data/component-specs/a.ts', "import { x } from '@/workbench/shared/demo'")],
      expected: /workbench\/data must stay a leaf.*@\/workbench\/shared/
    },
    {
      name: 'routing import outside allowed callers',
      files: [fixture('src/workbench/shell/a.tsx', "import { App } from '@/workbench/routing/App'")],
      expected: /only src\/main\.tsx and workbench\/testing.*@\/workbench\/routing\/App/
    },
    {
      name: 'test file exceeds 600-line budget',
      files: [fixture('src/workbench/pages/sheet/large.test.tsx', Array(601).fill('line').join('\n'))],
      expected: /test file exceeds its 600-line budget; split it by behaviour/
    },
    {
      name: 'missing baseline paths',
      files: [fixture('src/workbench/pages/sheet/a.tsx', '')],
      baseline: {
        defaultMaxLines: 500,
        thresholds: { 'src/workbench/pages/sheet/missing.tsx': 450 },
        exclude: ['src/workbench/pages/sheet/missing-excluded.tsx']
      },
      expected: [
        /baseline key points at a missing file: src\/workbench\/pages\/sheet\/missing\.tsx \(drop or remap it\)/,
        /baseline key points at a missing file: src\/workbench\/pages\/sheet\/missing-excluded\.tsx \(drop or remap it\)/
      ]
    }
  ]

  let failed = 0
  for (const testCase of cases) {
    const failures = analyze({ files: testCase.files, baseline: testCase.baseline ?? baseline })
    const expected = Array.isArray(testCase.expected) ? testCase.expected : [testCase.expected]
    if (!expected.every((pattern) => failures.some((failure) => pattern.test(failure)))) {
      failed += 1
      console.error(`FAIL  self-test ${testCase.name} was not caught`)
    } else {
      console.log(`PASS  self-test ${testCase.name}`)
    }
  }
  const positiveCases = [
    {
      name: 'co-located Sheet specimen family',
      files: [fixture('src/workbench/pages/sheet/specimens/registry/families/forms.tsx', '')]
    },
    {
      name: 'allowed page directions',
      files: [
        fixture(
          'src/workbench/pages/sheet/a.tsx',
          "import { Button } from '@/components/ui/button'\nimport { utils } from '@/lib/utils'\nimport { header } from '@/workbench/shell/page-header'\nimport { demo } from '@/workbench/shared/demo'\nimport { api } from '@/workbench/pages/sheet/api-reference'"
        )
      ]
    },
    {
      name: 'allowed shell directions',
      files: [
        fixture(
          'src/workbench/shell/a.tsx',
          "import { demo } from '@/workbench/shared/demo'\nimport { header } from '@/workbench/shell/page-header'\nimport { Button } from '@/components/ui/button'\nimport { cn } from '@/lib/utils'\nimport React from 'react'"
        )
      ]
    },
    {
      name: 'page reads data',
      files: [fixture('src/workbench/pages/sheet/a.tsx', "import { specs } from '@/workbench/data/component-specs'")]
    },
    {
      name: 'page composes tools toolkit',
      files: [
        fixture(
          'src/workbench/pages/foundations/a.tsx',
          "import { TokenBrowser } from '@/workbench/pages/tools/token-browser'"
        )
      ]
    },
    {
      name: 'page test uses harness',
      files: [
        fixture('src/workbench/pages/sheet/a.test.tsx', "import { renderDemo } from '@/workbench/testing/demo-harness'")
      ]
    },
    {
      name: 'test file within 600-line budget',
      files: [fixture('src/workbench/pages/sheet/within-budget.test.ts', Array(600).fill('line').join('\n'))]
    },
    {
      name: 'test fixture exempt from production size budget',
      files: [
        fixture('src/workbench/pages/patterns/test-fixtures/large-fixture.ts', Array(401).fill('line').join('\n'))
      ],
      baseline: { defaultMaxLines: 400, thresholds: {}, exclude: ['**/test-fixtures/**'] }
    },
    {
      name: 'baseline paths exist',
      files: [fixture('src/workbench/pages/sheet/a.tsx', ''), fixture('src/workbench/pages/sheet/excluded.tsx', '')],
      baseline: {
        defaultMaxLines: 500,
        thresholds: { 'src/workbench/pages/sheet/a.tsx': 500 },
        exclude: ['src/workbench/pages/sheet/excluded.tsx']
      }
    }
  ]
  for (const testCase of positiveCases) {
    const failures = analyze({ files: testCase.files, baseline: testCase.baseline ?? baseline })
    if (failures.length) {
      failed += 1
      console.error(`FAIL  self-test ${testCase.name}: ${failures.join('; ')}`)
    } else {
      console.log(`PASS  self-test ${testCase.name}`)
    }
  }
  console.log(
    `Self-test cases: ${cases.length + positiveCases.length - failed}/${cases.length + positiveCases.length} passed`
  )
  if (failed) process.exitCode = 1
}

if (process.argv.includes('--self-test')) {
  runSelfTest()
} else {
  const failures = analyze(loadRepository())
  if (failures.length) {
    console.error(failures.map((failure) => `FAIL  ${failure}`).join('\n'))
    process.exitCode = 1
  } else {
    console.log('PASS  file-size budgets, import cycles, layer boundaries, deep imports and Sheet specimen families')
  }
}
