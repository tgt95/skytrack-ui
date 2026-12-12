export type SheetAnatomyFact = {
  label: string
  value: string
  source: string[]
}

/** Source class facts only. Values are not browser-computed pixel measurements. */
export const sheetAnatomyByComponent: Record<string, SheetAnatomyFact[]> = {
  button: [
    {
      label: 'Control heights',
      value: 'xs h-6 · sm h-8 · default h-10 · lg h-12',
      source: ['src/lib/control-sizes.ts', 'src/lib/button-variants.ts']
    },
    {
      label: 'Icon button classes',
      value:
        'icon size-10 / svg size-4 · icon-xs size-6 / svg size-3.5 · icon-sm size-8 / svg size-4 · icon-lg size-12 / svg size-5',
      source: ['src/lib/button-variants.ts']
    }
  ],
  input: [
    {
      label: 'Control heights',
      value: 'xs h-6 · sm h-8 · default h-10 · lg h-12',
      source: ['src/lib/control-sizes.ts', 'src/components/ui/input.tsx']
    }
  ],
  field: [
    { label: 'Label to control gap', value: 'gap-1', source: ['src/components/ui/field.tsx'] },
    { label: 'Field group gap', value: 'gap-4', source: ['src/components/ui/field.tsx'] },
    { label: 'Field row gap', value: 'gap-3', source: ['src/components/ui/field.tsx'] }
  ],
  card: [
    {
      label: 'Padding classes',
      value: 'sm p-4 · md p-6 · lg p-8',
      source: ['src/components/ui/card.tsx']
    },
    { label: 'Content gap', value: 'gap-4', source: ['src/components/ui/card.tsx'] },
    { label: 'Heading row', value: 'h-10 · gap-3', source: ['src/components/ui/card.tsx'] },
    { label: 'Title typography class', value: 'h4', source: ['src/components/ui/card.tsx'] }
  ],
  badge: [
    {
      label: 'Default size classes',
      value: 'h-5 · min-w-5 · px-1.5 · text-xs',
      source: ['src/components/ui/badge.tsx']
    },
    {
      label: 'Small size classes',
      value: 'h-4 · min-w-4 · px-1 · text-[11px]',
      source: ['src/components/ui/badge.tsx']
    }
  ]
}
