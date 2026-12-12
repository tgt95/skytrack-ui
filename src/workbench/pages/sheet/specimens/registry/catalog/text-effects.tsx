import { ScrambledText } from '@/components/ui/scrambled-text'
import { ShinyText } from '@/components/ui/shiny-text'
import type { ComponentSpecimens } from '@/workbench/pages/sheet/specimens/registry/types'

export const textEffectSpecimens: Record<string, ComponentSpecimens> = {
  'shiny-text': {
    states: (state) => (
      <ShinyText
        trigger={state === 'hover' ? 'hover' : state === 'in-view' ? 'view' : 'loop'}
        disabled={state === 'disabled' || state === 'reduced motion'}
        className='text-xl font-medium'
      >
        Flight planning
      </ShinyText>
    )
  },
  'scrambled-text': {
    states: (state) => (
      <div className={state === 'reduced motion' ? 'pointer-events-none' : undefined}>
        <ScrambledText intro={state === 'intro reveal'} className='text-xl font-medium'>
          Mission control
        </ScrambledText>
      </div>
    )
  }
}
