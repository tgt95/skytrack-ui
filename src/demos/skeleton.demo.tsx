import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import type { DemoMeta } from '@/workbench/shared/demo'

export const demo: DemoMeta = {
  id: 'skeleton',
  title: 'Skeleton',
  description: 'A placeholder that mirrors content while it loads.',
  group: 'Data Display',
  variants: [
    {
      name: 'Text',
      render: () => (
        <div role='status' className='flex w-64 flex-col gap-2' aria-busy='true' aria-label='Loading mission details'>
          <Skeleton className='h-4 w-3/4' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-2/3' />
        </div>
      )
    },
    {
      name: 'Avatar',
      render: () => (
        <div role='status' className='flex items-center gap-3' aria-busy='true' aria-label='Loading operator'>
          <Skeleton className='size-10 rounded-full' />
          <div className='grid gap-2'>
            <Skeleton className='h-3 w-28' />
            <Skeleton className='h-3 w-20' />
          </div>
        </div>
      )
    },
    {
      name: 'Card',
      render: () => (
        <Card role='status' className='w-72' aria-busy='true' aria-label='Loading mission card'>
          <CardHeader className='gap-2'>
            <Skeleton className='h-4 w-2/3' />
            <Skeleton className='h-3 w-full' />
          </CardHeader>
          <CardContent>
            <Skeleton className='h-24 w-full' />
          </CardContent>
        </Card>
      )
    }
  ]
}
