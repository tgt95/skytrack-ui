import { CircleNotchIcon } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { InlineLoading } from '@/components/ui/inline-loading'
import type { DemoMeta } from '@/workbench/shared/demo'

export const demo: DemoMeta = {
  id: 'spinner',
  title: 'Spinner',
  description: 'An indeterminate indicator for active work.',
  group: 'Data Display',
  variants: [
    {
      name: 'Default',
      render: () => <Spinner />
    },
    {
      name: 'Sizes',
      render: () => (
        <div className='flex items-center gap-4'>
          <Spinner className='size-3' aria-label='Loading small' />
          <Spinner aria-label='Loading default' />
          <Spinner className='size-6' aria-label='Loading medium' />
          <Spinner className='size-8' aria-label='Loading large' />
        </div>
      )
    },
    {
      name: 'Button and badge',
      render: () => (
        <div className='flex items-center gap-3'>
          <Button disabled>
            <Spinner aria-hidden='true' role='presentation' />
            Saving
          </Button>
          <Badge variant='subtle'>
            <CircleNotchIcon aria-hidden='true' className='size-3 animate-spin motion-reduce:animate-none' />
            Syncing
          </Badge>
        </div>
      )
    },
    {
      name: 'Inline loading',
      render: () => <InlineLoading label='Saving mission…' />
    },
    {
      name: 'Finished',
      render: () => <InlineLoading status='finished' successLabel='Mission saved' />
    }
  ]
}
