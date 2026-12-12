import {
  CameraIcon,
  CloudIcon,
  CreditCardIcon,
  GlobeIcon,
  ImageIcon,
  PlusCircleIcon,
  RecordIcon,
  UploadSimpleIcon,
  XIcon
} from '@phosphor-icons/react'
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
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { ToggleGroup } from '@/components/ui/toggle-group'
import { Toggle } from '@/components/ui/toggle'
import { Separator } from '@/components/ui/separator'
import { FieldDescription, FieldLabel, FieldRoot } from '@/components/ui/field'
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

const ORDER_TYPES = [
  { value: 'market', label: 'Market Order' },
  { value: 'limit', label: 'Limit Order' },
  { value: 'stop', label: 'Stop Order' }
]
const SEVERITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' }
]
const ISSUE_COMPONENTS = [
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'map', label: 'Map' },
  { value: 'planner', label: 'Planner' }
]
const PUBLIC_EMAILS = [
  { value: 'm@sh designs', label: 'm@sh designs' },
  { value: 'm@gmail.com', label: 'm@gmail.com' }
]
const FROM_ACCOUNTS = [{ value: 'checking', label: 'Main Checking (··8402) — $12,450.00' }]
const TO_ACCOUNTS = [{ value: 'savings', label: 'High Yield Savings (··1192) — $42,100.00' }]

export function AccountCardsSection() {
  return (
    <>
      {/* Buy investment */}
      <Card aria-labelledby='buy-investment-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='buy-investment-title'>Buy Investment</CardTitle>
          </CardHeading>
          <CardDescription>Market orders execute at the current price.</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <FieldRoot className='gap-1.5'>
            <FieldLabel>Amount to Invest</FieldLabel>
            <Input defaultValue='1,000.00' startAdornment={<span>$</span>} />
          </FieldRoot>
          <FieldRoot className='min-w-0 gap-1.5'>
            <Select<string> items={ORDER_TYPES} defaultValue='market'>
              <SelectLabel>Order Type</SelectLabel>
              <SelectTrigger className='w-full'>
                <SelectValue />
                <SelectIcon />
              </SelectTrigger>
              <SelectPortal>
                <SelectPositioner side='bottom' align='start' sideOffset={4}>
                  <SelectPopup>
                    <SelectList>
                      {ORDER_TYPES.map((item) => (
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
          <div className='flex flex-col gap-1 text-sm'>
            <div className='flex items-center justify-between'>
              <span className='text-muted-foreground'>Estimated Shares</span>
              <span className='font-semibold tabular-nums'>1.95</span>
            </div>
            <div className='flex items-center justify-between'>
              <span className='text-muted-foreground'>Buying Power</span>
              <span className='font-semibold tabular-nums'>$12,450.00</span>
            </div>
          </div>
          <Button className='w-full'>Review Order</Button>
          <CardDescription className='line-clamp-none'>
            Trades are typically executed within minutes during market hours.
          </CardDescription>
        </CardContent>
      </Card>

      {/* Report bug */}
      <Card aria-labelledby='report-bug-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='report-bug-title'>Report Bug</CardTitle>
          </CardHeading>
          <CardDescription>Help us fix issues faster.</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <FieldRoot className='gap-1.5'>
            <FieldLabel>Title</FieldLabel>
            <Input placeholder='Brief description of the issue' />
          </FieldRoot>
          <div className='grid grid-cols-2 gap-3'>
            <FieldRoot className='min-w-0 gap-1.5'>
              <Select<string> items={SEVERITIES} defaultValue='medium'>
                <SelectLabel>Severity</SelectLabel>
                <SelectTrigger className='w-full'>
                  <SelectValue />
                  <SelectIcon />
                </SelectTrigger>
                <SelectPortal>
                  <SelectPositioner side='bottom' align='start' sideOffset={4}>
                    <SelectPopup>
                      <SelectList>
                        {SEVERITIES.map((item) => (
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
            <FieldRoot className='min-w-0 gap-1.5'>
              <Select<string> items={ISSUE_COMPONENTS} defaultValue='dashboard'>
                <SelectLabel>Component</SelectLabel>
                <SelectTrigger className='w-full'>
                  <SelectValue />
                  <SelectIcon />
                </SelectTrigger>
                <SelectPortal>
                  <SelectPositioner side='bottom' align='start' sideOffset={4}>
                    <SelectPopup>
                      <SelectList>
                        {ISSUE_COMPONENTS.map((item) => (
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
          <FieldRoot className='gap-1.5'>
            <FieldLabel htmlFor='bug-steps'>Steps to reproduce</FieldLabel>
            <Textarea
              id='bug-steps'
              rows={5}
              placeholder={'1. Go to\n2. Click on\n3. Observe…'}
              className='min-h-0 rounded-none'
            />
          </FieldRoot>
          <div className='flex justify-end gap-2'>
            <Button variant='outline'>Attach File</Button>
            <Button>Submit Bug</Button>
          </div>
        </CardContent>
      </Card>

      {/* Profile */}
      <Card aria-labelledby='profile-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='profile-title'>Profile</CardTitle>
          </CardHeading>
          <CardDescription>Manage your profile information.</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <FieldRoot className='gap-1.5'>
            <FieldLabel>Name</FieldLabel>
            <Input placeholder='shadcn' />
            <FieldDescription className='text-xs'>
              Your name may appear around GitHub where you contribute. You can remove it at any time.
            </FieldDescription>
          </FieldRoot>
          <FieldRoot className='min-w-0 gap-1.5'>
            <Select<string> items={PUBLIC_EMAILS} defaultValue='m@sh designs'>
              <SelectLabel>Public Email</SelectLabel>
              <SelectTrigger className='w-full'>
                <SelectValue />
                <SelectIcon />
              </SelectTrigger>
              <SelectPortal>
                <SelectPositioner side='bottom' align='start' sideOffset={4}>
                  <SelectPopup>
                    <SelectList>
                      {PUBLIC_EMAILS.map((item) => (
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
          <FieldRoot className='gap-1.5'>
            <FieldLabel htmlFor='profile-bio'>Bio</FieldLabel>
            <Textarea
              id='profile-bio'
              rows={2}
              placeholder='Tell us a little bit about yourself'
              className='min-h-0 rounded-none'
            />
            <span className='text-xs text-muted-foreground'>
              You can @mention other users and organizations to link to them.
            </span>
          </FieldRoot>
          <Button className='w-full'>Save Profile</Button>
        </CardContent>
      </Card>

      {/* Social links */}
      <Card aria-labelledby='social-links-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='social-links-title'>Social Links</CardTitle>
          </CardHeading>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          {[
            { icon: PlusCircleIcon, label: 'Spotify Artist URL', v: 'spotify.com/artist/3j…2k', ph: undefined },
            { icon: CameraIcon, label: 'Instagram Handle', v: '@julianduryea_music', ph: undefined },
            { icon: CloudIcon, label: 'SoundCloud URL', v: undefined, ph: 'soundcloud.com/username' },
            { icon: GlobeIcon, label: 'Website', v: undefined, ph: 'https://yoursite.com' }
          ].map((f) => (
            <FieldRoot key={f.label} className='gap-1.5'>
              <FieldLabel>{f.label}</FieldLabel>
              <Input
                size='default'
                defaultValue={f.v}
                placeholder={f.ph}
                startAdornment={<f.icon aria-hidden='true' />}
              />
            </FieldRoot>
          ))}
          <div className='flex justify-end gap-2'>
            <Button variant='secondary'>Discard</Button>
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>

      {/* Cover art upload */}
      <Card aria-labelledby='cover-art-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='cover-art-title'>Cover Art</CardTitle>
          </CardHeading>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <label
            htmlFor='ov-cover-art'
            className='flex flex-col items-center gap-1 text-xs font-normal uppercase tracking-wider text-muted-foreground'
          >
            Cover Art
          </label>
          <label
            htmlFor='ov-cover-art'
            className='flex aspect-square w-full cursor-pointer items-center justify-center border border-border'
          >
            <ImageIcon aria-hidden='true' className='size-10 text-muted-foreground/50' />
          </label>
          <input id='ov-cover-art' accept='image/jpeg,image/png' className='sr-only' type='file' />
          <Button variant='secondary' className='w-full'>
            <UploadSimpleIcon aria-hidden='true' /> Upload Artwork
          </Button>
          <CardDescription className='line-clamp-none'>
            Minimum 3000 × 3000px
            <br />
            JPEG or PNG only
          </CardDescription>
        </CardContent>
      </Card>

      {/* Explore catalog empty */}
      <Card aria-labelledby='explore-catalog-title'>
        <CardContent className='flex flex-col items-center gap-2 py-6 text-center'>
          <RecordIcon aria-hidden='true' className='size-8 text-muted-foreground' />
          <h2 id='explore-catalog-title' className='text-sm font-medium'>
            Explore Catalog
          </h2>
          <p className='max-w-64 text-sm text-muted-foreground'>
            Check your ISRC codes, metadata, and visual assets before going live.
          </p>
          <Button>View Catalog</Button>
        </CardContent>
      </Card>

      {/* Set milestone */}
      <Card aria-labelledby='new-milestone-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='new-milestone-title'>Set a new milestone</CardTitle>
          </CardHeading>
          <CardDescription className='line-clamp-none'>
            Define your financial target and we&apos;ll help you pace your savings.
          </CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <FieldRoot className='gap-1.5'>
            <FieldLabel>Goal Name</FieldLabel>
            <Input placeholder='e.g. New Car, Home Downpayment' />
          </FieldRoot>
          <div className='grid grid-cols-2 gap-3'>
            <FieldRoot className='gap-1.5'>
              <FieldLabel>Target Amount</FieldLabel>
              <Input defaultValue='$15,000' />
            </FieldRoot>
            <FieldRoot className='gap-1.5'>
              <FieldLabel>Target Date</FieldLabel>
              <Input defaultValue='Dec 2025' />
            </FieldRoot>
          </div>
          <Button className='w-full'>Create Goal</Button>
          <Button variant='outline' className='w-full'>
            Cancel
          </Button>
        </CardContent>
      </Card>

      {/* Connect bank empty */}
      <Card aria-labelledby='connect-bank-title'>
        <CardHeader className='text-center'>
          <CardHeading className='h-auto justify-center'>
            <CardTitle id='connect-bank-title'>Connect Bank</CardTitle>
          </CardHeading>
        </CardHeader>
        <CardContent className='flex flex-col items-center gap-2 py-6 text-center'>
          <CreditCardIcon aria-hidden='true' className='size-8 text-muted-foreground' />
          <p className='max-w-64 text-sm text-muted-foreground'>
            Link your payout method to receive monthly royalty distributions automatically.
          </p>
          <Button>Set Up Payouts</Button>
        </CardContent>
      </Card>

      {/* Book appointment */}
      <Card aria-labelledby='book-appointment-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='book-appointment-title'>Book Appointment</CardTitle>
          </CardHeading>
          <CardDescription>Dr. Sarah Chen · Cardiology</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <div className='flex flex-col gap-2'>
            <span className='text-sm font-medium'>Available on March 18, 2026</span>
            <ToggleGroup aria-label='Appointment time' defaultValue={['9:00 AM']}>
              {['9:00 AM', '10:30 AM', '11:00 AM', '1:30 PM'].map((t) => (
                <Toggle key={t} value={t} aria-label={t}>
                  {t}
                </Toggle>
              ))}
            </ToggleGroup>
          </div>
          <div
            role='alert'
            className='border border-border bg-card-nested px-3 py-2 text-sm text-card-nested-foreground'
          >
            <p className='font-medium'>New patient?</p>
            <p className='text-muted-foreground'>Please arrive 15 minutes early.</p>
          </div>
          <Button className='w-full'>Book Appointment</Button>
        </CardContent>
      </Card>

      {/* Transfer funds */}
      <Card aria-labelledby='transfer-funds-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='transfer-funds-title'>Transfer Funds</CardTitle>
            <CardToolbar aria-label='Transfer actions'>
              <Button variant='ghost' size='icon-sm' aria-label='Close transfer'>
                <XIcon />
              </Button>
            </CardToolbar>
          </CardHeading>
          <CardDescription>Move money between your connected accounts.</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <FieldRoot className='gap-1.5'>
            <FieldLabel>Amount to Transfer</FieldLabel>
            <Input defaultValue='1,200.00' startAdornment={<span>$</span>} />
          </FieldRoot>
          <FieldRoot className='min-w-0 gap-1.5'>
            <Select<string> items={FROM_ACCOUNTS} defaultValue='checking'>
              <SelectLabel>From Account</SelectLabel>
              <SelectTrigger className='w-full'>
                <SelectValue />
                <SelectIcon />
              </SelectTrigger>
              <SelectPortal>
                <SelectPositioner side='bottom' align='start' sideOffset={4}>
                  <SelectPopup>
                    <SelectList>
                      {FROM_ACCOUNTS.map((item) => (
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
          <FieldRoot className='min-w-0 gap-1.5'>
            <Select<string> items={TO_ACCOUNTS} defaultValue='savings'>
              <SelectLabel>To Account</SelectLabel>
              <SelectTrigger className='w-full'>
                <SelectValue />
                <SelectIcon />
              </SelectTrigger>
              <SelectPortal>
                <SelectPositioner side='bottom' align='start' sideOffset={4}>
                  <SelectPopup>
                    <SelectList>
                      {TO_ACCOUNTS.map((item) => (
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
          <div className='flex flex-col bg-card-nested px-4 py-2 text-sm text-card-nested-foreground'>
            <div className='flex items-center justify-between py-1'>
              <span className='text-muted-foreground'>Estimated arrival</span>
              <span className='font-medium'>Today, Apr 14</span>
            </div>
            <Separator />
            <div className='flex items-center justify-between py-1'>
              <span className='text-muted-foreground'>Transaction fee</span>
              <span className='font-medium tabular-nums'>$0.00</span>
            </div>
            <Separator />
            <div className='flex items-center justify-between py-1'>
              <span className='font-medium'>Total amount</span>
              <span className='font-semibold tabular-nums'>$1,200.00</span>
            </div>
          </div>
          <Button className='w-full'>Confirm Transfer</Button>
        </CardContent>
      </Card>
    </>
  )
}
