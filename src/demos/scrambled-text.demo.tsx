import { ScrambledText } from '@/components/ui/scrambled-text'
import type { DemoMeta } from '@/workbench/shared/demo'

export const demo: DemoMeta = {
  id: 'scrambled-text',
  title: 'Scrambled Text',
  description: 'Characters resolve around the pointer.',
  group: 'Text Effects',
  variants: [
    {
      name: 'Intro reveal',
      render: () => <ScrambledText className='text-2xl font-semibold'>Mission control</ScrambledText>
    },
    {
      name: 'Pointer radius',
      render: () => (
        <ScrambledText radius={150} duration={0.8} className='text-xl'>
          Move across the text
        </ScrambledText>
      )
    },
    {
      name: 'Static',
      render: () => (
        <ScrambledText intro={false} className='text-lg'>
          No entrance animation
        </ScrambledText>
      )
    }
  ]
}
