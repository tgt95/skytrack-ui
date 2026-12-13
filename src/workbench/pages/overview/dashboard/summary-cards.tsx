import { XIcon } from '@phosphor-icons/react'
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
import { CheckboxRoot } from '@/components/ui/checkbox'
import { FieldControl, FieldLabel, FieldRoot } from '@/components/ui/field'
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Ring } from '@/workbench/pages/overview/dashboard/primitives'

const STATES = [
  { value: 'CA', label: 'California' },
  { value: 'NY', label: 'New York' },
  { value: 'TX', label: 'Texas' }
]
const COUNTRIES = [
  { value: 'US', label: 'United States' },
  { value: 'VN', label: 'Vietnam' }
]

export function SummaryCardsSection() {
  return (
    <>
      {/* Shipping address */}
      <Card aria-labelledby='shipping-address-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='shipping-address-title'>Shipping Address</CardTitle>
          </CardHeading>
          <CardDescription>Where should we deliver?</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <FieldRoot>
            <FieldLabel>Street address</FieldLabel>
            <FieldControl placeholder='123 Main Street' />
          </FieldRoot>
          <FieldRoot>
            <FieldLabel>Apt / Suite</FieldLabel>
            <FieldControl placeholder='Apt 4B' />
          </FieldRoot>
          <div className='grid grid-cols-2 gap-3'>
            <FieldRoot className='gap-1.5'>
              <FieldLabel className='leading-none'>City</FieldLabel>
              <FieldControl placeholder='San Francisco' />
            </FieldRoot>
            <FieldRoot className='min-w-0 gap-1.5'>
              <Select<string> items={STATES} defaultValue='CA'>
                <SelectLabel>State</SelectLabel>
                <SelectTrigger className='w-full'>
                  <SelectValue />
                  <SelectIcon />
                </SelectTrigger>
                <SelectPortal>
                  <SelectPositioner side='bottom' align='start' sideOffset={4}>
                    <SelectPopup>
                      <SelectList>
                        {STATES.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            <SelectItemIndicator />
                            <SelectItemText>{item.label}</SelectItemText>
                          </SelectItem>
                        ))}
                      </SelectList>
                    </SelectPopup>
                  </SelectPositioner>
                </SelectPortal>
              </Select>
            </FieldRoot>
          </div>
          <div className='grid grid-cols-2 gap-3'>
            <FieldRoot className='gap-1.5'>
              <FieldLabel className='leading-none'>ZIP Code</FieldLabel>
              <FieldControl placeholder='94102' />
            </FieldRoot>
            <FieldRoot className='min-w-0 gap-1.5'>
              <Select<string> items={COUNTRIES} defaultValue='US'>
                <SelectLabel>Country</SelectLabel>
                <SelectTrigger className='w-full'>
                  <SelectValue />
                  <SelectIcon />
                </SelectTrigger>
                <SelectPortal>
                  <SelectPositioner side='bottom' align='start' sideOffset={4}>
                    <SelectPopup>
                      <SelectList>
                        {COUNTRIES.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            <SelectItemIndicator />
                            <SelectItemText>{item.label}</SelectItemText>
                          </SelectItem>
                        ))}
                      </SelectList>
                    </SelectPopup>
                  </SelectPositioner>
                </SelectPortal>
              </Select>
            </FieldRoot>
          </div>
          <label className='flex items-center gap-2 text-sm'>
            <CheckboxRoot defaultChecked aria-label='Save as default address' />
            Save as default address
          </label>
          <div className='flex gap-2'>
            <Button variant='outline' size='sm'>
              Cancel
            </Button>
            <Button size='sm' className='ml-auto'>
              Save Address
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Usage rings */}
      <Card aria-labelledby='usage-cycle-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle size='h2' id='usage-cycle-title' className='font-medium'>
              5 days remaining in cycle
            </CardTitle>
          </CardHeading>
        </CardHeader>
        <CardContent className='flex flex-col gap-2.5'>
          <div className='flex flex-col gap-2.5'>
            <Ring pct={67} label='Edge Requests' value='$1.83K' />
            <Ring pct={52} label='Fast Data Transfer' value='$952.51' />
            <Ring pct={89} label='Monitoring data points' value='$901.20' />
            <Ring pct={46} label='Web Analytics Events' value='$603.71' />
            <Ring pct={26} label='ISR Writes' value='524.52K / 2M' />
            <Ring pct={5} label='Function Duration' value='5.11 GB Hrs / 1K GB Hrs' />
          </div>
        </CardContent>
      </Card>

      {/* Dividend income */}
      <Card aria-labelledby='dividend-income-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='dividend-income-title'>Q2 Dividend Income</CardTitle>
            <CardToolbar aria-label='Dividend actions'>
              <Button variant='ghost' size='icon-sm' aria-label='Close dividends'>
                <XIcon />
              </Button>
            </CardToolbar>
          </CardHeading>
          <CardDescription className='line-clamp-none'>
            Quarterly dividend payouts across your portfolio holdings.
          </CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          {[
            { n: 'Vanguard VIG', s: '450 Shares', v: [52, 58, 55, 88], amt: '$1,842.10' },
            { n: 'S&P 500 VOO', s: '112 Shares', v: [56, 66, 100, 68], amt: '$928.40' },
            { n: 'Apple AAPL', s: '85 Shares', v: [50, 58, 100, 75], amt: '$340.00' },
            { n: 'Realty Income', s: '320 Shares', v: [66, 72, 78, 100], amt: '$1,139.50' }
          ].map((d) => (
            <div key={d.n} className='flex items-center gap-3'>
              <span className='min-w-0 flex-1'>
                <span className='block truncate text-sm font-medium'>{d.n}</span>
                <span className='block text-xs text-muted-foreground'>{d.s}</span>
              </span>
              <span className='flex h-8 w-24 items-end gap-1' aria-hidden='true'>
                {d.v.map((h, i) => (
                  <span key={i} className='flex-1 rounded-t-[var(--radius)] bg-chart-2' style={{ height: `${h}%` }} />
                ))}
              </span>
              <span className='text-sm font-semibold tabular-nums'>{d.amt}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  )
}
