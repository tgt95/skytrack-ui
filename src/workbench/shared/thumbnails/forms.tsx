import { Fragment } from 'react'
import { TextAlignLeftIcon, TextAlignRightIcon, TextBIcon, TextItalicIcon } from '@phosphor-icons/react'
import { type DemoMeta } from '@/workbench/shared/demo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Calendar } from '@/components/ui/calendar'
import { DatePicker } from '@/components/ui/date-picker'
import { RadioGroup, RadioRoot } from '@/components/ui/radio'
import { Search } from '@/components/ui/search'
import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxValue
} from '@/components/ui/combobox'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup } from '@/components/ui/toggle-group'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/components/ui/toolbar'
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectSeparator,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import {
  Tooltip,
  TooltipArrow,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { Tabs, TabsList, TabsTab } from '@/components/ui/tabs'
import {
  Popover,
  PopoverArrow,
  PopoverDescription,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTitle,
  PopoverTrigger
} from '@/components/ui/popover'

const toolbarFontOptions = [
  { label: 'Helvetica', value: 'helvetica' },
  { label: 'Arial', value: 'arial' },
  { label: 'Inter', value: 'inter', disabled: true }
]

const thumbnailFruitOptions = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Orange', value: 'orange' }
]

import {
  CompactCodeBlockThumbnail,
  thumbnailLanguages,
  type ThumbnailLanguage
} from '@/workbench/shared/thumbnails/code'

function FormThumbnail({ demo }: { demo: DemoMeta }) {
  if (demo.id === 'combobox')
    return (
      <div className='sm:w-64 w-64 space-y-2'>
        <Combobox<ThumbnailLanguage, true>
          items={thumbnailLanguages}
          multiple
          defaultValue={thumbnailLanguages.slice(0, 3)}
        >
          <ComboboxInputGroup shape='chips'>
            <ComboboxValue>
              {(value: ThumbnailLanguage[]) => (
                <ComboboxChips aria-label='Selected languages'>
                  {value.map((language) => (
                    <ComboboxChip key={language.id} aria-label={language.value}>
                      {language.value}
                      <ComboboxChipRemove aria-label={`Remove ${language.value}`} />
                    </ComboboxChip>
                  ))}
                  <ComboboxInput id='thumbnail-combobox-input' aria-label='Add language' placeholder='' />
                </ComboboxChips>
              )}
            </ComboboxValue>
          </ComboboxInputGroup>
        </Combobox>
      </div>
    )
  if (demo.id === 'date-picker')
    return <DatePicker aria-label='Flight date' placeholder='Select a date' className='w-64' />
  if (demo.id === 'radio')
    return (
      <div className='flex w-full justify-center'>
        <div className='w-fit space-y-3'>
          <div className='font-medium'>Best apple</div>
          <RadioGroup defaultValue='fuji-apple' aria-label='Best apple' className='gap-3'>
            {[
              ['fuji-apple', 'Fuji'],
              ['gala-apple', 'Gala'],
              ['granny-smith-apple', 'Granny Smith']
            ].map(([value, label]) => (
              <label key={value} className='flex items-center gap-2'>
                <RadioRoot value={value} />
                {label}
              </label>
            ))}
          </RadioGroup>
        </div>
      </div>
    )
  if (demo.id === 'code-block') return <CompactCodeBlockThumbnail />
  if (demo.id === 'search')
    return <Search aria-label='Search workspaces' defaultValue='Northstar' className='w-full max-w-sm' />
  if (demo.id === 'calendar')
    return (
      <Calendar
        mode='single'
        defaultMonth={new Date(2026, 10, 1, 12)}
        selected={new Date(2026, 10, 10, 12)}
        hideNavigation
        components={{ MonthCaption: () => <div className='hidden' /> }}
        className='p-0'
      />
    )
  if (demo.id === 'input') return <Input aria-label='Name' placeholder='e.g. Colm Tuite' className='w-56' />
  if (demo.id === 'select')
    return (
      <Select items={thumbnailFruitOptions} defaultValue='apple'>
        <SelectTrigger aria-label='Apple' className='w-48'>
          <SelectValue placeholder='Select apple' />
          <SelectIcon />
        </SelectTrigger>
        <SelectPortal>
          <SelectPositioner side='bottom' align='start' sideOffset={4}>
            <SelectPopup>
              <SelectList>
                {thumbnailFruitOptions.map((fruit) => (
                  <SelectItem key={fruit.value} value={fruit.value}>
                    <SelectItemIndicator />
                    <SelectItemText>{fruit.label}</SelectItemText>
                  </SelectItem>
                ))}
              </SelectList>
            </SelectPopup>
          </SelectPositioner>
        </SelectPortal>
      </Select>
    )
  if (demo.id === 'popover')
    return (
      <div className='flex h-36 pt-12 w-full items-center justify-center'>
        <Popover open>
          <PopoverTrigger
            render={
              <Button variant='outline' size='sm'>
                View details
              </Button>
            }
          />
          <PopoverPortal>
            <PopoverPositioner side='top' sideOffset={12}>
              <PopoverPopup className='pointer-events-none'>
                <PopoverArrow />
                <PopoverTitle>Notifications</PopoverTitle>
                <PopoverDescription>You are all caught up.</PopoverDescription>
              </PopoverPopup>
            </PopoverPositioner>
          </PopoverPortal>
        </Popover>
      </div>
    )
  if (demo.id === 'tooltip')
    return (
      <TooltipProvider>
        <div className='flex h-36 pt-12 w-full items-center justify-center'>
          <Tooltip open>
            <TooltipTrigger
              render={
                <Button variant='outline' size='sm'>
                  Copy
                </Button>
              }
            />
            <TooltipPortal>
              <TooltipPositioner side='top' sideOffset={12}>
                <TooltipPopup className='pointer-events-none'>
                  <TooltipArrow />
                  Copied
                </TooltipPopup>
              </TooltipPositioner>
            </TooltipPortal>
          </Tooltip>
        </div>
      </TooltipProvider>
    )
  if (demo.id === 'button') return <Button>Button</Button>
  if (demo.id === 'toolbar')
    return (
      <Toolbar className=''>
        <ToggleGroup defaultValue={['align-left']} size='sm' aria-label='Text alignment' className='border-0 p-0'>
          <ToolbarButton render={<Toggle />} value='align-left' aria-label='Align left'>
            <TextAlignLeftIcon />
          </ToolbarButton>
          <ToolbarButton render={<Toggle />} value='align-right' aria-label='Align right'>
            <TextAlignRightIcon />
          </ToolbarButton>
        </ToggleGroup>
        <ToolbarSeparator />
        <ToggleGroup defaultValue={['bold']} size='sm' aria-label='Text formatting' className='border-0 p-0'>
          <ToolbarButton render={<Toggle />} value='bold' aria-label='Bold' className='border-0 font-semibold'>
            <TextBIcon />
          </ToolbarButton>
          <ToolbarButton render={<Toggle />} value='italic' aria-label='Italic' className='border-0 italic'>
            <TextItalicIcon />
          </ToolbarButton>
        </ToggleGroup>
        <ToolbarSeparator />
        <Select items={toolbarFontOptions} defaultValue='helvetica'>
          <ToolbarButton
            render={<SelectTrigger size='sm' className='w-32' />}
            className='justify-between'
            aria-label='Font family'
          >
            <SelectValue />
            <SelectIcon />
          </ToolbarButton>
          <SelectPortal>
            <SelectPositioner side='bottom' align='start' sideOffset={4}>
              <SelectPopup>
                <SelectList>
                  {toolbarFontOptions.map((font) => (
                    <Fragment key={font.value}>
                      {font.value === 'inter' && <SelectSeparator />}
                      <SelectItem value={font.value} disabled={font.disabled}>
                        <SelectItemIndicator />
                        <SelectItemText>{font.label}</SelectItemText>
                      </SelectItem>
                    </Fragment>
                  ))}
                </SelectList>
              </SelectPopup>
            </SelectPositioner>
          </SelectPortal>
        </Select>
      </Toolbar>
    )
  if (demo.id === 'tabs')
    return (
      <Tabs defaultValue='overview' className='w-auto max-auto max-w-xl'>
        <TabsList variant='filled' className='w-auto'>
          <TabsTab value='overview'>Overview</TabsTab>
          <TabsTab value='projects'>Projects</TabsTab>
          <TabsTab value='account'>Account</TabsTab>
        </TabsList>
      </Tabs>
    )
  return null
}

export { FormThumbnail }
