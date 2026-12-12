import { SunIcon, SpeakerHighIcon, ThermometerIcon, TimerIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from '@/components/ui/slider'
import { Switch, SwitchThumb } from '@/components/ui/switch'
import { CheckboxRoot } from '@/components/ui/checkbox'
import { ToggleGroup } from '@/components/ui/toggle-group'
import { Toggle } from '@/components/ui/toggle'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
  CardToolbar
} from '@/components/ui/card'
import { Kbd } from '@/workbench/pages/overview/style/primitives'

export function TablesSection() {
  return (
    <>
      {/* Invoice table */}
      <Card as='div' aria-labelledby='invoice-title' className='relative h-full p-6 xl:col-span-2'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='invoice-title' as='h5' className='h5 heading'>
              Invoice #INV-2847
            </CardTitle>
            <CardToolbar aria-label='Invoice status'>
              <Badge variant='outline' count='Pending' />
            </CardToolbar>
          </CardHeading>
          <CardDescription>Due March 30, 2026</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <table className='w-full text-sm border border-border rounded-(--radius)'>
            <thead>
              <tr className='text-left bg-card-nested text-muted-foreground'>
                <th className='text-xs sub-heading py-1.5 px-3'>Item</th>
                <th className='text-xs sub-heading py-1.5 px-3 text-right'>Qty</th>
                <th className='text-xs sub-heading py-1.5 px-3 text-right'>Rate</th>
                <th className='text-xs sub-heading py-1.5 px-3 text-right'>Amount</th>
              </tr>
            </thead>
            <tbody className='[&_tr]:border-t [&_tr]:border-border'>
              {[
                ['Design System License', '1', '$499.00', '$499.00'],
                ['Priority Support', '12', '$99.00', '$1,188.00'],
                ['Custom Components', '3', '$250.00', '$750.00'],
                ['Onboarding Workshop', '2', '$350.00', '$700.00']
              ].map((row) => (
                <tr key={row[0]}>
                  <td className='py-1.5 px-3'>{row[0]}</td>
                  <td className='py-1.5 px-3 text-right tabular-nums'>{row[1]}</td>
                  <td className='py-1.5 px-3 text-right tabular-nums'>{row[2]}</td>
                  <td className='py-1.5 px-3 text-right tabular-nums'>{row[3]}</td>
                </tr>
              ))}
              <tr>
                <td colSpan={3} className='py-1.5 px-3 text-right text-muted-foreground'>
                  Subtotal
                </td>
                <td className='py-1.5 px-3 text-right tabular-nums'>$3,137.00</td>
              </tr>
              <tr>
                <td colSpan={3} className='py-1.5 px-3 text-right font-medium'>
                  Total Due
                </td>
                <td className='py-1.5 px-3 text-right font-semibold tabular-nums'>$3,137.00</td>
              </tr>
            </tbody>
          </table>
          <div className='flex justify-end gap-2'>
            <Button variant='outline'>Download PDF</Button>
            <Button>Pay Now</Button>
          </div>
        </CardContent>
      </Card>

      {/* Kitchen island smart home */}
      <Card as='div' aria-labelledby='kitchen-island-title' className='relative h-full p-6'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='kitchen-island-title' as='h5' className='h5 heading'>
              Kitchen Island
            </CardTitle>
            <CardToolbar aria-label='Kitchen light power'>
              <label className='flex items-center gap-2 text-sm'>
                <Switch defaultChecked>
                  <SwitchThumb />
                </Switch>
              </label>
            </CardToolbar>
          </CardHeading>
          <CardDescription>Hue Color Ambient</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <ToggleGroup defaultValue={['cooking']} aria-label='Scenes'>
            {['Cooking', 'Dining', 'Nightlight', 'Focus'].map((s) => (
              <Toggle className='w-full' key={s} value={s.toLowerCase()} aria-label={s}>
                {s}
              </Toggle>
            ))}
          </ToggleGroup>
          {[
            { icon: SunIcon, label: 'Brightness', v: 90 },
            { icon: ThermometerIcon, label: 'Color Temp', v: 70 },
            { icon: SpeakerHighIcon, label: 'Volume', v: 30 },
            { icon: TimerIcon, label: 'Fade', v: 0 }
          ].map((row) => (
            <div key={row.label} className='flex items-center gap-3 border border-border p-3'>
              <row.icon aria-hidden='true' className='size-4 shrink-0 text-muted-foreground' />
              <span className='w-20 shrink-0 text-sm'>{row.label}</span>
              <Slider defaultValue={row.v} className='flex-1'>
                <SliderControl>
                  <SliderTrack>
                    <SliderIndicator />
                    <SliderThumb aria-label={row.label} />
                  </SliderTrack>
                </SliderControl>
              </Slider>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Shortcuts */}
      <Card as='div' aria-labelledby='shortcuts-title' className='relative h-full p-6'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='shortcuts-title' as='h5' className='h5 heading'>
              Shortcuts
            </CardTitle>
          </CardHeading>
        </CardHeader>
        <CardContent>
          <div className='flex flex-col gap-0 border border-border rounded-(--radius)'>
            {[
              ['Search', ['⌘', 'K']],
              ['Quick Actions', ['⌘', 'J']],
              ['New File', ['⌘', 'N']],
              ['Save', ['⌘', 'S']],
              ['Copy Path', ['⌘', '⇧', 'B']],
              ['Toggle Sidebar', ['⌘', 'B']],
              ['Toggle Right Sidebar', ['⌘', 'L']]
            ].map(([label, keys], i, arr) => (
              <div key={label as string}>
                <div className='flex items-center justify-between px-4 py-3 text-sm'>
                  <span>{label}</span>
                  <span className='flex gap-1'>
                    {(keys as string[]).map((k) => (
                      <Kbd key={k}>{k}</Kbd>
                    ))}
                  </span>
                </div>
                {i < arr.length - 1 && <Separator />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notifications checkboxes */}
      <Card as='div' aria-labelledby='notifications-title' className='relative h-full p-6'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='notifications-title' as='h5' className='h5 heading'>
              Notifications
            </CardTitle>
          </CardHeading>
          <CardDescription>Choose what you want to be notified about.</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          {[
            { label: 'Select all', desc: undefined, indeterminate: true },
            { label: 'Transaction alerts', desc: 'Deposits, withdrawals, and transfers.', checked: true },
            { label: 'Security alerts', desc: 'Login attempts and account changes.', checked: true },
            { label: 'Goal milestones', desc: 'Updates at 25%, 50%, 75%, and 100%.', checked: false },
            { label: 'Market updates', desc: 'Daily portfolio summary and price alerts.', checked: false }
          ].map((n) => (
            <label key={n.label} className='flex items-start gap-3 text-sm'>
              <CheckboxRoot
                defaultChecked={n.checked}
                indeterminate={n.indeterminate}
                aria-label={n.label}
                className='mt-0.5'
              />
              <span>
                <span className='block font-medium'>{n.label}</span>
                {n.desc && <span className='block text-muted-foreground'>{n.desc}</span>}
              </span>
            </label>
          ))}
          <Button className='w-full'>Save Preferences</Button>
        </CardContent>
      </Card>
    </>
  )
}
