import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Statistic,
  StatisticLabel,
  StatisticValue,
  StatisticCountdown,
  type StatisticSize,
  type StatisticOrientation
} from '@/components/ui/statistic'
import type { DemoMeta } from '@/workbench/shared/demo'

const sizes: StatisticSize[] = ['sm', 'default', 'lg', 'xl']
const orientations: StatisticOrientation[] = ['vertical', 'horizontal']

function AnimationPreview() {
  const [value, setValue] = useState(112893)
  return (
    <div className='flex flex-wrap items-end gap-6'>
      <Statistic size='lg'>
        <StatisticLabel>Active users</StatisticLabel>
        <StatisticValue value={value} animated />
      </Statistic>
      <Button variant='outline' onClick={() => setValue((current) => (current === 112893 ? 128456 : 112893))}>
        Update value
      </Button>
    </div>
  )
}

function CountdownPreview() {
  const [target, setTarget] = useState(() => Date.now() + 15000)
  const [finished, setFinished] = useState(false)
  return (
    <div className='flex flex-wrap items-end gap-6'>
      <Statistic size='lg'>
        <StatisticLabel>Time remaining</StatisticLabel>
        <StatisticCountdown
          target={target}
          onFinish={() => setFinished(true)}
          description={<span role='status'>{finished ? 'Countdown finished' : 'Counting down'}</span>}
        />
      </Statistic>
      <Button
        variant='outline'
        onClick={() => {
          setFinished(false)
          setTarget(Date.now() + 15000)
        }}
      >
        Restart countdown
      </Button>
    </div>
  )
}

export const demo: DemoMeta = {
  id: 'statistic',
  title: 'Statistic',
  description: 'Highlighted metrics with units, formatting, number animation and countdown.',
  group: 'Data Display',
  variants: [
    {
      name: 'Sizes',
      render: () => (
        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
          {sizes.map((size) => (
            <Statistic key={size} size={size}>
              <StatisticLabel>Active users · {size}</StatisticLabel>
              <StatisticValue value={112893} />
            </Statistic>
          ))}
        </div>
      )
    },
    {
      name: 'Orientations',
      render: () => (
        <div className='grid gap-6'>
          {orientations.map((orientation) => (
            <Statistic key={orientation} orientation={orientation}>
              <StatisticLabel>Active users</StatisticLabel>
              <StatisticValue value={112893} />
            </Statistic>
          ))}
        </div>
      )
    },
    {
      name: 'Slots and formatting',
      render: () => (
        <div className='grid gap-6 sm:grid-cols-2'>
          <Statistic>
            <StatisticLabel leading={<span aria-hidden='true'>€</span>} trailing={<span>EUR</span>}>
              Balance
            </StatisticLabel>
            <StatisticValue
              value={12345.6}
              locale='de-DE'
              formatOptions={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
              leading={<span>€</span>}
              trailing={<span>EUR</span>}
              description={<div>Account balance</div>}
            />
          </Statistic>
          <Statistic>
            <StatisticLabel>Completion</StatisticLabel>
            <StatisticValue value={93} trailing={<span>/ 100</span>} />
          </Statistic>
        </div>
      )
    },
    {
      name: 'Animated number',
      render: () => <AnimationPreview />
    },
    {
      name: 'Countdown',
      render: () => <CountdownPreview />
    },
    {
      name: 'Loading and empty',
      render: () => (
        <div className='grid gap-6 sm:grid-cols-3'>
          <Statistic>
            <StatisticLabel>Users</StatisticLabel>
            <StatisticValue value={100} loading />
          </Statistic>
          <Statistic>
            <StatisticLabel>Users</StatisticLabel>
            <StatisticValue value={null} />
          </Statistic>
          <Statistic>
            <StatisticLabel>Users</StatisticLabel>
            <StatisticValue value={0} />
          </Statistic>
        </div>
      )
    },
    {
      name: 'Custom value and RTL',
      render: () => (
        <div dir='rtl' className='grid gap-6 sm:grid-cols-2'>
          <Statistic>
            <StatisticLabel>المستخدمون</StatisticLabel>
            <StatisticValue value={112893} locale='ar-EG' trailing={<span>مستخدم</span>} />
          </Statistic>
          <Statistic>
            <StatisticLabel>Identifier</StatisticLabel>
            <StatisticValue value='00012345678901234567890' formatter={(value) => <div>{value}</div>} />
          </Statistic>
        </div>
      )
    }
  ]
}
