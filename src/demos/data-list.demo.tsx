import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
  type DataListAlign,
  type DataListOrientation,
  type DataListSize
} from '@/components/ui/data-list'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import type { DemoMeta } from '@/workbench/shared/demo'

const sizes: DataListSize[] = ['sm', 'default', 'lg']
const orientations: DataListOrientation[] = ['horizontal', 'vertical']
const aligns: DataListAlign[] = ['start', 'center', 'baseline', 'end']

function Metadata({ size, orientation }: { size: DataListSize; orientation: DataListOrientation }) {
  return (
    <DataList size={size} orientation={orientation} className='max-w-xl'>
      <DataListItem>
        <DataListLabel>Name</DataListLabel>
        <DataListValue>North Ridge survey</DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel>ID</DataListLabel>
        <DataListValue
          leading={<span aria-hidden='true'>↳</span>}
          trailing={<span className='text-muted-foreground'>ID</span>}
        >
          SK-8R4-21
        </DataListValue>
      </DataListItem>
      <DataListItem>
        <DataListLabel leading={<span aria-hidden='true'>•</span>}>Status</DataListLabel>
        <DataListValue trailing={<Badge status='info' variant='subtle' count='Review' />} description='Reviewed record'>
          Current value
        </DataListValue>
      </DataListItem>
    </DataList>
  )
}

function CopyableId() {
  const id = 'SK-8R4-21'
  const [feedback, setFeedback] = useState('')
  const copied = feedback === 'ID copied'

  async function copyId() {
    try {
      await navigator.clipboard.writeText(id)
      setFeedback('ID copied')
    } catch {
      setFeedback('Could not copy ID')
    }
  }

  return (
    <div className='flex flex-wrap items-center gap-2'>
      <span>{id}</span>
      <Button
        type='button'
        variant='outline'
        size='sm'
        aria-label={copied ? 'ID copied' : `Copy ID ${id}`}
        onClick={copyId}
      >
        {copied ? 'Copied ID' : 'Copy ID'}
      </Button>
      <span role='status' aria-live='polite' className='text-muted-foreground'>
        {feedback}
      </span>
    </div>
  )
}

const responsiveRecipe = `@media (max-width: 40rem) {
  .data-list-responsive[data-orientation='horizontal'] {
    grid-template-columns: minmax(0, 1fr);
    --data-list-label-width: initial !important;
  }

  .data-list-responsive[data-orientation='horizontal'] [data-slot='data-list-item'] {
    row-gap: 0.25rem;
  }
}`

export const demo: DemoMeta = {
  id: 'data-list',
  title: 'Data List',
  description: 'Semantic labels and values for browsing an individual record.',
  group: 'Data Display',
  variants: [
    {
      name: 'Sizes and orientations',
      render: () => (
        <div className='grid gap-8 lg:grid-cols-2'>
          {sizes.flatMap((size) =>
            orientations.map((orientation) => (
              <section key={`${size}-${orientation}`} className='min-w-0'>
                <h3 className='mb-3 text-sm font-medium text-foreground'>
                  {size} · {orientation}
                </h3>
                <Metadata size={size} orientation={orientation} />
              </section>
            ))
          )}
        </div>
      )
    },
    {
      name: 'Shared label column',
      render: () => (
        <div className='grid gap-6 md:grid-cols-2'>
          <DataList className='max-w-xl'>
            <DataListItem>
              <DataListLabel>Mission name</DataListLabel>
              <DataListValue>North Ridge survey</DataListValue>
            </DataListItem>
            <DataListItem>
              <DataListLabel>Created by</DataListLabel>
              <DataListValue>Field team</DataListValue>
            </DataListItem>
          </DataList>
          <DataList labelWidth='10rem' className='max-w-xl'>
            <DataListItem>
              <DataListLabel>Mission name</DataListLabel>
              <DataListValue>North Ridge survey</DataListValue>
            </DataListItem>
            <DataListItem>
              <DataListLabel>Created by</DataListLabel>
              <DataListValue>Field team</DataListValue>
            </DataListItem>
          </DataList>
        </div>
      )
    },
    {
      name: 'Item alignment',
      render: () => (
        <div className='grid gap-y-5'>
          {aligns.map((align) => (
            <DataList key={align} className='max-w-xl'>
              <DataListItem align={align}>
                <DataListLabel>{align}</DataListLabel>
                <DataListValue>
                  <span className='block'>Coordinates verified</span>
                  <span className='block text-muted-foreground'>Two lines of value text</span>
                </DataListValue>
              </DataListItem>
            </DataList>
          ))}
        </div>
      )
    },
    {
      name: 'Item trailing control',
      render: () => (
        <DataList orientation='vertical' className='max-w-xl'>
          <DataListItem
            className='gap-y-0'
            trailing={<Switch aria-label='Enable mission activity updates' defaultChecked />}
          >
            <DataListLabel className='text-sm text-foreground'>Mission activity</DataListLabel>
            <DataListValue className='text-sm' description='Updates to missions in your workspace.' />
          </DataListItem>
        </DataList>
      )
    },
    {
      name: 'Long values and composition',
      render: () => (
        <DataList labelWidth='9rem' className='max-w-2xl'>
          <DataListItem>
            <DataListLabel>Very long metadata label that can wrap across multiple lines</DataListLabel>
            <DataListValue>
              https://skytrack.example/records/mission/very-long-route-name-without-spaces/region-north-ridge/survey-2026-12
            </DataListValue>
          </DataListItem>
          <DataListItem>
            <DataListLabel leading={<span aria-hidden='true'>↳</span>} trailing={<span>:</span>}>
              Name
            </DataListLabel>
            <DataListValue>North Ridge survey</DataListValue>
          </DataListItem>
          <DataListItem>
            <DataListLabel>ID</DataListLabel>
            <DataListValue
              leading={<span aria-hidden='true'>#</span>}
              trailing={<span>verified</span>}
              description='Use the named control to copy this value.'
            >
              <CopyableId />
            </DataListValue>
          </DataListItem>
          <DataListItem>
            <DataListLabel>Status</DataListLabel>
            <DataListValue>
              <Badge status='info' variant='subtle' count='Review' />
            </DataListValue>
          </DataListItem>
          <DataListItem>
            <DataListLabel>Reference</DataListLabel>
            <DataListValue>
              <a href='https://example.com/record/SK-8R4-21' className='text-primary underline underline-offset-2'>
                View record
              </a>
            </DataListValue>
          </DataListItem>
        </DataList>
      )
    },
    {
      name: 'Responsive stack',
      render: () => (
        <div className='max-w-2xl'>
          <style>{responsiveRecipe}</style>
          <DataList labelWidth='10rem' className='data-list-responsive'>
            <DataListItem>
              <DataListLabel>Name</DataListLabel>
              <DataListValue>North Ridge survey</DataListValue>
            </DataListItem>
            <DataListItem>
              <DataListLabel>ID</DataListLabel>
              <DataListValue>SK-8R4-21</DataListValue>
            </DataListItem>
            <DataListItem>
              <DataListLabel>Reference</DataListLabel>
              <DataListValue>https://skytrack.example/records/mission/north-ridge/long-reference</DataListValue>
            </DataListItem>
          </DataList>
        </div>
      )
    },
    {
      name: 'Right-to-left',
      render: () => (
        <div dir='rtl' className='max-w-xl'>
          <DataList labelWidth='8rem'>
            <DataListItem>
              <DataListLabel>الاسم</DataListLabel>
              <DataListValue>مسح التلال الشمالية</DataListValue>
            </DataListItem>
            <DataListItem>
              <DataListLabel>المعرّف</DataListLabel>
              <DataListValue>SK-8R4-21</DataListValue>
            </DataListItem>
            <DataListItem>
              <DataListLabel>الحالة</DataListLabel>
              <DataListValue>قيد المراجعة</DataListValue>
            </DataListItem>
          </DataList>
        </div>
      )
    }
  ]
}
