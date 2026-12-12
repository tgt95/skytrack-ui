import { ShinyText } from '@/components/ui/shiny-text'
import type { DemoMeta } from '@/workbench/shared/demo'

export const demo: DemoMeta = {
  id: 'shiny-text',
  title: 'Shiny Text',
  description: 'A soft highlight sweeps across text.',
  group: 'Text Effects',
  variants: [
    {
      name: 'Loop',
      render: () => <ShinyText className='text-2xl font-semibold'>Flight planning</ShinyText>
    },
    {
      name: 'On hover',
      render: () => (
        <ShinyText trigger='hover' shineColor='var(--primary)' className='cursor-default text-xl font-medium'>
          Hover to reveal
        </ShinyText>
      )
    },
    {
      name: 'On view',
      render: () => (
        <ShinyText trigger='view' speed={1.5} shineWidth={24} className='text-lg'>
          Appears when in view
        </ShinyText>
      )
    }
  ]
}
