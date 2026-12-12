import { Alert, AlertDescription } from '@/components/ui/alert'
import { InlineLoading } from '@/components/ui/inline-loading'
import type { DemoMeta } from '@/workbench/shared/demo'

export const demo: DemoMeta = {
  id: 'inline-loading',
  title: 'Inline Loading',
  description: 'Local status feedback for short operations, with an optional completion state.',
  group: 'Data Display',
  variants: [
    {
      name: 'Active',
      render: () => <InlineLoading label='Saving mission…' />
    },
    {
      name: 'Finished',
      render: () => <InlineLoading status='finished' successLabel='Mission saved' />
    },
    {
      name: 'Inactive',
      render: () => <InlineLoading status='inactive' label='Saving mission…' />
    },
    {
      name: 'Error',
      render: () => (
        <Alert variant='destructive' role='alert' className='w-full max-w-sm'>
          <AlertDescription>Mission save failed.</AlertDescription>
        </Alert>
      )
    }
  ]
}
