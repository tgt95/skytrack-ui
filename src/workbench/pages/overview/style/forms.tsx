import { ArrowRightIcon, LockKeyIcon, WarningCircleIcon, XIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldRoot, FieldLabel } from '@/components/ui/field'
import { Switch, SwitchThumb } from '@/components/ui/switch'
import { RadioGroup, RadioRoot } from '@/components/ui/radio'
import { Separator } from '@/components/ui/separator'
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
  CardHeader,
  CardHeading,
  CardToolbar
} from '@/components/ui/card'
import { MiniSelect, PseudoQr } from '@/workbench/pages/overview/style/primitives'

export function FormsSection() {
  return (
    <>
      {/* Account access */}
      <Card as='div' aria-labelledby='account-access-title' className='relative h-full p-6'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='account-access-title' as='h5' className='h5 heading'>
              Account Access
            </CardTitle>
          </CardHeading>
          <CardDescription>Update your credentials or re-authenticate.</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <FieldRoot>
            <FieldLabel>Email Address</FieldLabel>
            <Input type='email' defaultValue='artist@studio.inc' />
          </FieldRoot>
          <FieldRoot>
            <FieldLabel className='flex w-full justify-between'>
              Current Password{' '}
              <a href='#forgot' className='text-primary hover:primary/80'>
                Forgot?
              </a>
            </FieldLabel>
            <Input type='password' defaultValue='password123' />
          </FieldRoot>
          <Button className='w-full'>
            <LockKeyIcon aria-hidden='true' /> Update Security
          </Button>
          <a href='#danger' className='flex items-center gap-3 border border-border p-3 text-sm hover:bg-accent'>
            <WarningCircleIcon aria-hidden='true' className='size-4 shrink-0 text-destructive' />
            <span>
              <span className='block font-medium'>Danger Zone</span>
              <span className='block text-muted-foreground'>Archive account and remove catalog</span>
            </span>
            <ArrowRightIcon aria-hidden='true' className='ml-auto size-4' />
          </a>
        </CardContent>
      </Card>

      {/* Preferences switches */}
      <Card as='div' aria-labelledby='preferences-title' className='relative h-full p-6'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='preferences-title' as='h5' className='h5 heading'>
              Preferences
            </CardTitle>
            <CardToolbar aria-label='Preferences actions'>
              <Button variant='ghost' size='icon-sm' aria-label='Close preferences'>
                <XIcon />
              </Button>
            </CardToolbar>
          </CardHeading>
          <CardDescription>Manage your account settings and notifications.</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <MiniSelect
            label='Default Currency'
            defaultValue='usd'
            items={[
              { value: 'usd', label: 'USD — United States Dollar' },
              { value: 'eur', label: 'EUR — Euro' },
              { value: 'vnd', label: 'VND — Vietnamese Dong' }
            ]}
          />
          <Separator />
          {[
            { t: 'Public Statistics', d: 'Allow others to see your total stream count and listening activity' },
            { t: 'Email Notifications', d: 'Monthly royalty reports and distribution updates' }
          ].map((s) => (
            <div key={s.t}>
              <div className='flex items-start justify-between gap-3'>
                <span>
                  <span className='block text-sm font-medium'>{s.t}</span>
                  <span className='block text-sm text-muted-foreground'>{s.d}</span>
                </span>
                <Switch defaultChecked>
                  <SwitchThumb />
                </Switch>
              </div>
              <Separator className='mt-3' />
            </div>
          ))}
          <div className='flex justify-end gap-2'>
            <Button variant='outline'>Reset</Button>
            <Button>Save Preferences</Button>
          </div>
        </CardContent>
      </Card>

      {/* Receiving method radios */}
      <Card as='div' aria-labelledby='receiving-method-title' className='relative h-full p-6'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='receiving-method-title' as='h5' className='h5 heading'>
              Receiving Method
            </CardTitle>
            <CardToolbar aria-label='Receiving method actions'>
              <Button variant='ghost' size='icon-sm' aria-label='Close receiving method'>
                <XIcon />
              </Button>
            </CardToolbar>
          </CardHeading>
          <CardDescription className='text-xs sub-heading'>Payout Preferences</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <FieldRoot className='gap-1.5'>
            <FieldLabel>Account Holder Name</FieldLabel>
            <Input defaultValue='Synthetic Horizons Music LLC' />
          </FieldRoot>
          <RadioGroup defaultValue='bank' aria-label='Receiving method'>
            <span className='mb-1 block text-sm font-medium'>Receiving Method</span>
            <div className='grid grid-cols-1 gap-3 md:grid-cols-2 w-full'>
              {[
                { v: 'bank', t: 'Bank Transfer', d: 'SWIFT / IBAN' },
                { v: 'paypal', t: 'PayPal', d: 'Instant Payout' }
              ].map((o) => (
                <label
                  key={o.v}
                  className='flex items-start gap-3 border border-border p-3 text-sm has-data-checked:border-primary'
                >
                  <RadioRoot value={o.v} aria-label={o.t} className='mt-0.5' />
                  <span>
                    <span className='block font-medium'>{o.t}</span>
                    <span className='block text-muted-foreground'>{o.d}</span>
                  </span>
                </label>
              ))}
            </div>
          </RadioGroup>
          <FieldRoot className='gap-1.5'>
            <FieldLabel>IBAN / Account Number</FieldLabel>
            <Input placeholder='DE89 3704 0044 …' />
          </FieldRoot>
          <Button disabled className='w-full mt-auto'>
            Save Payout Settings
          </Button>
        </CardContent>
      </Card>

      {/* QR connect */}
      <Card as='div' aria-labelledby='device-connect-title' className='relative h-full p-6'>
        <CardHeader className='text-center'>
          <CardHeading className='h-auto justify-center'>
            <CardTitle id='device-connect-title' as='h5' className='h5 heading'>
              Scan to connect your mobile device
            </CardTitle>
          </CardHeading>
          <CardDescription className='line-clamp-none'>
            Open the Ledger mobile app and scan this code to link your device.
          </CardDescription>
        </CardHeader>
        <CardContent className='grid grid-cols-1 gap-3 my-auto'>
          <div className='flex justify-center pt-2'>
            <PseudoQr />
          </div>
          <Button variant='secondary' className='w-full'>
            Got it
          </Button>
        </CardContent>
      </Card>
    </>
  )
}
