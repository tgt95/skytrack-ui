import { ArrowsHorizontalIcon, DotsThreeIcon } from '@phosphor-icons/react'
import { type DemoMeta } from '@/workbench/shared/demo'
import { Button } from '@/components/ui/button'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { Menu, MenuItem, MenuPopup, MenuPortal, MenuPositioner, MenuTrigger } from '@/components/ui/menu'
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor
} from '@/components/ui/number-field'

export function NavigationThumbnail({ demo }: { demo: DemoMeta }) {
  if (demo.id === 'breadcrumb')
    return (
      <Breadcrumb aria-hidden='true'>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<a href='#home' />}>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<a href='#missions' />}>Missions</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Flight plan</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    )
  if (demo.id === 'sidebar')
    return (
      <div aria-hidden='true' className='flex h-40 w-full max-w-md border border-border bg-background text-[9px]'>
        <nav className='w-1/3 space-y-3 border-r border-border bg-muted/10 p-3'>
          <div className='mb-4 h-2 w-3/4 bg-foreground/60' />
          <div className='flex h-6 items-center border-l-2 border-primary bg-primary/10 px-2'>
            <div className='h-1.5 w-12 bg-foreground/70' />
          </div>
          <div className='h-6 px-2 py-2'>
            <div className='h-1.5 w-10 bg-muted-foreground/45' />
          </div>
          <div className='h-6 px-2 py-2'>
            <div className='h-1.5 w-8 bg-muted-foreground/45' />
          </div>
        </nav>
        <div className='flex-1 p-4'>
          <div className='mb-3 h-2 w-1/3 bg-foreground/60' />
          <div className='mb-2 h-1.5 w-3/4 bg-muted-foreground/30' />
          <div className='h-1.5 w-1/2 bg-muted-foreground/25' />
        </div>
      </div>
    )
  if (demo.id === 'collapsible') return demo.variants[0]?.render()
  if (demo.id === 'page-header')
    return (
      <div
        aria-hidden='true'
        className='flex w-full max-w-md items-start justify-between gap-4 border-b border-border bg-background px-4 py-4'
      >
        <div className='min-w-0 flex-1'>
          <div className='mb-2 h-2.5 w-1/3 bg-foreground/70' />
          <div className='mb-4 h-1.5 w-3/4 bg-muted-foreground/35' />
          <div className='flex gap-2'>
            <span className='h-2 w-12 bg-muted-foreground/20' />
            <span className='h-2 w-14 bg-muted-foreground/20' />
          </div>
        </div>
        <div className='flex shrink-0 gap-2'>
          <span className='h-6 w-12 border border-border bg-muted/10' />
          <span className='h-6 w-14 bg-primary/70' />
        </div>
      </div>
    )
  if (demo.id === 'context-menu')
    return (
      <div className='w-48 space-y-1 border border-border bg-popover p-1 text-sm'>
        <div className='px-3 py-2'>Open</div>
        <div className='bg-accent px-3 py-2'>Copy</div>
        <div className='px-3 py-2'>Rename</div>
      </div>
    )
  if (demo.id === 'command')
    return (
      <div className='w-80 border border-border bg-popover p-3'>
        <div className='mb-3 border-b border-border pb-2 text-sm text-muted-foreground'>Search commands…</div>
        <div className='text-xs font-semibold text-muted-foreground'>SUGGESTIONS</div>
        <div className='mt-2 bg-accent px-3 py-2 text-sm'>Create new mission</div>
        <div className='px-3 py-2 text-sm'>Open settings</div>
      </div>
    )
  if (demo.id === 'otp-field')
    return (
      <div className='flex gap-2'>
        {['4', '8', '', '', '', ''].map((value, index) => (
          <div
            key={index}
            className='flex size-10 items-center justify-center rounded-(--radius) border border-input bg-background font-mono'
          >
            {value}
          </div>
        ))}
      </div>
    )
  if (demo.id === 'number-field')
    return (
      <NumberField defaultValue={100}>
        <NumberFieldScrubArea className='flex items-center gap-1'>
          <NumberFieldScrubAreaCursor>
            <ArrowsHorizontalIcon />
          </NumberFieldScrubAreaCursor>
        </NumberFieldScrubArea>
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label='Decrease amount' />
          <NumberFieldInput />
          <NumberFieldIncrement aria-label='Increase amount' />
        </NumberFieldGroup>
      </NumberField>
    )
  if (demo.id === 'menu')
    return (
      <Menu open={true} modal={false}>
        <MenuTrigger
          render={
            <Button
              variant='ghost'
              size='icon-lg'
              aria-label='More actions'
              className='bg-accent text-accent-foreground'
            />
          }
        >
          <DotsThreeIcon aria-hidden='true' />
        </MenuTrigger>
        <MenuPortal>
          <MenuPositioner side='bottom' align='end' sideOffset={4}>
            <MenuPopup>
              <MenuItem>Rename</MenuItem>
              <MenuItem>Duplicate</MenuItem>
            </MenuPopup>
          </MenuPositioner>
        </MenuPortal>
      </Menu>
    )
  if (demo.id === 'navigation-menu')
    return (
      <div aria-hidden='true' className='relative w-80'>
        <div className='flex items-center gap-2'>
          <div className='flex h-9 w-28 items-center justify-center border border-border'>
            <div className='h-2 w-14 bg-muted-foreground/45' />
            <div className='ml-2 h-1.5 w-1.5 border-b border-r border-muted-foreground/50 rotate-45' />
          </div>
          <div className='flex h-9 w-28 items-center justify-center border border-border'>
            <div className='h-2 w-14 bg-muted-foreground/45' />
            <div className='ml-2 h-1.5 w-1.5 border-b border-r border-muted-foreground/50 rotate-45' />
          </div>
          <div className='h-2 w-8 bg-muted-foreground/35' />
        </div>
        <div className='mt-2 w-64 border border-primary/50 bg-popover p-4 shadow-lg'>
          <div className='mb-3 h-2 w-1/3 bg-foreground/60' />
          <div className='mb-2 h-1.5 w-full bg-muted-foreground/35' />
          <div className='h-1.5 w-3/4 bg-muted-foreground/25' />
        </div>
      </div>
    )
  return null
}
