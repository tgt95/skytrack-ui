import * as React from 'react'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig
} from '@/components/ui/chart'
import miniProA8miniSvg from '@/workbench/assets/MiniPro_A8mini_blueprint_static.svg?raw'

export const miniProA8mini = miniProA8miniSvg
export const publicAssetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`
import {
  ArrowsOutIcon,
  AirplaneIcon,
  AirplaneInFlightIcon,
  AirplaneLandingIcon,
  AirplaneTakeoffIcon,
  AirTrafficControlIcon,
  BatteryEmptyIcon,
  BatteryFullIcon,
  BatteryChargingIcon,
  BatteryWarningIcon,
  BellIcon,
  BellRingingIcon,
  BluetoothConnectedIcon,
  BriefcaseIcon,
  CameraIcon,
  CalendarCheckIcon,
  ChatCircleDotsIcon,
  ChartLineUpIcon,
  CaretRightIcon,
  CheckIcon,
  CloudSunIcon,
  CompassIcon,
  CrosshairIcon,
  CopyIcon,
  CpuIcon,
  DatabaseIcon,
  DotsThreeIcon,
  DroneIcon,
  EyeIcon,
  FileCsvIcon,
  FileTextIcon,
  FlagIcon,
  FolderOpenIcon,
  FunnelSimpleIcon,
  GasPumpIcon,
  GearIcon,
  GearSixIcon,
  GlobeHemisphereWestIcon,
  HardDriveIcon,
  InfoIcon,
  LifebuoyIcon,
  ListMagnifyingGlassIcon,
  ListChecksIcon,
  MapPinIcon,
  MapPinAreaIcon,
  MapPinLineIcon,
  MapPinPlusIcon,
  MapTrifoldIcon,
  MagnifyingGlassIcon,
  MinusIcon,
  NetworkIcon,
  NavigationArrowIcon,
  PackageIcon,
  PathIcon,
  PaperPlaneTiltIcon,
  PlusIcon,
  PlugChargingIcon,
  RadioIcon,
  RocketIcon,
  SirenIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  SunIcon,
  TrashIcon,
  TrafficSignalIcon,
  VideoCameraIcon,
  WifiHighIcon,
  WindIcon,
  WrenchIcon,
  ArrowLeftIcon,
  ArrowRightIcon
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { FieldRoot, FieldLabel } from '@/components/ui/field'
import {
  Select,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectTrigger,
  SelectValue,
  SelectIcon
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'

const ICON_BUTTONS = [
  CopyIcon,
  InfoIcon,
  TrashIcon,
  ArrowsOutIcon,
  BriefcaseIcon,
  DotsThreeIcon,
  SunIcon,
  PlusIcon,
  MinusIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CaretRightIcon,
  MagnifyingGlassIcon,
  GearIcon,
  AirplaneIcon,
  AirTrafficControlIcon,
  BatteryChargingIcon,
  BellIcon,
  BellRingingIcon,
  CameraIcon,
  ChartLineUpIcon,
  CompassIcon,
  CrosshairIcon,
  DatabaseIcon,
  DroneIcon,
  EyeIcon,
  GearSixIcon,
  GlobeHemisphereWestIcon,
  MapPinIcon,
  MapTrifoldIcon,
  NavigationArrowIcon,
  PathIcon,
  RadioIcon,
  RocketIcon,
  SlidersHorizontalIcon,
  VideoCameraIcon,
  WifiHighIcon,
  WindIcon,
  WrenchIcon,
  AirplaneInFlightIcon,
  AirplaneLandingIcon,
  AirplaneTakeoffIcon,
  BatteryEmptyIcon,
  BatteryFullIcon,
  BluetoothConnectedIcon,
  CalendarCheckIcon,
  ChatCircleDotsIcon,
  CloudSunIcon,
  CpuIcon,
  FileCsvIcon,
  FileTextIcon,
  FlagIcon,
  GasPumpIcon,
  HardDriveIcon,
  LifebuoyIcon,
  ListChecksIcon,
  MapPinAreaIcon,
  MapPinLineIcon,
  NetworkIcon,
  PackageIcon,
  PaperPlaneTiltIcon,
  PlugChargingIcon,
  ShieldCheckIcon,
  TrafficSignalIcon,
  BatteryWarningIcon,
  FolderOpenIcon,
  FunnelSimpleIcon,
  ListMagnifyingGlassIcon,
  MapPinPlusIcon,
  SirenIcon
]

export function IconButtonGrid() {
  return (
    <div className='flex flex-wrap gap-2'>
      {ICON_BUTTONS.map((Icon, i) => (
        <Button key={i} variant='outline' size='icon' aria-label={`Sample icon ${i + 1}`}>
          <Icon aria-hidden='true' />
        </Button>
      ))}
    </div>
  )
}

const TRAFFIC: { month: string; desktop: number; mobile: number }[] = [
  { month: 'Jan', desktop: 55, mobile: 30 },
  { month: 'Feb', desktop: 95, mobile: 70 },
  { month: 'Mar', desktop: 78, mobile: 45 },
  { month: 'Apr', desktop: 30, mobile: 68 },
  { month: 'May', desktop: 62, mobile: 48 },
  { month: 'Jun', desktop: 58, mobile: 52 }
]

const trafficConfig = {
  desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  mobile: { label: 'Mobile', color: 'var(--chart-3)' }
} satisfies ChartConfig

export function TrafficChart() {
  return (
    <ChartContainer config={trafficConfig} className='h-56 w-full flex-col gap-2'>
      <BarChart accessibilityLayer data={TRAFFIC} margin={{ left: 4, right: 4 }}>
        <CartesianGrid vertical={false} stroke='var(--border)' />
        <XAxis dataKey='month' tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis width={32} tickLine={false} axisLine={false} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent className='rounded-(--radius)' />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey='desktop' fill='var(--color-desktop)' radius={0} />
        <Bar dataKey='mobile' fill='var(--color-mobile)' radius={0} />
      </BarChart>
    </ChartContainer>
  )
}

export function MiniSelect({
  label,
  items,
  defaultValue
}: {
  label: string
  items: { value: string; label: string }[]
  defaultValue?: string
}) {
  return (
    <FieldRoot>
      <FieldLabel>{label}</FieldLabel>
      <Select<string> items={items} defaultValue={defaultValue ?? items[0]?.value}>
        <SelectTrigger className='w-full'>
          <SelectValue />
          <SelectIcon />
        </SelectTrigger>
        <SelectPortal>
          <SelectPositioner side='bottom' align='start' sideOffset={4}>
            <SelectPopup>
              <SelectList>
                {items.map((i) => (
                  <SelectItem key={i.value} value={i.value}>
                    <SelectItemIndicator />
                    <SelectItemText>{i.label}</SelectItemText>
                  </SelectItem>
                ))}
              </SelectList>
            </SelectPopup>
          </SelectPositioner>
        </SelectPortal>
      </Select>
    </FieldRoot>
  )
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <Badge className='flex gap-1' status='default' size='sm' count={children} />
    // <kbd className='pointer-events-none inline-flex min-w-6 items-center justify-center border border-border bg-muted px-1.5 py-0.5 text-xs select-none'>
    // {children}
    // </kbd>
  )
}

export function PseudoQr({ size = 148 }: { size?: number }) {
  const N = 21
  const rand: boolean[] = []
  let h = 7
  for (let i = 0; i < N * N; i++) {
    h = (h * 31 + i * 17 + 11) % 997
    rand.push(h % 3 !== 0)
  }
  const on = (r: number, c: number) => {
    const zones = [
      [0, 0],
      [0, N - 7],
      [N - 7, 0]
    ]
    for (const [zr, zc] of zones) {
      const lr = r - zr
      const lc = c - zc
      if (lr >= 0 && lr < 7 && lc >= 0 && lc < 7) {
        const outer = lr === 0 || lr === 6 || lc === 0 || lc === 6
        const inner = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4
        return outer || inner
      }
    }
    return rand[r * N + c]
  }
  return (
    <div className='border border-border bg-background p-3' style={{ width: size + 24 }}>
      <div className='grid' style={{ gridTemplateColumns: `repeat(${N}, 1fr)`, width: size, height: size }}>
        {Array.from({ length: N * N }, (_, i) => {
          const r = Math.floor(i / N)
          const c = i % N
          return <div key={i} className={on(r, c) ? 'bg-foreground' : 'bg-transparent'} />
        })}
      </div>
    </div>
  )
}

export function BarcodeMark() {
  return (
    <div aria-hidden='true' className='flex h-12 items-stretch gap-px overflow-hidden'>
      {Array.from({ length: 52 }, (_, index) => (
        <span
          key={index}
          className={index % 5 === 1 || index % 7 === 3 ? 'w-1.5 bg-foreground' : 'w-0.5 bg-foreground'}
        />
      ))}
    </div>
  )
}
