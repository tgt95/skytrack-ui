import { CodeIcon, MagnifyingGlassIcon, MoonIcon, PaletteIcon, SunIcon, XIcon } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import {
  Tooltip,
  TooltipArrow,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { TabsList, TabsTab } from '@/components/ui/tabs'
import skytrackLogo from '../../../public/skytrack-logo-full.svg?raw'
import { SHOWCASE_PANELS, type View } from './registry'
import { SearchTrigger } from './search-trigger'
import { ViewSwitcher } from './view-switcher'

type AppHeaderProps = {
  view: View
  componentId: string | null
  query: string
  onQueryChange: (query: string) => void
  onClearQuery: () => void
  onNavigate: (view: View) => void
  onOpenSearch: () => void
  dark: boolean
  onToggleTheme: () => void
}

export function AppHeader ({
  view,
  componentId,
  query,
  onQueryChange,
  onClearQuery,
  onNavigate,
  onOpenSearch,
  dark,
  onToggleTheme
}: AppHeaderProps) {
  return (
    <header className='sticky top-0 z-1 flex h-14 w-full items-center gap-1 border-b border-border bg-card/90 backdrop-blur sm:gap-0 md:z-40'>
      <div className='flex h-14 w-(--sidebar-width) shrink-0 items-center gap-2 border-r border-sidebar-border pl-5 pr-2'>
        <button
          type='button'
          aria-label='Home'
          onClick={() => onNavigate('home')}
          className='flex cursor-pointer items-center gap-2 rounded-(--radius) focus-visible:outline-2 focus-visible:outline-primary'
        >
          <span
            aria-hidden='true'
            className='block h-6 [&>svg]:block [&>svg]:h-full [&>svg]:w-full'
            dangerouslySetInnerHTML={{ __html: skytrackLogo }}
          />
          <span className='relative flex h-5 items-center justify-center'>
            <Badge count='ui' variant='outline' className='shrink-0 border-primary text-sm font-semibold' />
            <span className='absolute -top-1 -left-1 size-2 border border-primary bg-background' />
            <span className='absolute -top-1 -right-1 size-2 border border-primary bg-background' />
            <span className='absolute -bottom-1 -left-1 size-2 border border-primary bg-background' />
            <span className='absolute -right-1 -bottom-1 size-2 border border-primary bg-background' />
          </span>
        </button>
        {(view === 'components' || view === 'pattern' || view === 'foundations') && (
          <SidebarTrigger className='ml-auto' />
        )}
      </div>

      <div className='flex h-full min-h-0 flex-1 flex-row items-center justify-end gap-2 px-4'>
        <ViewSwitcher view={view} onSelect={onNavigate} />
        {view === 'components' && (
          <>
            {!componentId && (
              <Input
                startAdornment={<MagnifyingGlassIcon />}
                endAdornment={
                  <>
                    {query !== '' ? (
                      <Button size='icon-xs' variant='ghost' aria-label='Clear filter' onClick={onClearQuery}>
                        <XIcon />
                      </Button>
                    ) : (
                      <Badge size='sm' count='⌘ K' className='hidden rounded-(--radius) sm:inline-flex' />
                    )}
                  </>
                }
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder='Search components'
                className='hidden w-full min-w-0 sm:flex sm:max-w-60'
              />
            )}
            <SearchTrigger onOpen={onOpenSearch} />
            {componentId && (
              <>
                <Separator orientation='vertical' className='h-[calc(100%-var(--spacing)*8)]' />
                <div className='flex flex-row items-center gap-2'>
                  <div className='hidden text-xs text-muted-foreground sm:block'>View as:</div>
                  <TabsList variant='filled' width='hug' aria-label='Guidance audience' className='shrink-0'>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger
                          render={
                            <TabsTab
                              value='designer'
                              render={
                                <Button size='icon' variant='ghost'>
                                  <PaletteIcon />
                                </Button>
                              }
                            />
                          }
                          aria-label='Designer'
                        />
                        <TooltipPortal>
                          <TooltipPositioner sideOffset={8}>
                            <TooltipPopup>
                              Designer
                              <TooltipArrow />
                            </TooltipPopup>
                          </TooltipPositioner>
                        </TooltipPortal>
                      </Tooltip>
                    </TooltipProvider>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger
                          render={
                            <TabsTab
                              value='developer'
                              render={
                                <Button size='icon' variant='ghost'>
                                  <CodeIcon />
                                </Button>
                              }
                            />
                          }
                          aria-label='Developer'
                        />
                        <TooltipPortal>
                          <TooltipPositioner sideOffset={8}>
                            <TooltipPopup>
                              Developer
                              <TooltipArrow />
                            </TooltipPopup>
                          </TooltipPositioner>
                        </TooltipPortal>
                      </Tooltip>
                    </TooltipProvider>
                  </TabsList>
                </div>
              </>
            )}
          </>
        )}
        {view === 'showcase' && (
          <div className='flex flex-row items-center gap-2'>
            <div className='hidden text-xs text-muted-foreground sm:block'>Show:</div>
            <TabsList variant='filled' width='hug' aria-label='Showcase view' className='shrink-0'>
              {SHOWCASE_PANELS.map(([panel, index, label]) => (
                <TooltipProvider key={panel}>
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <TabsTab value={panel} aria-label={`${index} ${label}`} className='font-mono'>
                          {index}
                        </TabsTab>
                      }
                    />
                    <TooltipPortal>
                      <TooltipPositioner sideOffset={8}>
                        <TooltipPopup>
                          {label}
                          <TooltipArrow />
                        </TooltipPopup>
                      </TooltipPositioner>
                    </TooltipPortal>
                  </Tooltip>
                </TooltipProvider>
              ))}
            </TabsList>
          </div>
        )}
        <Button onClick={onToggleTheme} aria-label='Toggle theme' size='icon' variant='outline'>
          {dark ? <SunIcon /> : <MoonIcon />}
        </Button>
      </div>
    </header>
  )
}
