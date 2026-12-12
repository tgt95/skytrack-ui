import entries from '@/lib/entries.json'
import { describe, expect, it } from 'vitest'
import generated from '@/workbench/data/component-specs/component-specs.generated.json'
import { SPECS, type ComponentSpec } from '@/workbench/data/component-specs'
import { buildSheetSnippet } from './sheet-snippet'

/**
 * Snippet audit. Copy-JSX must be honest: exported symbols only, real props on
 * the real part, no duplicate JSX attribute. Data comes from the same sources
 * the generator uses (entries.json and the generated spec data).
 */

type ExportEntry = { prefix: string; values: string[]; types: string[] }
type GeneratedPart = { props?: { name: string }[]; axisCandidates: { name: string }[] }
type GeneratedComponent = { parts: GeneratedPart[] }

const manifest = entries as unknown as { subpaths: Record<string, ExportEntry> }
const generatedData = generated as unknown as { components: Record<string, GeneratedComponent> }

const axesSpecs = SPECS.filter((spec) => spec.axes?.length)

/** Default settings the Sheet starts from: each axis' default, else its first value. */
function defaultSettings(spec: ComponentSpec): Record<string, string> {
  return Object.fromEntries((spec.axes ?? []).map((axis) => [axis.name, axis.default ?? axis.values[0]]))
}

function snippetFor(specId: string, overrides: Record<string, string> = {}): string {
  const spec = SPECS.find((item) => item.id === specId)
  if (!spec) throw new Error(`unknown spec ${specId}`)
  return buildSheetSnippet(spec, { ...defaultSettings(spec), ...overrides })
}

/** Every exported value/type the component module declares, from entries.json. */
function declaredExports(componentId: string): { values: Set<string>; types: Set<string> } | undefined {
  const entry = manifest.subpaths[`./${componentId}`]
  return entry ? { values: new Set(entry.values), types: new Set(entry.types) } : undefined
}

/** Props and axis candidates the spec generator collected for every part. */
function documentedProps(componentId: string): Set<string> {
  const names = new Set<string>()
  for (const part of generatedData.components[componentId]?.parts ?? []) {
    for (const prop of part.props ?? []) names.add(prop.name)
    for (const axis of part.axisCandidates) names.add(axis.name)
  }
  return names
}

type ParsedTag = { name: string; attributes: string[] }

const TAG_PATTERN = /(?<![\w>.])<([A-Za-z][\w.]*)((?:[^<>'"]|'[^']*'|"[^"]*"|\{[^{}]*\})*?)\/?>/g
const ATTRIBUTE_PATTERN = /([A-Za-z][\w:.-]*)(?:\s*=\s*(?:'[^']*'|"[^"]*"|\{[^{}]*\}))?/g
const IMPORT_PATTERN = /^import \{ (.+?) \} from '([^']+)'$/gm

function parseTags(snippet: string): ParsedTag[] {
  const tags: ParsedTag[] = []
  for (const match of snippet.matchAll(TAG_PATTERN)) {
    const attributes = [...match[2].matchAll(ATTRIBUTE_PATTERN)].map((attribute) => attribute[1])
    tags.push({ name: match[1], attributes })
  }
  return tags
}

function parseImports(snippet: string): { path: string; values: string[]; types: string[] }[] {
  return [...snippet.matchAll(IMPORT_PATTERN)].map((match) => {
    const names = match[1].split(',').map((name) => name.trim())
    return {
      path: match[2],
      values: names.filter((name) => !name.startsWith('type ')),
      types: names.filter((name) => name.startsWith('type ')).map((name) => name.slice('type '.length))
    }
  })
}

/**
 * Attributes the spec generator does not extract, verified against runtime
 * source. Each entry names the owner and why it is outside generated data.
 * A new or misspelled attribute still fails, because the list is exact.
 */
const PROP_EXCEPTIONS: Record<string, Record<string, string>> = {
  toast: {
    key: 'React list key, not a component prop.',
    toast: 'Required ToastRootProps field; the generator only extracts the cva layout axis.',
    toastManager: 'Base UI Toast.Provider prop for sharing a manager between the region and the caller.'
  },
  'progress-indicator': {
    steps: 'Required ProgressStepIndicatorProps field; the generator did not extract this component.',
    currentStep: 'ProgressStepIndicatorProps field, not extracted by the generator.',
    alignment: 'ProgressStepIndicatorProps field, not extracted by the generator.',
    'aria-label': 'DOM passthrough on the ol element.'
  },
  resizable: {
    orientation: 'ResizablePanelGroup prop from react-resizable-panels.',
    defaultSize: 'ResizablePanel prop from react-resizable-panels.',
    minSize: 'ResizablePanel prop from react-resizable-panels.',
    withHandle: 'ResizableHandleProps boolean; the generator extracted no resizable props.'
  },
  input: {
    placeholder: 'Native input passthrough from Base UI.',
    'aria-label': 'DOM passthrough for the standalone part.'
  },
  'choice-button': {
    'aria-label': 'ChoiceGroup accepts Base UI radio group props, including the accessible name.',
    defaultValue: 'Base UI radio group prop; the generator extracted no ChoiceGroup props.',
    value: 'Base UI radio item prop; the generator only extracted size and selectedVariant.',
    showCheckmark: 'ChoiceButtonProps boolean, not extracted by the generator.'
  },
  toolbar: {
    orientation: 'Base UI toolbar root prop; the generator extracted no Toolbar props.'
  },
  combobox: {
    items: 'Base UI Combobox root prop; the generator extracted no root props.',
    multiple: 'Base UI Combobox root prop for the chips shape.',
    defaultValue: 'Base UI Combobox root prop.',
    value: 'Base UI Combobox item prop.',
    placeholder: 'Base UI Combobox input prop.',
    'aria-label': 'DOM passthrough for the input, clear and trigger controls.',
    side: 'Base UI positioner placement prop.',
    align: 'Base UI positioner placement prop.',
    sideOffset: 'Base UI positioner offset prop.'
  },
  select: {
    defaultValue: 'Base UI Select root prop; the generator extracted no root props.',
    placeholder: 'Base UI Select value placeholder.',
    value: 'Base UI Select item prop.'
  },
  field: {
    placeholder: 'FieldControl renders a native input; the generator only extracted its size prop.'
  },
  'toggle-group': {
    orientation: 'Base UI toggle group root prop; the generator only extracted the cva variant and size axes.'
  },
  search: {
    size: 'SearchProps extends InputProps, so size is real; the generator only extracted appearance.'
  },
  slider: {
    orientation: 'Base UI slider root prop; the generator extracted no Slider props.'
  },
  separator: {
    orientation: 'Base UI separator root prop; the generator extracted no Separator props.'
  },
  'scroll-area': {
    orientation: 'ScrollArea root prop; the generator extracted no ScrollArea props.'
  },
  tabs: {
    orientation: 'Base UI tabs root prop; the generator extracted no Tabs root props.'
  },
  sidebar: {
    collapsible: 'SidebarProps field; the generator only extracted side and variant.'
  }
}

/** Intrinsic elements are not package imports; their attributes are not component props. */
const INTRINSIC_TAGS = new Set(['a', 'button', 'code', 'div', 'li', 'ol', 'p', 'pre', 'span'])

describe('sheet JSX snippets', () => {
  it('uses the documented public export path and selected button props', () => {
    const button = SPECS.find((spec) => spec.id === 'button')!
    const snippet = buildSheetSnippet(button, { variant: 'outline', size: 'lg' })

    expect(snippet).toContain("from 'skytrack-ui/button'")
    expect(snippet).toContain("<Button variant='outline' size='lg' />")
  })

  it('uses composed imports and markup for Field', () => {
    const field = SPECS.find((spec) => spec.id === 'field')!
    const snippet = buildSheetSnippet(field, { orientation: 'horizontal', 'control size': 'sm' })

    expect(snippet).toContain("from 'skytrack-ui/field'")
    expect(snippet).toContain("<FieldRoot orientation='horizontal'>")
    expect(snippet).toContain("<FieldControl size='sm'")
  })

  it('audits every spec that declares axes', () => {
    expect(axesSpecs.length).toBeGreaterThan(0)
    const failures: string[] = []

    for (const spec of axesSpecs) {
      const snippet = buildSheetSnippet(spec, defaultSettings(spec))
      const imports = parseImports(snippet)
      const tags = parseTags(snippet)
      const props = documentedProps(spec.id)
      const exceptions = PROP_EXCEPTIONS[spec.id] ?? {}

      if (imports.length === 0) failures.push(`${spec.id}: snippet has no import`)
      if (tags.length === 0) failures.push(`${spec.id}: snippet has no JSX tag`)

      const importedValues = new Set<string>()
      for (const line of imports) {
        const componentId = line.path.replace(/^skytrack-ui\//, '')
        const declared = declaredExports(componentId)
        if (!declared) {
          failures.push(`${spec.id}: unknown import path ${line.path}`)
          continue
        }
        for (const value of line.values) {
          importedValues.add(value)
          if (!declared.values.has(value)) failures.push(`${spec.id}: ${value} is not exported by ${line.path}`)
        }
        for (const type of line.types) {
          if (!declared.types.has(type)) failures.push(`${spec.id}: type ${type} is not exported by ${line.path}`)
        }
      }

      for (const tag of tags) {
        const repeated = tag.attributes.filter((attribute, index) => tag.attributes.indexOf(attribute) !== index)
        if (repeated.length) failures.push(`${spec.id}: <${tag.name}> repeats ${repeated.join(', ')}`)
        if (INTRINSIC_TAGS.has(tag.name)) continue

        if (!importedValues.has(tag.name)) failures.push(`${spec.id}: <${tag.name}> is not imported`)
        for (const attribute of tag.attributes) {
          if (!props.has(attribute) && !(attribute in exceptions)) {
            failures.push(`${spec.id}: <${tag.name}> ${attribute} is not a documented prop`)
          }
        }
      }
    }

    expect(failures).toEqual([])
  })

  it('audits every axis value for imports, tags and duplicate attributes', () => {
    const failures: string[] = []

    for (const spec of axesSpecs) {
      const defaults = defaultSettings(spec)
      for (const axis of spec.axes ?? []) {
        for (const value of axis.values) {
          const label = `${spec.id} [${axis.name}=${value}]`
          const snippet = buildSheetSnippet(spec, { ...defaults, [axis.name]: value })
          const imports = parseImports(snippet)
          const tags = parseTags(snippet)

          if (imports.length === 0) failures.push(`${label}: snippet has no import`)
          if (tags.length === 0) failures.push(`${label}: snippet has no JSX tag`)

          const importedValues = new Set<string>()
          for (const line of imports) {
            const componentId = line.path.replace(/^skytrack-ui\//, '')
            const declared = declaredExports(componentId)
            if (!declared) {
              failures.push(`${label}: unknown import path ${line.path}`)
              continue
            }
            for (const name of line.values) {
              importedValues.add(name)
              if (!declared.values.has(name)) failures.push(`${label}: ${name} is not exported by ${line.path}`)
            }
            for (const name of line.types) {
              if (!declared.types.has(name)) failures.push(`${label}: type ${name} is not exported by ${line.path}`)
            }
          }

          for (const tag of tags) {
            const repeated = tag.attributes.filter((attribute, index) => tag.attributes.indexOf(attribute) !== index)
            if (repeated.length) failures.push(`${label}: <${tag.name}> repeats ${repeated.join(', ')}`)
            if (INTRINSIC_TAGS.has(tag.name)) continue
            if (!importedValues.has(tag.name)) failures.push(`${label}: <${tag.name}> is not imported`)
          }
        }
      }
    }

    expect(failures).toEqual([])
  })

  it('keeps Code Block free of duplicate attributes', () => {
    const snippet = snippetFor('code-block')

    expect(snippet).toContain("<CodeBlock variant='default' size='default' />")
    expect(snippet.match(/variant=/g)).toHaveLength(1)
    expect(parseImports(snippet).flatMap((line) => line.values)).toEqual(['CodeBlock'])
  })

  it('uses real Toast parts instead of a Toast root', () => {
    const snippet = snippetFor('toast')
    const imported = parseImports(snippet).flatMap((line) => line.values)

    expect(imported).toEqual(
      [
        'ToastAction',
        'ToastClose',
        'ToastContent',
        'ToastDescription',
        'ToastProvider',
        'ToastRoot',
        'ToastTitle',
        'ToastViewport',
        'createToastManager',
        'useToastManager'
      ].sort()
    )
    expect(imported).not.toContain('Toast')
    expect(snippet).toContain('<ToastProvider toastManager={toastManager}>')
    expect(snippet).toContain("<ToastRoot key={toast.id} toast={toast} layout='stacked'>")
    expect(snippet).toContain("<ToastAction variant='outline' size='default' />")
    expect(snippet).toContain("<ToastClose variant='outline' size='default' />")
    expect(snippet).toContain("type: 'success'")
  })

  it('uses the exported ProgressStepIndicator with real props', () => {
    const snippet = snippetFor('progress-indicator')
    const imported = parseImports(snippet).flatMap((line) => line.values)

    expect(imported).toEqual(['ProgressStepIndicator'])
    expect(snippet).toContain('<ProgressStepIndicator')
    expect(snippet).toContain("orientation='horizontal'")
    expect(snippet).toContain("alignment='start'")
    expect(snippet).not.toContain('mode=')
  })

  it('composes Resizable with a boolean withHandle on the handle', () => {
    const snippet = snippetFor('resizable')
    const imported = parseImports(snippet).flatMap((line) => line.values)

    expect(imported).toEqual(['ResizableHandle', 'ResizablePanel', 'ResizablePanelGroup'])
    expect(snippet).toContain("<ResizablePanelGroup orientation='horizontal'>")
    expect(snippet).toContain('<ResizablePanel')
    expect(snippet).toContain('<ResizableHandle withHandle={false} />')
    expect(snippetFor('resizable', { withHandle: 'true' })).toContain('<ResizableHandle withHandle={true} />')
    expect(snippet).not.toContain("withHandle='")
  })

  it('maps Input adornments to start/end slots', () => {
    const plain = snippetFor('input')

    expect(plain).toContain('<Input')
    expect(plain).toContain("size='default'")
    expect(plain).not.toMatch(/\badornment=/)
    expect(plain).not.toMatch(/\bposition=/)

    const both = snippetFor('input', { adornment: 'both' })
    expect(both).toContain('startAdornment=')
    expect(both).toContain('endAdornment=')
  })

  it('maps Choice Button checkmark to showCheckmark', () => {
    const snippet = snippetFor('choice-button')

    expect(snippet).toContain('<ChoiceButton')
    expect(snippet).toContain("size='default'")
    expect(snippet).toContain("selectedVariant='default'")
    expect(snippet).toContain('showCheckmark={true}')
    expect(snippet).not.toContain("checkmark='shown'")
    expect(snippetFor('choice-button', { checkmark: 'hidden' })).toContain('showCheckmark={false}')
  })

  it('puts isActivated on ToolbarButton and orientation on Toolbar', () => {
    const snippet = snippetFor('toolbar')

    expect(snippet).toContain("<Toolbar orientation='horizontal'>")
    expect(snippet).toContain("<ToolbarButton size='default' isActivated={false}>")
    expect(snippet).not.toContain('<Toolbar isActivated')
    expect(snippet).not.toContain("isActivated='")
  })

  it('puts Combobox shape on ComboboxInputGroup', () => {
    const snippet = snippetFor('combobox')

    expect(snippet).toContain('<Combobox items={fruits}>')
    expect(snippet).toContain("<ComboboxInputGroup size='default'>")
    expect(snippet).not.toContain('<Combobox shape=')
    expect(snippet).not.toContain("shape='input'")
    expect(snippetFor('combobox', { shape: 'chips' })).toContain("<ComboboxInputGroup size='default' shape='chips'>")
  })

  it('selects the real Date Picker variant from mode', () => {
    expect(snippetFor('date-picker')).toContain("<DatePicker placeholder='Select a date' />")
    expect(snippetFor('date-picker')).not.toContain('mode=')
    expect(snippetFor('date-picker', { mode: 'range' })).toContain('<DateRangePicker')
    expect(snippetFor('date-picker', { mode: 'week' })).toContain('<DateWeekPicker')
  })
})
