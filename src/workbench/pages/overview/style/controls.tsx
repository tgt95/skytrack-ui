import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SplitButton, SplitButtonAction, SplitButtonTrigger } from '@/components/ui/split-button'
import { FieldRoot, FieldLabel } from '@/components/ui/field'
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from '@/components/ui/slider'
import { Switch, SwitchThumb } from '@/components/ui/switch'
import { CheckboxRoot } from '@/components/ui/checkbox'
import { RadioGroup, RadioRoot } from '@/components/ui/radio'
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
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
import { Textarea } from '@/components/ui/textarea'
import { Menu, MenuItem, MenuPortal, MenuPopup, MenuPositioner, MenuSeparator, MenuTrigger } from '@/components/ui/menu'
import { AccordionApiExample } from '@/workbench/shared/accordion-faq'
import { IconButtonGrid, publicAssetUrl } from '@/workbench/pages/overview/style/primitives'

export function ControlsSection() {
  return (
    <>
      {/* Controls kitchen-sink */}
      <Card as='div' className='relative h-full p-6 lg:col-span-2'>
        <CardContent className='flex flex-col gap-4'>
          <div className='flex items-center justify-between border border-border p-4'>
            <div className='flex flex-col gap-0.5'>
              <div className='text-sm font-medium'>Two-factor authentication</div>
              <div className='text-sm text-muted-foreground'>Verify via email or phone number.</div>
            </div>
            <Button variant='secondary' size='sm'>
              Enable
            </Button>
          </div>
          <Slider defaultValue={62}>
            <SliderControl>
              <SliderTrack>
                <SliderIndicator />
                <SliderThumb aria-label='Sample value' />
              </SliderTrack>
            </SliderControl>
          </Slider>
          <Input placeholder='Name' startAdornment={<MagnifyingGlassIcon aria-hidden='true' />} />
          <Textarea aria-label='Message' placeholder='Message' rows={3} className='min-h-0 rounded-none' />
          <div className='flex flex-wrap items-center gap-2 text-xs font-semibold'>
            <Badge status='processing' count='Badge' />
            <Badge status='processing' variant='subtle' count='Subtle' />
            <Badge variant='outline' count='Outline' />
          </div>

          <div className='flex items-center gap-8'>
            <RadioGroup defaultValue='a' aria-label='Sample radios' className='flex flex-row items-center gap-2'>
              <RadioRoot value='a' aria-label='Option A' />
              <RadioRoot value='b' aria-label='Option B' />
            </RadioGroup>
            <div className='flex flex-row items-center gap-2'>
              <label className='flex items-center'>
                <CheckboxRoot defaultChecked aria-label='Sample checked' />
              </label>
              <label className='flex items-center'>
                <CheckboxRoot aria-label='Sample unchecked' />
              </label>
            </div>
            <div className='flex flex-row items-center gap-2'>
              <label className='ml-auto flex items-center gap-2 text-sm'>
                <Switch defaultChecked>
                  <SwitchThumb />
                </Switch>
              </label>
              <label className='ml-auto flex items-center gap-2 text-sm'>
                <Switch>
                  <SwitchThumb />
                </Switch>
              </label>
            </div>
          </div>

          <div className='flex flex-wrap items-center gap-2'>
            <div className='flex flex-wrap items-center gap-2'>
              <Button>Primary</Button>
              <Button variant='secondary'>Secondary</Button>
              <Button variant='outline'>Outline</Button>
              <Button variant='ghost'>Ghost</Button>
            </div>

            <div className='ml-auto'>
              <AlertDialog>
                <AlertDialogTrigger render={<Button variant='outline'>Alert Dialog</Button>} />
                <AlertDialogPortal>
                  <AlertDialogBackdrop />
                  <AlertDialogPopup>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Discard changes?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Unsaved edits will be lost. This is the alert-dialog style.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogClose>Cancel</AlertDialogClose>
                      <AlertDialogClose>Discard</AlertDialogClose>
                    </AlertDialogFooter>
                  </AlertDialogPopup>
                </AlertDialogPortal>
              </AlertDialog>
            </div>
            <SplitButton variant='outline'>
              <SplitButtonAction>Split Button</SplitButtonAction>
              <Menu>
                <MenuTrigger render={<SplitButtonTrigger aria-label='More group actions' />} />
                <MenuPortal>
                  <MenuPositioner side='bottom' align='end' sideOffset={4}>
                    <MenuPopup>
                      <MenuItem>Edit</MenuItem>
                      <MenuItem>Duplicate</MenuItem>
                      <MenuItem>Archive</MenuItem>
                      <MenuSeparator />
                      <MenuItem variant='destructive'>Delete</MenuItem>
                    </MenuPopup>
                  </MenuPositioner>
                </MenuPortal>
              </Menu>
            </SplitButton>
          </div>
        </CardContent>
      </Card>

      {/* Icon buttons */}
      <Card as='div' className='relative h-full p-6'>
        <CardContent>
          <IconButtonGrid />
        </CardContent>
      </Card>

      {/* Env vars */}
      <Card as='div' aria-labelledby='environment-variables-title' className='relative h-full p-6'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='environment-variables-title' as='h5' className='h5 heading'>
              Environment Variables
            </CardTitle>
          </CardHeading>
          <CardDescription>Production · 8 variables</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <div className='flex flex-col gap-3'>
            <FieldRoot name='DATABASE_URL'>
              <FieldLabel>DATABASE_URL</FieldLabel>
              <Input type='password' defaultValue='••••••••' autoComplete='off' />
            </FieldRoot>
            <FieldRoot name='NEXT_PUBLIC_API'>
              <FieldLabel>NEXT_PUBLIC_API</FieldLabel>
              <Input type='url' defaultValue='https://api.example.com' />
            </FieldRoot>
            <FieldRoot name='STRIPE_SECRET'>
              <FieldLabel>STRIPE_SECRET</FieldLabel>
              <Input type='password' defaultValue='••••••••' autoComplete='off' />
            </FieldRoot>
            {/* <FieldRoot name='REDIS_URL'>
            <FieldLabel>REDIS_URL</FieldLabel>
            <Input type='password' defaultValue='••••••••' autoComplete='off' />
          </FieldRoot> */}
          </div>
          <div className='flex items-center justify-end gap-2'>
            <Button variant='outline'>Edit</Button>
            <Button variant='default'>Deploy</Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Card as='div' className='relative h-full p-6'>
        <CardContent className='h-full'>
          <Tabs defaultValue='codespaces' className='min-h-0 h-full'>
            <TabsList variant='filled' className='w-full'>
              <TabsTab value='codespaces' className='flex-1'>
                Codespaces
              </TabsTab>
              <TabsTab value='local' className='flex-1'>
                Local
              </TabsTab>
            </TabsList>
            <TabsPanel value='codespaces' className='flex items-center'>
              <div className='w-full flex flex-col items-center gap-2 py-6 text-center'>
                <p className='text-sm font-medium'>No codespaces</p>
                <p className='max-w-64 text-sm text-muted-foreground'>
                  You don&apos;t have any codespaces with this repository checked out
                </p>
                <Button>Create Codespace</Button>
                <a href='#learn-more' className='text-xs text-muted-foreground underline underline-offset-4'>
                  Learn more about codespaces
                </a>
              </div>
            </TabsPanel>
            <TabsPanel value='local'>
              <p className='py-6 text-center text-sm text-muted-foreground'>Clone the repository to work locally.</p>
            </TabsPanel>
          </Tabs>
        </CardContent>
      </Card>

      {/* Accordion API example */}
      <Card as='div' className='relative h-full p-6'>
        <CardContent className='flex flex-col gap-4'>
          <AccordionApiExample />
          <div className='flex gap-2'>
            <Button variant='outline' className='flex-1'>
              Contact Support
            </Button>
            <Button variant='link' className='flex-1'>
              Learn More
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Contributors avatars */}
      <Card as='div' aria-labelledby='contributors-title' className='relative h-full p-6'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='contributors-title' as='h5' className='h5 heading'>
              Contributors
            </CardTitle>
            <CardToolbar aria-label='Contributor count'>
              <Badge status='default' count='312' />
            </CardToolbar>
          </CardHeading>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <div className='flex flex-wrap gap-2'>
            {[
              ['SC', 'Female/1.jpg'],
              ['VL', 'Male/1.jpg'],
              ['NX', 'Female/2.jpg'],
              ['TW', 'Male/2.jpg'],
              ['TS', 'Female/3.jpg'],
              ['ES', 'Male/3.jpg'],
              ['PR', 'Female/4.jpg'],
              ['BB', 'Male/4.jpg'],
              ['WP', 'Female/5.jpg'],
              ['RU', 'Male/5.jpg'],
              ['PC', 'Female/6.jpg'],
              ['VT', 'Male/6.jpg'],
              ['RC', 'Female/7.jpg'],
              ['RC', 'Male/7.jpg'],
              ['VU', 'Female/8.jpg'],
              ['VU', 'Male/8.jpg'],
              ['NG', 'Female/9.jpg'],
              ['NG', 'Male/9.jpg'],
              ['SO', ''],
              ['SO', 'Male/10.jpg']
            ].map(([initials, image]) => (
              <Avatar key={initials}>
                <AvatarImage src={publicAssetUrl(`images/avatars/${image}`)} alt={`Contributor ${initials}`} />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            ))}
          </div>
          <a href='#contributors' className='text-sm underline underline-offset-4'>
            + 810 contributors
          </a>
        </CardContent>
      </Card>
    </>
  )
}
