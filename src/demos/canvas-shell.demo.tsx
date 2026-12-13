import { useState } from 'react'
import {
  CursorIcon,
  PlusIcon,
  LightningIcon,
  FunnelIcon,
  PaperPlaneRightIcon,
  HandPalmIcon,
  ShareNetworkIcon,
  ExportIcon,
  MagnifyingGlassPlusIcon,
  MagnifyingGlassMinusIcon,
  CheckCircleIcon
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardHeading, CardTitle, CardToolbar } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FieldRoot, FieldLabel, FieldControl } from '@/components/ui/field'
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from '@/components/ui/toolbar'
import { Menubar } from '@/components/ui/menubar'
import { CodeBlock, CodeBlockContent, CodeBlockLine } from '@/components/ui/code-block'
import { Menu, MenuTrigger, MenuPortal, MenuPositioner, MenuPopup, MenuItem } from '@/components/ui/menu'
import { PageHeader } from '@/components/ui/page-header'
import { ShellDemoBrand } from './shell-demo.shared'
import type { DemoMeta } from '@/workbench/shared/demo'

export function CanvasShellMock() {
  const [activeTool, setActiveTool] = useState('select')
  const [selectedNode, setSelectedNode] = useState('action')

  return (
    <div
      data-shell-demo-frame
      className='flex h-120 w-full flex-col overflow-hidden rounded-(--radius) border border-border bg-canvas text-foreground shadow-xs'
    >
      <header className='flex h-14 shrink-0 items-center gap-4 border-b border-border bg-card px-3'>
        <div className='flex items-center gap-2'>
          <ShellDemoBrand name='Flow Studio' />
        </div>
        <Menubar>
          <Menu>
            <MenuTrigger render={<Button variant='ghost' />}>File</MenuTrigger>
            <MenuPortal>
              <MenuPositioner side='bottom' align='start' sideOffset={4}>
                <MenuPopup>
                  <MenuItem>New Pipeline</MenuItem>
                  <MenuItem>Open Flow…</MenuItem>
                  <MenuItem>Save</MenuItem>
                </MenuPopup>
              </MenuPositioner>
            </MenuPortal>
          </Menu>
          <Menu>
            <MenuTrigger render={<Button variant='ghost' />}>Edit</MenuTrigger>
            <MenuPortal>
              <MenuPositioner side='bottom' align='start' sideOffset={4}>
                <MenuPopup>
                  <MenuItem>Undo</MenuItem>
                  <MenuItem>Redo</MenuItem>
                  <MenuItem>Cut Node</MenuItem>
                </MenuPopup>
              </MenuPositioner>
            </MenuPortal>
          </Menu>
          <Menu>
            <MenuTrigger render={<Button variant='ghost' />}>View</MenuTrigger>
            <MenuPortal>
              <MenuPositioner side='bottom' align='start' sideOffset={4}>
                <MenuPopup>
                  <MenuItem>Zoom In</MenuItem>
                  <MenuItem>Zoom Out</MenuItem>
                  <MenuItem>Fit to Screen</MenuItem>
                </MenuPopup>
              </MenuPositioner>
            </MenuPortal>
          </Menu>
          <Menu>
            <MenuTrigger render={<Button variant='ghost' />}>Run</MenuTrigger>
            <MenuPortal>
              <MenuPositioner side='bottom' align='start' sideOffset={4}>
                <MenuPopup>
                  <MenuItem>Test Run</MenuItem>
                  <MenuItem>Deploy</MenuItem>
                </MenuPopup>
              </MenuPositioner>
            </MenuPortal>
          </Menu>
        </Menubar>
      </header>

      <PageHeader
        title={
          <span className='flex items-center gap-2'>
            Lead Qualification Pipeline
            <Badge count='Saved' variant='outline' />
          </span>
        }
        toolbar={
          <div className='flex items-center gap-2'>
            <Button variant='outline'>
              <ShareNetworkIcon />
              Share
            </Button>
            <Button>
              <ExportIcon />
              Deploy Flow
            </Button>
          </div>
        }
      />

      <div className='flex min-h-0 flex-1 overflow-hidden'>
        <div className='shrink-0 border-r border-border bg-card p-2'>
          <Toolbar orientation='vertical' aria-label='Canvas tools'>
            <ToolbarGroup>
              <ToolbarButton
                isActivated={activeTool === 'select'}
                onClick={() => setActiveTool('select')}
                size='icon'
                aria-label='Select tool'
              >
                <CursorIcon />
              </ToolbarButton>
              <ToolbarButton
                isActivated={activeTool === 'hand'}
                onClick={() => setActiveTool('hand')}
                size='icon'
                aria-label='Pan tool'
              >
                <HandPalmIcon />
              </ToolbarButton>
            </ToolbarGroup>
            <ToolbarSeparator />
            <ToolbarGroup>
              <ToolbarButton size='icon' aria-label='Trigger node'>
                <LightningIcon />
              </ToolbarButton>
              <ToolbarButton size='icon' aria-label='Filter logic node'>
                <FunnelIcon />
              </ToolbarButton>
              <ToolbarButton size='icon' aria-label='Action node'>
                <PaperPlaneRightIcon />
              </ToolbarButton>
            </ToolbarGroup>
            <ToolbarSeparator />
            <ToolbarButton size='icon' aria-label='Add block'>
              <PlusIcon />
            </ToolbarButton>
          </Toolbar>
        </div>

        <div className='relative flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-auto bg-muted/15 p-6'>
          <div
            aria-hidden='true'
            className='absolute inset-0 opacity-40'
            style={{
              backgroundImage: 'radial-gradient(var(--border) 1px, transparent 1px)',
              backgroundSize: '16px 16px'
            }}
          />
          <div className='relative z-0 flex flex-col items-center gap-6'>
            <Button
              type='button'
              onClick={() => setSelectedNode('trigger')}
              variant={selectedNode === 'trigger' ? 'secondary' : 'outline'}
              size='lg'
              aria-pressed={selectedNode === 'trigger'}
              className='h-auto w-64 flex-col items-stretch justify-start whitespace-normal text-left'
            >
              <span className='flex items-center justify-between'>
                <span className='flex items-center gap-2'>
                  <LightningIcon weight='fill' />
                  Webhook: New Form Lead
                </span>
                <Badge count='Trigger' variant='outline' />
              </span>
              <span className='font-mono text-muted-foreground'>POST /api/v1/intake</span>
            </Button>

            <div aria-hidden='true' className='flex flex-col items-center text-muted-foreground'>
              <div className='h-5 w-px bg-border' />
              <div className='size-1.5 rounded-full bg-border' />
            </div>

            <Button
              type='button'
              onClick={() => setSelectedNode('action')}
              variant={selectedNode === 'action' ? 'secondary' : 'outline'}
              size='lg'
              aria-pressed={selectedNode === 'action'}
              className='h-auto w-64 flex-col items-stretch justify-start whitespace-normal text-left'
            >
              <span className='flex items-center justify-between'>
                <span className='flex items-center gap-2'>
                  <CheckCircleIcon className='text-success' weight='fill' />
                  Sync to Enterprise CRM
                </span>
                <Badge count='Action' status='success' />
              </span>
              <span className='font-mono text-muted-foreground'>Target: Salesforce Deals</span>
            </Button>
          </div>
        </div>

        <Card size='md' className='w-72 shrink-0 overflow-y-auto'>
          <CardHeader>
            <CardHeading>
              <CardTitle>Inspector</CardTitle>
            </CardHeading>
            <div>
              <h3>{selectedNode === 'trigger' ? 'Webhook Listener' : 'CRM Dispatcher'}</h3>
              <Badge count={selectedNode === 'trigger' ? 'Event Source' : 'Ready'} variant='outline' />
            </div>
          </CardHeader>
          <CardContent className='space-y-4'>
            <FieldRoot>
              <FieldLabel>Target Route</FieldLabel>
              <FieldControl
                size='sm'
                value={selectedNode === 'trigger' ? '/api/leads' : 'https://api.salesforce.com'}
                readOnly
              />
            </FieldRoot>
            <FieldRoot>
              <FieldLabel>Retry Interval</FieldLabel>
              <FieldControl size='sm' value='3 Retries (Backoff: 2s)' readOnly />
            </FieldRoot>
            <FieldRoot>
              <FieldLabel>Payload Mapping</FieldLabel>
              <CodeBlock size='xs'>
                <CodeBlockContent>
                  <CodeBlockLine>&#123; lead_id, status: &quot;new&quot; &#125;</CodeBlockLine>
                </CodeBlockContent>
              </CodeBlock>
            </FieldRoot>
          </CardContent>
          <CardToolbar>
            <Button>Save Configuration</Button>
          </CardToolbar>
        </Card>
      </div>

      <footer className='flex h-10 shrink-0 items-center justify-between border-t border-border bg-card px-3'>
        <div className='flex items-center gap-2'>
          <Button variant='ghost' size='icon' aria-label='Zoom out'>
            <MagnifyingGlassMinusIcon />
          </Button>
          <span className='font-mono'>100%</span>
          <Button variant='ghost' size='icon' aria-label='Zoom in'>
            <MagnifyingGlassPlusIcon />
          </Button>
          <span>Coords: X: 420px, Y: 180px</span>
        </div>
        <div className='flex items-center gap-2 text-success'>
          <Badge dot status='success' />
          Execution: Idle (Completed in 42ms)
        </div>
      </footer>
    </div>
  )
}

export const demo: DemoMeta = {
  id: 'canvas-shell',
  title: 'Workspace / Canvas-centric Shell',
  description:
    'Infinite visual canvas with docked toolbars and property inspector for nodal pipelines and visual editors.',
  group: 'UI shell',
  variants: [{ name: 'Default', render: () => <CanvasShellMock /> }]
}
