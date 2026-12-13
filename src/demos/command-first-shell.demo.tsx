import { useEffect, useState } from 'react'
import {
  MagnifyingGlassIcon,
  PlusIcon,
  ArrowRightIcon,
  ChartBarIcon,
  FileTextIcon,
  GearSixIcon,
  CheckCircleIcon
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardHeading, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut
} from '@/components/ui/command'
import { PageHeader } from '@/components/ui/page-header'
import { ShellDemoBrand } from './shell-demo.shared'
import type { DemoMeta } from '@/workbench/shared/demo'

export function CommandFirstShellMock() {
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !event.altKey && !event.shiftKey) {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const commands = [
    { id: 'new-invoice', label: 'Create new Invoice', group: 'Actions', icon: PlusIcon },
    { id: 'go-acme', label: 'Go to Customer: Acme Corp', group: 'Navigation', icon: ArrowRightIcon },
    { id: 'monthly-report', label: 'Run Monthly Financial Report', group: 'Analytics', icon: ChartBarIcon },
    { id: 'audit-log', label: 'View Security Audit Logs', group: 'System', icon: FileTextIcon },
    { id: 'api-keys', label: 'Rotate Production API Keys', group: 'Actions', icon: GearSixIcon }
  ]

  return (
    <div
      data-shell-demo-frame
      className='relative flex h-120 w-full flex-col overflow-hidden rounded-(--radius) border border-border bg-canvas text-foreground shadow-xs'
    >
      <header className='flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-3'>
        <ShellDemoBrand name='SkyFlow' />
        <div className='w-80'>
          <Button variant='outline' onClick={() => setPaletteOpen(true)} className='w-full justify-between'>
            <span className='flex items-center gap-2'>
              <MagnifyingGlassIcon />
              Search or type a command...
            </span>
            <Badge count='⌘ K' variant='outline' />
          </Button>
        </div>
        <div className='flex items-center gap-3'>
          <Button variant='outline' onClick={() => setPaletteOpen(!paletteOpen)}>
            {paletteOpen ? 'Close Overlay' : 'Open Palette'}
          </Button>
          <Avatar>
            <AvatarFallback>DX</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <div className='min-h-0 flex-1 overflow-y-auto'>
        <PageHeader
          className='sticky top-0 z-20'
          title='Command Center'
          toolbar={
            <div>
              <Badge count='Power User Mode' variant='outline' />
            </div>
          }
        >
          <p className='text-muted-foreground'>Keyboard-first workspace designed for high-frequency operations.</p>
        </PageHeader>

        <div className='grid grid-cols-1 gap-4 p-6 sm:grid-cols-3'>
          <Card size='md'>
            <CardHeader>
              <CardHeading>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeading>
            </CardHeader>
            <CardContent>
              <p>Deployed v4.12.0 to US-East</p>
              <p className='flex items-center gap-2 text-success'>
                <CheckCircleIcon />
                Success · 14m ago
              </p>
            </CardContent>
          </Card>
          <Card size='md'>
            <CardHeader>
              <CardHeading>
                <CardTitle>Active Workflows</CardTitle>
              </CardHeading>
            </CardHeader>
            <CardContent>
              <p>18 pipelines healthy</p>
              <p className='text-muted-foreground'>Avg execution 120ms</p>
            </CardContent>
          </Card>
          <Card size='md'>
            <CardHeader>
              <CardHeading>
                <CardTitle>Quick Key</CardTitle>
              </CardHeading>
            </CardHeader>
            <CardContent>
              <p className='font-mono'>Press ⌘+K anytime</p>
              <p className='text-muted-foreground'>Jump directly to any entity</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {paletteOpen && (
        <div
          className='absolute inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 pt-[12%]'
          // fixed inset-0 z-50 overflow-y-auto overscroll-contain flex items-start justify-center p-4 pt-[12vh]
          onClick={() => setPaletteOpen(false)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setPaletteOpen(false)
          }}
        >
          <div
            role='dialog'
            aria-modal='true'
            aria-label='Command palette'
            className='w-full max-w-xl'
            onClick={(event) => event.stopPropagation()}
          >
            <Command className='h-auto max-h-[80%] shadow-lg'>
              <CommandInput placeholder='Type a command or jump to entity...' autoFocus />
              <CommandList>
                <CommandEmpty />
                <CommandGroup heading='Suggestions'>
                  {commands.map((command) => {
                    const Icon = command.icon
                    return (
                      <CommandItem key={command.id} onSelect={() => setPaletteOpen(false)}>
                        <Icon />
                        <span>{command.label}</span>
                        <Badge count={command.group} variant='outline' className='ml-auto' />
                      </CommandItem>
                    )
                  })}
                </CommandGroup>
              </CommandList>
              <CommandGroup heading='Keyboard shortcuts'>
                <CommandItem className='bg-card-nested' disabled>
                  <span>Navigate with ↑ and ↓</span>
                  <CommandShortcut>Select with ↵</CommandShortcut>
                  <CommandShortcut>Esc to close</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </Command>
          </div>
        </div>
      )}
    </div>
  )
}

export const demo: DemoMeta = {
  id: 'command-first-shell',
  title: 'Command-driven / Search-first Shell',
  description: 'Command palette and search-first shell minimizing chrome and maximizing keyboard velocity.',
  group: 'UI shell',
  variants: [{ name: 'Default', render: () => <CommandFirstShellMock /> }]
}
