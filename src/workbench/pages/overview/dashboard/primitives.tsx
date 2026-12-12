import { useState } from 'react'
import { Area, AreaChart, Cell, Pie, PieChart, XAxis, YAxis } from 'recharts'
import { CarIcon, CoffeeIcon, ShoppingCartIcon, TelevisionIcon, WalletIcon, XIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
  CardToolbar
} from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { FieldLabel, FieldRoot } from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectTrigger,
  SelectValue,
  SelectIcon
} from '@/components/ui/select'
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from '@/components/ui/slider'
import { Progress, ProgressIndicator, ProgressTrack } from '@/components/ui/progress'

export function Donut({
  pct,
  size = 180,
  track = 'var(--chart-1)',
  fill = 'var(--chart-2)',
  top,
  sub
}: {
  pct: number
  size?: number
  track?: string
  fill?: string
  top: string
  sub?: string
}) {
  const data = [
    { name: 'Progress', value: pct },
    { name: 'Remaining', value: Math.max(0, 100 - pct) }
  ]
  const config = {
    value: { label: 'Progress percentage', color: fill },
    progress: { label: 'Progress', color: fill },
    remaining: { label: 'Remaining', color: track }
  } satisfies ChartConfig
  return (
    <div className='relative mx-auto' style={{ width: size, height: size }}>
      <ChartContainer config={config} className='size-full' aria-label={`${sub ?? `${pct}%`} chart`} role='img'>
        <PieChart accessibilityLayer>
          <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
          <Pie
            data={data}
            dataKey='value'
            nameKey='name'
            innerRadius='65%'
            outerRadius='90%'
            startAngle={90}
            endAngle={-270}
          >
            <Cell fill='var(--color-progress)' />
            <Cell fill='var(--color-remaining)' />
          </Pie>
        </PieChart>
      </ChartContainer>
      <div className='absolute inset-0 flex flex-col items-center justify-center'>
        <span className='text-2xl font-bold'>{top}</span>
        {sub && <span className='text-xs text-muted-foreground'>{sub}</span>}
      </div>
    </div>
  )
}

export function AreaSpark({ points, color = 'var(--chart-1)', id }: { points: number[]; color?: string; id: string }) {
  const data = points.map((value, index) => ({ point: index + 1, value }))
  const config = { value: { label: 'Value', color } } satisfies ChartConfig
  return (
    <ChartContainer id={id} config={config} className='h-24 w-full' aria-label='Area sparkline' role='img'>
      <AreaChart accessibilityLayer data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
        <XAxis dataKey='point' hide />
        <YAxis hide domain={[0, 1]} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Area
          dataKey='value'
          type='monotone'
          stroke='var(--color-value)'
          fill='var(--color-value)'
          fillOpacity={0.18}
        />
      </AreaChart>
    </ChartContainer>
  )
}

export function Ring({ pct, label, value }: { pct: number; label: string; value: string }) {
  return (
    <div className='flex items-center gap-3'>
      <svg viewBox='0 0 36 36' className='size-4 shrink-0 text-primary' aria-hidden='true'>
        <circle cx='18' cy='18' r='15.9155' fill='none' stroke='currentColor' strokeWidth='4' className='opacity-20' />
        <circle
          cx='18'
          cy='18'
          r='15.9155'
          fill='none'
          stroke='currentColor'
          strokeWidth='4'
          strokeLinecap='round'
          pathLength={100}
          strokeDasharray={`${pct} 100`}
          transform='rotate(-90 18 18)'
        />
      </svg>
      <span className='flex-1 truncate text-sm'>{label}</span>
      <code className='text-xs text-muted-foreground'>{value}</code>
    </div>
  )
}

const HISTORY = [
  { month: 'Dec', v: 48 },
  { month: 'Jan', v: 66 },
  { month: 'Feb', v: 56 },
  { month: 'Mar', v: 80 },
  { month: 'Apr', v: 44 },
  { month: 'May', v: 92 }
]

export function ContributionCard() {
  return (
    <Card aria-labelledby='contribution-history-title'>
      <CardHeader>
        <CardHeading>
          <CardTitle id='contribution-history-title'>Contribution History</CardTitle>
        </CardHeading>
        <CardDescription>Last 6 months of activity</CardDescription>
      </CardHeader>
      <CardContent className='flex flex-col gap-4'>
        <div>
          <div className='flex h-44 items-end gap-3'>
            {HISTORY.map((h) => (
              <div
                key={h.month}
                className='flex-1 rounded-t-[var(--radius)] bg-chart-2'
                style={{ height: `${h.v}%` }}
              />
            ))}
          </div>
          <div className='mt-2 flex gap-3 text-xs text-muted-foreground'>
            {HISTORY.map((h) => (
              <span key={h.month} className='flex-1 text-center'>
                {h.month}
              </span>
            ))}
          </div>
        </div>
        <div className='grid grid-cols-2 gap-3'>
          <div className='bg-card-nested p-4 text-card-nested-foreground'>
            <div className='text-sm sub-heading'>Upcoming</div>
            <div className='mt-1 text-lg font-semibold'>May 25, 2024</div>
            <div className='text-sm text-muted-foreground'>$1,000 scheduled</div>
          </div>
          <div className='bg-card-nested p-4 text-card-nested-foreground'>
            <div className='text-sm sub-heading'>Auto-save plan</div>
            <div className='mt-1 text-lg font-semibold'>Accelerated</div>
            <div className='text-sm text-muted-foreground'>Recurring weekly</div>
          </div>
        </div>
        <Button className='w-full'>View Full Report</Button>
      </CardContent>
    </Card>
  )
}

const CURRENCIES = [
  { value: 'usd', label: 'USD — United States Dollar' },
  { value: 'eur', label: 'EUR — Euro' },
  { value: 'vnd', label: 'VND — Vietnamese Dong' }
]

export function PayoutCard() {
  const [amount, setAmount] = useState<number | number[]>(2500)
  const n = Array.isArray(amount) ? (amount[0] ?? 2500) : amount

  return (
    <Card aria-labelledby='payout-threshold-title'>
      <CardHeader>
        <CardHeading>
          <CardTitle id='payout-threshold-title'>Payout Threshold</CardTitle>
          <CardToolbar aria-label='Payout threshold actions'>
            <Button variant='ghost' size='icon-sm' aria-label='Close payout card'>
              <XIcon aria-hidden='true' />
            </Button>
          </CardToolbar>
        </CardHeading>
        <CardDescription className='line-clamp-none'>
          Set the minimum balance required before a payout is triggered.
        </CardDescription>
      </CardHeader>
      <CardContent className='flex flex-col gap-4'>
        <div>
          <Select<string> items={CURRENCIES} defaultValue='usd'>
            <SelectLabel className='mb-1'>Preferred Currency</SelectLabel>
            <SelectTrigger>
              <SelectValue />
              <SelectIcon />
            </SelectTrigger>
            <SelectPortal>
              <SelectPositioner side='bottom' align='start' sideOffset={4}>
                <SelectPopup>
                  <SelectList>
                    {CURRENCIES.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        <SelectItemIndicator />
                        <SelectItemText>{c.label}</SelectItemText>
                      </SelectItem>
                    ))}
                  </SelectList>
                </SelectPopup>
              </SelectPositioner>
            </SelectPortal>
          </Select>
        </div>
        <div>
          <div className='flex items-baseline justify-between'>
            <span className='text-sm font-medium'>Minimum Payout Amount</span>
            <span className='h4'>${n.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>
          <Slider
            value={amount}
            min={50}
            max={10000}
            step={50}
            onValueChange={(next: number | readonly number[]) => setAmount(next as number | number[])}
            className='my-2'
          >
            <SliderControl>
              <SliderTrack>
                <SliderIndicator />
                <SliderThumb aria-label='Minimum payout amount' />
              </SliderTrack>
            </SliderControl>
          </Slider>
          <div className='mt-1 flex justify-between text-xs text-muted-foreground'>
            <span className='sub-heading'>$50 (MIN)</span>
            <span className='sub-heading'>$10,000 (MAX)</span>
          </div>
        </div>
        <FieldRoot className='gap-1.5'>
          <FieldLabel htmlFor='payout-notes'>Notes</FieldLabel>
          <Textarea
            id='payout-notes'
            placeholder='Add any notes for this payout configuration…'
            rows={4}
            className='min-h-0 rounded-none'
          />
        </FieldRoot>
        <Button className='w-full mt-auto'>Save Threshold</Button>
      </CardContent>
    </Card>
  )
}

export function SavingsCard() {
  return (
    <Card className='h-full' aria-labelledby='savings-targets-title'>
      <CardHeader>
        <CardHeading>
          <CardTitle id='savings-targets-title'>Savings Targets</CardTitle>
          <CardToolbar aria-label='Savings target actions'>
            <Button variant='outline' size='sm'>
              New Goal
            </Button>
          </CardToolbar>
        </CardHeading>
        <CardDescription>Active milestones for 2024</CardDescription>
      </CardHeader>

      <CardContent className='flex flex-col gap-4'>
        <div className='bg-card-nested p-6 text-card-nested-foreground'>
          <div className='text-sm sub-heading mb-1'>Retirement</div>
          <div className='h2'>$420,000</div>
          <Progress value={65} className='mt-3'>
            <ProgressTrack>
              <ProgressIndicator />
            </ProgressTrack>
          </Progress>
          <div className='mt-2 flex justify-between text-sm'>
            <span className='text-muted-foreground'>65% achieved</span>
            <span className='font-medium'>$273,000</span>
          </div>
        </div>
        <div className='bg-card-nested p-6 text-card-nested-foreground'>
          <div className='text-sm sub-heading mb-1'>Real estate</div>
          <div className='h2'>$85,000</div>
          <Progress value={32} className='mt-3'>
            <ProgressTrack>
              <ProgressIndicator />
            </ProgressTrack>
          </Progress>
          <div className='mt-2 flex justify-between text-sm'>
            <span className='text-muted-foreground'>32% achieved</span>
            <span className='font-medium'>$27,200</span>
          </div>
        </div>
        <p className='text-sm text-muted-foreground'>You have not met your targets for this year.</p>
      </CardContent>
    </Card>
  )
}

export const TXNS = [
  {
    icon: CoffeeIcon,
    name: 'Blue Bottle Coffee',
    cat: 'Food & Drink',
    when: 'Today, 10:24 AM',
    amt: '-$6.50',
    hot: false
  },
  {
    icon: ShoppingCartIcon,
    name: 'Whole Foods Market',
    cat: 'Groceries',
    when: 'Yesterday',
    amt: '-$142.30',
    hot: false
  },
  { icon: WalletIcon, name: 'Stripe Payout', cat: 'Income', when: 'Oct 12', amt: '+$4,200.00', hot: true },
  { icon: CarIcon, name: 'Uber Technologies', cat: 'Transport', when: 'Oct 11', amt: '-$24.10', hot: false },
  {
    icon: TelevisionIcon,
    name: 'Netflix Subscription',
    cat: 'Entertainment',
    when: 'Oct 10',
    amt: '-$19.99',
    hot: false
  }
]
