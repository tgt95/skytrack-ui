import { CheckIcon } from '@phosphor-icons/react'
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from 'recharts'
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
import { Progress, ProgressIndicator, ProgressTrack } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxLabel,
  ComboboxList,
  ComboboxPopup,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxTrigger
} from '@/components/ui/combobox'
import { Badge } from '@/components/ui/badge'
import { Donut, AreaSpark } from '@/workbench/pages/overview/dashboard/primitives'

const powerUsage = [
  { time: '6a', value: 30 },
  { time: '8a', value: 70 },
  { time: '10a', value: 78 },
  { time: '12p', value: 60 },
  { time: '2p', value: 86 },
  { time: '4p', value: 73 },
  { time: '6p', value: 96 },
  { time: '8p', value: 81 }
]

const sleepCycles = [
  { time: '10p', value: 50, color: 'var(--chart-2)' },
  { time: '11p', value: 50, color: 'var(--chart-1)' },
  { time: '12a', value: 66, color: 'var(--chart-1)' },
  { time: '1a', value: 83, color: 'var(--chart-1)' },
  { time: '2a', value: 16, color: 'var(--chart-3)' },
  { time: '3a', value: 33, color: 'var(--chart-2)' },
  { time: '4a', value: 41, color: 'var(--chart-1)' },
  { time: '5a', value: 25, color: 'var(--chart-2)' }
]

const fitnessWeek = [
  { day: 'M', value: 84 },
  { day: 'T', value: 52 },
  { day: 'W', value: 73 },
  { day: 'T', value: 66 },
  { day: 'F', value: 91 },
  { day: 'S', value: 48 },
  { day: 'S', value: 61 }
]

const compactChartConfig = { value: { label: 'Value', color: 'var(--chart-2)' } } satisfies ChartConfig

export function ChartsSection() {
  return (
    <>
      {/* Savings donut */}
      <Card>
        <CardContent className='flex flex-col gap-4'>
          <Donut pct={80} top='$24,000' sub='80% of $30,000' />
          <Separator />
          {[
            ['Projected Finish', 'October 2024'],
            ['Monthly Average', '$1,250'],
            ['Top Contributor', 'Auto-Transfer']
          ].map(([k, v]) => (
            <div key={k} className='flex items-center justify-between py-1 text-sm'>
              <span className='text-muted-foreground'>{k}</span>
              <span className='font-semibold tabular-nums'>{v}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Browser share */}
      <Card aria-labelledby='browser-share-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='browser-share-title'>Browser Share</CardTitle>
          </CardHeading>
          <CardDescription>January - June 2026</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <Donut pct={31} size={160} track='var(--chart-1)' fill='var(--chart-3)' top='935' sub='Visitors' />
          <div className='flex items-center justify-center gap-4 text-xs text-muted-foreground'>
            {[
              ['Chrome', 'var(--chart-1)'],
              ['Edge', 'var(--chart-4)'],
              ['Firefox', 'var(--chart-3)'],
              ['Safari', 'var(--chart-2)']
            ].map(([n, c]) => (
              <span key={n} className='flex items-center gap-1.5'>
                <span className='size-2 rounded-(--radius)' style={{ backgroundColor: c }} />
                {n}
              </span>
            ))}
          </div>
          <div>
            <div className='flex items-center justify-between text-xs'>
              <span className='font-medium'>Firefox</span>
              <span className='text-muted-foreground tabular-nums'>31%</span>
            </div>
            <Progress value={31} className='mt-2'>
              <ProgressTrack>
                <ProgressIndicator />
              </ProgressTrack>
            </Progress>
          </div>
        </CardContent>
      </Card>

      {/* Power usage */}
      <Card aria-labelledby='power-usage-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='power-usage-title'>Power Usage</CardTitle>
          </CardHeading>
          <CardDescription>Whole Home</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <ChartContainer config={compactChartConfig} className='h-36 w-full'>
            <BarChart accessibilityLayer data={powerUsage} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke='var(--border)' />
              <XAxis dataKey='time' tickLine={false} axisLine={false} tickMargin={6} />
              <YAxis hide domain={[0, 100]} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
              <Bar dataKey='value' fill='var(--color-value)' radius={0} />
            </BarChart>
          </ChartContainer>
          <Separator />
          <div className='grid grid-cols-2 gap-4'>
            <div>
              <div className='text-sm text-muted-foreground'>Currently Using</div>
              <div className='text-lg font-semibold tabular-nums'>3.4 kW</div>
            </div>
            <div>
              <div className='text-sm text-muted-foreground'>Solar Gen</div>
              <div className='text-lg font-semibold tabular-nums'>+1.2 kW</div>
            </div>
          </div>
          <div>
            <div className='text-sm text-muted-foreground'>Battery Level</div>
            <div className='mt-1 flex items-center gap-2'>
              <Progress value={85} className='flex-1'>
                <ProgressTrack>
                  <ProgressIndicator />
                </ProgressTrack>
              </Progress>
              <span className='text-sm font-medium tabular-nums'>85%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sleep report */}
      <Card aria-labelledby='sleep-report-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='sleep-report-title'>Sleep Report</CardTitle>
          </CardHeading>
          <CardDescription>Last night · 7h 24m</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <ChartContainer config={compactChartConfig} className='h-32 w-full'>
            <BarChart accessibilityLayer data={sleepCycles} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke='var(--border)' />
              <XAxis dataKey='time' tickLine={false} axisLine={false} tickMargin={4} />
              <YAxis hide domain={[0, 100]} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
              <Bar dataKey='value' radius={0}>
                {sleepCycles.map((cycle) => (
                  <Cell key={cycle.time} fill={cycle.color} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
          <div className='grid grid-cols-4 gap-2 text-center'>
            {[
              ['2h 10m', 'Deep'],
              ['3h 48m', 'Light'],
              ['1h 26m', 'REM'],
              ['84', 'Score']
            ].map(([v, l]) => (
              <div key={l}>
                <div className='text-sm font-medium tabular-nums'>{v}</div>
                <div className='text-xs text-muted-foreground'>{l}</div>
              </div>
            ))}
          </div>
          <div className='flex items-center gap-2'>
            <Badge status='success' count='Good' />
            <Button variant='outline' size='sm' className='ml-auto'>
              Details
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Fitness week */}
      <Card aria-labelledby='weekly-fitness-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='weekly-fitness-title'>Weekly Fitness Summary</CardTitle>
          </CardHeading>
          <CardDescription>Calories and workout load by day</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <ChartContainer
            config={{ value: { label: 'Workout load', color: 'var(--chart-3)' } }}
            className='h-28 w-full'
          >
            <BarChart accessibilityLayer data={fitnessWeek} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke='var(--border)' />
              <XAxis dataKey='day' tickLine={false} axisLine={false} tickMargin={4} />
              <YAxis hide domain={[0, 100]} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
              <Bar dataKey='value' fill='var(--color-value)' radius={0} />
            </BarChart>
          </ChartContainer>
          <Button className='w-full'>View details</Button>
        </CardContent>
      </Card>

      {/* Analytics sparkline */}
      <Card aria-labelledby='analytics-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='analytics-title'>Analytics</CardTitle>
            <CardToolbar aria-label='Analytics actions'>
              <Button variant='outline' size='sm'>
                View Analytics
              </Button>
            </CardToolbar>
          </CardHeading>
          <CardDescription>
            418.2K Visitors <Badge status='success' count='+10%' />
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AreaSpark id='spark-analytics' points={[0.45, 0.94, 0.66, 0.03, 0.54, 0.56]} />
        </CardContent>
      </Card>

      {/* Visitors area */}
      <Card aria-labelledby='visitors-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='visitors-title'>Visitors</CardTitle>
            <CardToolbar aria-label='Visitor trend'>
              <Badge status='default' count='+2% vs last month' />
            </CardToolbar>
          </CardHeading>
          <CardDescription>Last 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <AreaSpark id='spark-visitors' points={[0.16, 0.85, 0.46, 0.6, 0.3, 0.32]} />
        </CardContent>
      </Card>

      {/* Stock performance with combobox */}
      <Card aria-labelledby='stock-performance-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='stock-performance-title'>Stock Performance</CardTitle>
          </CardHeading>
          <CardDescription>6-month price history.</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <Combobox
            items={[
              { value: 'VOO', label: 'VOO — Vanguard S&P 500' },
              { value: 'VIG', label: 'VIG — Dividend Appreciation' },
              { value: 'AAPL', label: 'AAPL — Apple Inc.' }
            ]}
            defaultValue={{ value: 'VOO', label: 'VOO — Vanguard S&P 500' }}
          >
            <div className='flex w-full flex-col gap-1'>
              <ComboboxLabel>Ticker</ComboboxLabel>
              <ComboboxInputGroup>
                <ComboboxInput placeholder='Search ticker…' aria-label='Ticker' />
                <ComboboxTrigger aria-label='Open tickers' />
              </ComboboxInputGroup>
            </div>
            <ComboboxPortal>
              <ComboboxPositioner side='bottom' align='start' sideOffset={4}>
                <ComboboxPopup>
                  <ComboboxEmpty>No tickers found.</ComboboxEmpty>
                  <ComboboxList>
                    {(item: { value: string; label: string }) => (
                      <ComboboxItem key={item.value} value={item}>
                        <ComboboxItemIndicator>
                          <CheckIcon className='size-4' />
                        </ComboboxItemIndicator>
                        <span className='col-start-2'>{item.label}</span>
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxPopup>
              </ComboboxPositioner>
            </ComboboxPortal>
          </Combobox>
          <Separator />
          <AreaSpark id='spark-stock' points={[0.32, 0.4, 0.26, 0.44, 0.34, 0.48]} color='var(--chart-2)' />
        </CardContent>
      </Card>
    </>
  )
}
