import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig
} from '@/components/ui/chart'

function ChartBehaviorExample({ crowded }: { crowded: boolean }) {
  const series = crowded ? chartPracticeSeries : chartPracticeSeries.slice(0, 3)

  return (
    <ChartContainer config={chartPracticeConfig} className='h-40 w-full'>
      <LineChart accessibilityLayer data={chartPracticeData} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke='var(--border)' />
        <XAxis dataKey='period' tickLine={false} axisLine={false} tickMargin={6} />
        <YAxis hide domain={[0, 50]} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        {series.map(({ key }) => (
          <Line key={key} dataKey={key} type='monotone' stroke={`var(--color-${key})`} strokeWidth={2} dot={false} />
        ))}
      </LineChart>
    </ChartContainer>
  )
}

const chartPracticeConfig = {
  groupA: { label: 'Group A', color: 'var(--chart-1)' },
  groupB: { label: 'Group B', color: 'var(--chart-2)' },
  groupC: { label: 'Group C', color: 'var(--chart-3)' },
  groupD: { label: 'Group D', color: 'var(--chart-4)' },
  groupE: { label: 'Group E', color: 'var(--chart-5)' },
  groupF: { label: 'Group F', color: 'var(--chart-6)' },
  groupG: { label: 'Group G', color: 'var(--chart-7)' }
} satisfies ChartConfig

const chartPracticeSeries = [
  { key: 'groupA', label: 'Group A' },
  { key: 'groupB', label: 'Group B' },
  { key: 'groupC', label: 'Group C' },
  { key: 'groupD', label: 'Group D' },
  { key: 'groupE', label: 'Group E' },
  { key: 'groupF', label: 'Group F' },
  { key: 'groupG', label: 'Group G' }
] as const

const chartPracticeData = [
  { period: 'Mon', groupA: 24, groupB: 32, groupC: 18, groupD: 42, groupE: 27, groupF: 35, groupG: 14 },
  { period: 'Tue', groupA: 31, groupB: 27, groupC: 34, groupD: 24, groupE: 41, groupF: 19, groupG: 38 },
  { period: 'Wed', groupA: 28, groupB: 39, groupC: 23, groupD: 36, groupE: 19, groupF: 44, groupG: 30 },
  { period: 'Thu', groupA: 42, groupB: 34, groupC: 39, groupD: 21, groupE: 35, groupF: 26, groupG: 45 }
]

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  chart: {
    Behavior: [
      {
        recommended: <ChartBehaviorExample crowded={false} />,
        discouraged: <ChartBehaviorExample crowded />
      }
    ]
  }
}
