import { useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import {
  AirplaneTakeoffIcon,
  ArrowsDownUpIcon,
  CaretDownIcon,
  ChartPieIcon,
  CopyIcon,
  CrosshairIcon,
  CubeIcon,
  DiscordLogoIcon,
  DotsThreeIcon,
  DroneIcon,
  ExportIcon,
  FloppyDiskIcon,
  FolderOpenIcon,
  GearSixIcon,
  GithubLogoIcon,
  GlobeHemisphereWestIcon,
  HandIcon,
  KeyboardIcon,
  ListChecksIcon,
  MagnifyingGlassMinusIcon,
  MagnifyingGlassPlusIcon,
  MapPinIcon,
  MouseLeftClickIcon,
  MouseRightClickIcon,
  MouseScrollIcon,
  PathIcon,
  PencilSimpleIcon,
  PlusIcon,
  PolygonIcon,
  QuestionIcon,
  RulerIcon,
  SidebarIcon,
  StackIcon
} from '@phosphor-icons/react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Menu, MenuItem, MenuPopup, MenuPortal, MenuPositioner, MenuTrigger } from '@/components/ui/menu'
import { ProgressStepIndicator } from '@/components/ui/progress-indicator'
import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport
} from '@/components/ui/scroll-area'
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { SplitButton, SplitButtonAction, SplitButtonTrigger } from '@/components/ui/split-button'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup } from '@/components/ui/toggle-group'
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from '@/components/ui/toolbar'
import type { DemoMeta } from '@/workbench/shared/demo'

export type WorkbenchShellProps = {
  breadcrumbs: ReactNode
  topActions: ReactNode
  railNav: ReactNode
  railTools?: ReactNode
  railFooter: ReactNode
  viewportHeader?: ReactNode
  viewportCanvas: ReactNode
  viewportTopLeft?: ReactNode
  viewportTopRight?: ReactNode
  viewportBottomLeft?: ReactNode
  viewportBottomRight?: ReactNode
  rightPane: ReactNode
  rightOpen: boolean
  onToggleRightPane?: () => void
  defaultRightWidth?: number
  minRightWidth?: number
  maxRightWidth?: number
  statusLeft: ReactNode
  statusCenter?: ReactNode
  statusRight?: ReactNode
}

/**
 * Reusable 5-region Workbench shell (TopNav, LeftRail, CenterViewport, RightPane, StatusBar).
 * Extracted from skytrack-mission-studio: TopNav min-h-12 px-4, LeftRail w-14, RightPane 400px (min 320px).
 */
export function WorkbenchShell({
  breadcrumbs,
  topActions,
  railNav,
  railTools,
  railFooter,
  viewportHeader,
  viewportCanvas,
  viewportTopLeft,
  viewportTopRight,
  viewportBottomLeft,
  viewportBottomRight,
  rightPane,
  rightOpen,
  defaultRightWidth = 400,
  minRightWidth = 320,
  maxRightWidth = 640,
  statusLeft,
  statusCenter,
  statusRight
}: WorkbenchShellProps) {
  const [rightWidth, setRightWidth] = useState(defaultRightWidth)
  const dragState = useRef<{ startX: number; startWidth: number } | null>(null)

  const handleResizePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault()
    dragState.current = { startX: event.clientX, startWidth: rightWidth }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleResizePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragState.current) return
    const delta = dragState.current.startX - event.clientX
    const next = Math.min(maxRightWidth, Math.max(minRightWidth, dragState.current.startWidth + delta))
    setRightWidth(Math.round(next))
  }

  const handleResizePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragState.current) return
    dragState.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <div
      data-shell-demo-frame
      className='flex h-170 w-full flex-col overflow-hidden rounded-(--radius) border border-border bg-canvas text-foreground shadow-xs'
    >
      {/* TopNav: exact min-h-12 py-[7.5px] px-4 from studio header.tsx */}
      <header className='flex min-h-12 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 py-[7.5px]'>
        <div className='flex min-w-0 items-center gap-2'>{breadcrumbs}</div>
        <div className='flex shrink-0 items-center gap-1.5'>{topActions}</div>
      </header>

      {/* Main workspace row */}
      <div className='flex min-h-0 flex-1 overflow-hidden'>
        {/* LeftSidebar: exact basis-14 (56px) py-2 px-0 gap-3 from studio-left-rail.tsx */}
        <aside className='flex w-14 shrink-0 flex-col items-center justify-between gap-3 border-r border-border bg-card px-0 py-2'>
          <div className='flex w-full flex-col items-center gap-2'>{railNav}</div>
          <div className='mt-auto flex w-full flex-col items-center gap-2'>
            {railTools}
            {railFooter}
          </div>
        </aside>

        {/* Center column: optional stage sub-header + 3D/map viewport */}
        <div className='flex min-w-0 flex-1 flex-col overflow-hidden'>
          {viewportHeader ? (
            <div className='flex shrink-0 items-center border-b border-border bg-card px-4 py-1.5'>
              {viewportHeader}
            </div>
          ) : null}

          <main className='relative min-h-0 min-w-0 flex-1 overflow-hidden bg-canvas'>
            {viewportCanvas}
            {viewportTopLeft ? (
              <div className='pointer-events-auto absolute top-2.5 left-2.5 z-10 flex flex-col gap-2'>
                {viewportTopLeft}
              </div>
            ) : null}
            {viewportTopRight ? (
              <div className='pointer-events-auto absolute top-3 right-3 z-10'>{viewportTopRight}</div>
            ) : null}
            {viewportBottomLeft ? (
              <div className='pointer-events-auto absolute bottom-3 left-3 z-10'>{viewportBottomLeft}</div>
            ) : null}
            {viewportBottomRight ? (
              <div className='pointer-events-auto absolute right-3 bottom-3 z-10 flex flex-col gap-2'>
                {viewportBottomRight}
              </div>
            ) : null}
          </main>
        </div>

        {/* RightPane: exact default 400px, min 320px from studio-inspector.tsx + drag resize handle */}
        {rightOpen ? (
          <aside
            style={{ width: `${rightWidth}px` }}
            className='relative flex shrink-0 flex-col border-l border-border bg-card'
          >
            <div
              role='separator'
              aria-orientation='vertical'
              aria-label='Resize inspector panel'
              onPointerDown={handleResizePointerDown}
              onPointerMove={handleResizePointerMove}
              onPointerUp={handleResizePointerUp}
              onPointerCancel={handleResizePointerUp}
              className='absolute top-0 bottom-0 left-0 z-20 w-1.5 -translate-x-1/2 cursor-col-resize hover:bg-primary/25'
            />
            <ScrollArea className='min-h-0 flex-1'>
              <ScrollAreaViewport className='h-full'>
                <ScrollAreaContent className='gap-0 p-0'>{rightPane}</ScrollAreaContent>
              </ScrollAreaViewport>
              <ScrollAreaScrollbar orientation='vertical'>
                <ScrollAreaThumb />
              </ScrollAreaScrollbar>
            </ScrollArea>
          </aside>
        ) : null}
      </div>

      {/* StatusBar: flexible slot-based footer (left, optional center, right) */}
      <footer className='flex min-h-9 shrink-0 items-center justify-between gap-2.5 border-t border-border bg-card px-3 py-1'>
        <div className='flex min-w-0 items-center gap-3'>{statusLeft}</div>
        {statusCenter ? <div className='flex shrink-0 items-center gap-2'>{statusCenter}</div> : null}
        {statusRight ? <div className='flex shrink-0 items-center gap-1'>{statusRight}</div> : null}
      </footer>
    </div>
  )
}

function SkyTrackMark({ showName = false }: { showName?: boolean }) {
  return (
    <span className='inline-flex items-center gap-2'>
      <span className='flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-xs'>
        <svg viewBox='0 0 16 16' className='size-3.5' fill='none' aria-hidden='true'>
          <path d='M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' />
        </svg>
      </span>
      {showName ? <span className='text-sm font-semibold text-foreground'>SkyTrack</span> : null}
    </span>
  )
}

function ViewCubeMock() {
  return (
    <svg viewBox='0 0 80 80' className='size-18 drop-shadow-xs' aria-label='3D ViewCube'>
      <polygon points='40,8 70,22 40,36 10,22' fill='var(--card)' stroke='var(--border-strong)' strokeWidth='1' />
      <polygon points='10,22 40,36 40,68 10,54' fill='var(--muted)' stroke='var(--border-strong)' strokeWidth='1' />
      <polygon points='40,36 70,22 70,54 40,68' fill='var(--card)' stroke='var(--border-strong)' strokeWidth='1' />
      <text x='40' y='25' textAnchor='middle' fontSize='8' fontWeight='700' fill='var(--primary)'>
        TOP
      </text>
      <text x='24' y='48' textAnchor='middle' fontSize='7.5' fontWeight='600' fill='var(--foreground)'>
        WEST
      </text>
      <text x='56' y='48' textAnchor='middle' fontSize='7.5' fontWeight='600' fill='var(--foreground)'>
        SOUTH
      </text>
    </svg>
  )
}

function RailItem({
  icon,
  label,
  active,
  onClick
}: {
  icon: ReactNode
  label: string
  active?: boolean
  onClick?: () => void
}) {
  return (
    <button
      type='button'
      onClick={onClick}
      className={`relative flex w-full flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-medium transition-colors ${
        active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
      }`}
    >
      {active ? <span className='absolute top-1.5 bottom-1.5 left-0 w-0.5 rounded-r bg-primary' /> : null}
      <span className='text-lg'>{icon}</span>
      <span>{label}</span>
    </button>
  )
}

export function WorkbenchShellDemo() {
  const [context, setContext] = useState<'mission' | 'world'>('mission')
  const [rightOpen, setRightOpen] = useState(true)
  const [missionNav, setMissionNav] = useState<'plan' | 'fly' | 'report'>('plan')
  const [worldNav, setWorldNav] = useState<'overview' | 'ground' | 'spawn' | 'scale' | 'location'>('overview')
  const [activeTool, setActiveTool] = useState('hand')
  const [worldViewMode, setWorldViewMode] = useState(['visual'])
  const [missionStage, setMissionStage] = useState(0)
  const [missionTab, setMissionTab] = useState('design')
  const [editing, setEditing] = useState(false)
  const [altitude, setAltitude] = useState('12.00')
  const [safety, setSafety] = useState('Obstacle avoidance')

  const isMission = context === 'mission'

  return (
    <div className='flex w-full flex-col gap-3'>
      {/* Context switcher outside the shell to prove shell invariance */}
      <div className='flex flex-wrap items-center justify-between gap-2 rounded-(--radius) border border-border bg-card px-3 py-2'>
        <div className='flex items-center gap-2 text-xs text-muted-foreground'>
          <span className='font-medium text-foreground'>Context Preset:</span>
          <span>Same &lt;WorkbenchShell&gt; geometry (400px right pane, 56px rail), swapped domain slots</span>
        </div>
        <ToggleGroup
          value={[context]}
          onValueChange={(next) => {
            const val = next[0]
            if (val === 'mission' || val === 'world') setContext(val)
          }}
        >
          <Toggle value='mission' size='sm'>
            Mission Studio
          </Toggle>
          <Toggle value='world' size='sm'>
            World Inspector
          </Toggle>
        </ToggleGroup>
      </div>

      <WorkbenchShell
        rightOpen={rightOpen}
        statusLeft={
          <>
            <Button
              size='sm'
              variant='ghost'
              onClick={() => setRightOpen((prev) => !prev)}
              aria-label={rightOpen ? 'Hide panel' : 'Show panel'}
            >
              <SidebarIcon className='rotate-180' weight={rightOpen ? 'fill' : 'regular'} />
              {rightOpen ? 'Hide panel (\\)' : 'Show panel (\\)'}
            </Button>
            <Button size='sm' variant='ghost'>
              <KeyboardIcon />
              Keyboard Shortcuts
            </Button>
            <div className='hidden items-center gap-3 border-l border-border pl-3 text-muted-foreground sm:flex'>
              <span className='inline-flex items-center gap-1.5 whitespace-nowrap'>
                <MouseLeftClickIcon className='size-4' weight='fill' /> Rotate
              </span>
              <span className='inline-flex items-center gap-1.5 whitespace-nowrap'>
                <MouseScrollIcon className='size-4' /> Zoom
              </span>
              <span className='inline-flex items-center gap-1.5 whitespace-nowrap'>
                <MouseRightClickIcon className='size-4' weight='fill' /> Pan
              </span>
            </div>
          </>
        }
        statusRight={
          <>
            <Button size='icon-sm' variant='ghost' aria-label='Discord community'>
              <DiscordLogoIcon className='size-4' />
            </Button>
            <Button size='icon-sm' variant='ghost' aria-label='GitHub repository'>
              <GithubLogoIcon className='size-4' />
            </Button>
            <span className='mx-1 h-5 shrink-0 border-l border-border' aria-hidden='true' />
            <span className='inline-flex shrink-0 items-center whitespace-nowrap text-muted-foreground'>
              {isMission ? 'v1.2.59' : 'v1.2'}
            </span>
          </>
        }
        breadcrumbs={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href='#'>
                  <SkyTrackMark showName={!isMission} />
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href='#'>{isMission ? "Tuan's project" : 'Worlds'}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{isMission ? 'Leeville Pike Flight' : 'Leeville Pike'}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        topActions={
          isMission ? (
            <>
              <Button variant='outline' onClick={() => setEditing((v) => !v)}>
                <PencilSimpleIcon />
                {editing ? 'Done' : 'Edit'}
              </Button>
              <Button disabled={!editing}>
                <FloppyDiskIcon />
                Save
              </Button>
            </>
          ) : (
            <>
              <SplitButton variant='outline'>
                <SplitButtonAction>
                  <ExportIcon />
                  Export (.GLB)
                </SplitButtonAction>
                <Menu>
                  <MenuTrigger render={<SplitButtonTrigger aria-label='Export options' />} />
                  <MenuPortal>
                    <MenuPositioner side='bottom' align='end'>
                      <MenuPopup>
                        <MenuItem>Export (.GLB)</MenuItem>
                        <MenuItem>Export Collision Mesh</MenuItem>
                      </MenuPopup>
                    </MenuPositioner>
                  </MenuPortal>
                </Menu>
              </SplitButton>
              <Button variant='outline'>
                <GlobeHemisphereWestIcon />
                Publish
              </Button>
              <Button variant='outline'>
                <PencilSimpleIcon />
                Edit
              </Button>
              <Button variant='outline' size='icon' aria-label='More actions'>
                <DotsThreeIcon />
              </Button>
            </>
          )
        }
        railNav={
          isMission ? (
            <>
              <RailItem
                icon={<ListChecksIcon weight={missionNav === 'plan' ? 'fill' : 'regular'} />}
                label='Plan'
                active={missionNav === 'plan'}
                onClick={() => setMissionNav('plan')}
              />
              <RailItem
                icon={<DroneIcon weight={missionNav === 'fly' ? 'fill' : 'regular'} />}
                label='Fly'
                active={missionNav === 'fly'}
                onClick={() => setMissionNav('fly')}
              />
              <RailItem
                icon={<ChartPieIcon weight={missionNav === 'report' ? 'fill' : 'regular'} />}
                label='Report'
                active={missionNav === 'report'}
                onClick={() => setMissionNav('report')}
              />
            </>
          ) : (
            <>
              <RailItem
                icon={<ListChecksIcon weight={worldNav === 'overview' ? 'fill' : 'regular'} />}
                label='Overview'
                active={worldNav === 'overview'}
                onClick={() => setWorldNav('overview')}
              />
              <RailItem
                icon={<StackIcon weight={worldNav === 'ground' ? 'fill' : 'regular'} />}
                label='Ground'
                active={worldNav === 'ground'}
                onClick={() => setWorldNav('ground')}
              />
              <RailItem
                icon={<AirplaneTakeoffIcon weight={worldNav === 'spawn' ? 'fill' : 'regular'} />}
                label='Spawn'
                active={worldNav === 'spawn'}
                onClick={() => setWorldNav('spawn')}
              />
              <RailItem
                icon={<RulerIcon weight={worldNav === 'scale' ? 'fill' : 'regular'} />}
                label='Scale'
                active={worldNav === 'scale'}
                onClick={() => setWorldNav('scale')}
              />
              <RailItem
                icon={<MapPinIcon weight={worldNav === 'location' ? 'fill' : 'regular'} />}
                label='Location'
                active={worldNav === 'location'}
                onClick={() => setWorldNav('location')}
              />
            </>
          )
        }
        railTools={
          isMission ? (
            <Toolbar orientation='vertical' aria-label='Mission drawing tools' className='border-0 bg-transparent p-0'>
              <ToolbarGroup className='flex-col gap-1'>
                <ToolbarButton
                  size='icon'
                  isActivated={activeTool === 'hand'}
                  onClick={() => setActiveTool('hand')}
                  aria-label='Pan tool'
                >
                  <HandIcon weight={activeTool === 'hand' ? 'fill' : 'regular'} />
                </ToolbarButton>
                <ToolbarButton
                  size='icon'
                  isActivated={activeTool === 'home'}
                  onClick={() => setActiveTool('home')}
                  aria-label='Home point tool'
                >
                  <AirplaneTakeoffIcon weight={activeTool === 'home' ? 'fill' : 'regular'} />
                </ToolbarButton>
                <ToolbarButton
                  size='icon'
                  isActivated={activeTool === 'waypoint'}
                  onClick={() => setActiveTool('waypoint')}
                  aria-label='Waypoint tool'
                >
                  <PathIcon weight={activeTool === 'waypoint' ? 'fill' : 'regular'} />
                </ToolbarButton>
                <ToolbarButton
                  size='icon'
                  isActivated={activeTool === 'polygon'}
                  onClick={() => setActiveTool('polygon')}
                  aria-label='Area polygon tool'
                >
                  <PolygonIcon weight={activeTool === 'polygon' ? 'fill' : 'regular'} />
                </ToolbarButton>
                <ToolbarButton
                  size='icon'
                  isActivated={activeTool === 'zone'}
                  onClick={() => setActiveTool('zone')}
                  aria-label='Zone tool'
                >
                  <StackIcon weight={activeTool === 'zone' ? 'fill' : 'regular'} />
                </ToolbarButton>
              </ToolbarGroup>
            </Toolbar>
          ) : undefined
        }
        railFooter={
          <Avatar className='size-7'>
            <AvatarFallback>T</AvatarFallback>
          </Avatar>
        }
        viewportHeader={
          isMission ? (
            <ProgressStepIndicator
              aria-label='Mission stage'
              variant='inline'
              steps={[{ label: 'Design' }, { label: 'Simulation' }]}
              currentStep={missionStage}
              onStepChange={setMissionStage}
              className='-my-1.5'
            />
          ) : undefined
        }
        viewportCanvas={
          <div
            className={`relative flex h-full w-full items-center justify-center ${
              isMission ? 'bg-neutral-950 text-white' : 'bg-card text-foreground'
            }`}
          >
            {/* Simulated 3D terrain mesh */}
            <div className='relative flex flex-col items-center'>
              {!isMission ? (
                <svg viewBox='0 0 120 90' className='mb-1 size-24 self-start -translate-x-10' aria-hidden='true'>
                  <line x1='20' y1='70' x2='20' y2='15' stroke='#2563eb' strokeWidth='1.5' />
                  <line x1='20' y1='70' x2='95' y2='75' stroke='#16a34a' strokeWidth='1.5' />
                  <line x1='20' y1='70' x2='5' y2='85' stroke='#dc2626' strokeWidth='1.5' />
                </svg>
              ) : null}
              <div
                className={`flex h-44 w-96 -skew-x-18 items-center justify-center rounded-(--radius) border shadow-sm ${
                  isMission
                    ? 'border-emerald-500/40 bg-emerald-950/70 text-emerald-300'
                    : 'border-emerald-600/35 bg-emerald-500/20 text-emerald-900'
                }`}
              >
                <span className='skew-x-18 text-xs font-medium'>
                  {isMission ? '3D Point Cloud / Mesh — Leeville Pike' : '3D World Mesh — Leeville-Pike-roof.glb'}
                </span>
              </div>
              {isMission ? (
                <div className='mt-3 flex flex-col items-center gap-1 self-end translate-x-6'>
                  <Badge variant='default' count='HOME' />
                  <span className='size-3.5 rounded-full border-2 border-white bg-primary shadow-sm' />
                </div>
              ) : (
                <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex size-7 items-center justify-center rounded-full border-2 border-white bg-primary text-primary-foreground shadow-md'>
                  <MapPinIcon className='size-4' weight='fill' />
                </div>
              )}
            </div>
          </div>
        }
        viewportTopLeft={
          isMission ? (
            <div className='flex flex-wrap items-center gap-2'>
              <div className='flex items-center gap-2.5 rounded-(--radius) border border-border bg-card px-2.5 py-1.5 text-xs text-foreground shadow-sm'>
                <DroneIcon className='size-4 text-muted-foreground' />
                <div>
                  <div className='font-medium leading-tight'>DJI Air 2S</div>
                  <div className='text-[11px] text-muted-foreground'>All routes</div>
                </div>
                <CaretDownIcon className='size-3.5 text-muted-foreground' />
                <Separator orientation='vertical' className='h-6' />
                <Button size='icon-xs' variant='ghost' aria-label='Add drone'>
                  <PlusIcon />
                </Button>
              </div>
              <div className='flex items-center gap-2.5 rounded-(--radius) border border-border bg-card px-2.5 py-1.5 text-xs text-foreground shadow-sm'>
                <GlobeHemisphereWestIcon className='size-4 text-muted-foreground' />
                <div>
                  <div className='font-medium leading-tight'>Leeville Pike roof assessment</div>
                  <div className='text-[11px] text-muted-foreground'>3D</div>
                </div>
                <CaretDownIcon className='size-3.5 text-muted-foreground' />
              </div>
            </div>
          ) : (
            <ToggleGroup
              value={worldViewMode}
              onValueChange={(next) => {
                if (next[0]) setWorldViewMode([next[0]])
              }}
              className='rounded-(--radius) border border-border bg-card p-0.5 shadow-xs'
            >
              <Toggle value='visual' size='sm'>
                <CubeIcon />
                Visual
              </Toggle>
              <Toggle value='collision' size='sm'>
                <StackIcon />
                Collision
              </Toggle>
            </ToggleGroup>
          )
        }
        viewportTopRight={<ViewCubeMock />}
        viewportBottomLeft={
          isMission ? (
            <div className='flex flex-col gap-1 text-[11px] font-medium text-white/90'>
              <span>5 m</span>
              <div className='h-1.5 w-20 border-x border-b border-white/90' />
            </div>
          ) : (
            <div className='rounded-(--radius) border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground shadow-xs'>
              COLLISION LAYERS: 42,210
            </div>
          )
        }
        viewportBottomRight={
          isMission ? (
            <>
              <Toolbar orientation='vertical' className='rounded-(--radius) border border-border bg-card p-1 shadow-sm'>
                <ToolbarGroup>
                  <ToolbarButton size='icon' aria-label='Zoom in'>
                    <MagnifyingGlassPlusIcon />
                  </ToolbarButton>
                  <ToolbarButton size='icon' aria-label='Zoom out'>
                    <MagnifyingGlassMinusIcon />
                  </ToolbarButton>
                  <ToolbarButton size='icon' aria-label='Center'>
                    <CrosshairIcon />
                  </ToolbarButton>
                  <ToolbarSeparator />
                  <ToolbarButton size='icon' aria-label='Toggle 2D/3D'>
                    <span className='text-[11px] font-semibold'>2D</span>
                  </ToolbarButton>
                </ToolbarGroup>
              </Toolbar>
              <Toolbar orientation='vertical' className='rounded-(--radius) border border-border bg-card p-1 shadow-sm'>
                <ToolbarGroup>
                  <ToolbarButton size='icon' aria-label='Viewport settings'>
                    <GearSixIcon />
                  </ToolbarButton>
                  <ToolbarButton size='icon' aria-label='Map layers'>
                    <StackIcon />
                  </ToolbarButton>
                </ToolbarGroup>
              </Toolbar>
            </>
          ) : undefined
        }
        rightPane={
          isMission ? (
            <Tabs value={missionTab} onValueChange={setMissionTab} className='flex w-full flex-col gap-0'>
              <div className='flex min-h-16 items-center justify-between gap-2 border-b border-border p-3'>
                <TabsList variant='filled'>
                  <TabsTab value='design'>Design</TabsTab>
                  <TabsTab value='code'>Code</TabsTab>
                  <TabsTab value='preview'>Preview</TabsTab>
                </TabsList>
                <Button size='icon-sm' variant='ghost' aria-label='3D scene view'>
                  <CubeIcon />
                </Button>
              </div>
              <TabsPanel value='design' className='flex w-full flex-col'>
                <Collapsible defaultOpen className='flex w-full flex-col gap-3 border-b border-border p-3'>
                  <div className='flex items-center gap-1'>
                    <h3 className='h6 m-0'>Mission settings</h3>
                    <Button size='icon-xs' variant='ghost' aria-label='About mission settings'>
                      <QuestionIcon />
                    </Button>
                    <span className='flex-1' />
                    <CollapsibleTrigger
                      render={<Button size='icon-xs' variant='ghost' aria-label='Toggle mission settings' />}
                    >
                      <CaretDownIcon />
                    </CollapsibleTrigger>
                  </div>
                  <CollapsiblePanel className='flex flex-col gap-3'>
                    <div className='flex items-center justify-between gap-3'>
                      <span className='text-sm text-muted-foreground'>Take-off altitude (m)</span>
                      <Select value={altitude} onValueChange={(v) => v && setAltitude(v)}>
                        <SelectTrigger className='w-46'>
                          <SelectValue />
                          <SelectIcon />
                        </SelectTrigger>
                        <SelectPortal>
                          <SelectPositioner side='bottom' align='end' sideOffset={4}>
                            <SelectPopup>
                              <SelectList>
                                <SelectItem value='12.00'>
                                  <SelectItemText>12.00</SelectItemText>
                                </SelectItem>
                                <SelectItem value='25.00'>
                                  <SelectItemText>25.00</SelectItemText>
                                </SelectItem>
                              </SelectList>
                            </SelectPopup>
                          </SelectPositioner>
                        </SelectPortal>
                      </Select>
                    </div>
                    <div className='flex items-center justify-between gap-3'>
                      <span className='text-sm text-muted-foreground'>Safety options</span>
                      <Select value={safety} onValueChange={(v) => v && setSafety(v)}>
                        <SelectTrigger className='w-46'>
                          <SelectValue />
                          <SelectIcon />
                        </SelectTrigger>
                        <SelectPortal>
                          <SelectPositioner side='bottom' align='end' sideOffset={4}>
                            <SelectPopup>
                              <SelectList>
                                <SelectItem value='Obstacle avoidance'>
                                  <SelectItemText>Obstacle avoidance</SelectItemText>
                                </SelectItem>
                                <SelectItem value='Return to home'>
                                  <SelectItemText>Return to home</SelectItemText>
                                </SelectItem>
                              </SelectList>
                            </SelectPopup>
                          </SelectPositioner>
                        </SelectPortal>
                      </Select>
                    </div>
                  </CollapsiblePanel>
                </Collapsible>

                <div className='p-3'>
                  <section className='flex flex-col gap-2 rounded-(--radius) border border-border bg-background p-3'>
                    <div className='text-sm font-semibold'>Checks</div>
                    <Alert variant='default'>
                      <AlertDescription>
                        Mission empty. Add Mission logic (at least 2 waypoints) to start Simulation.
                      </AlertDescription>
                    </Alert>
                  </section>
                </div>
              </TabsPanel>
              <TabsPanel value='code' className='p-4 text-xs text-muted-foreground'>
                Mission script editor slot
              </TabsPanel>
              <TabsPanel value='preview' className='p-4 text-xs text-muted-foreground'>
                Mission preview summary slot
              </TabsPanel>
            </Tabs>
          ) : (
            <div className='flex flex-col gap-4 p-4 text-xs'>
              <section className='flex flex-col gap-3'>
                <h3 className='text-base font-medium text-foreground'>General</h3>
                <div className='grid grid-cols-2 gap-x-4 gap-y-3'>
                  <div className='col-span-2'>
                    <div className='text-muted-foreground'>World name</div>
                    <div className='mt-0.5 text-sm font-medium'>Leeville Pike</div>
                  </div>
                  <div className='col-span-2'>
                    <div className='text-muted-foreground'>Source</div>
                    <div className='mt-0.5 font-mono text-foreground'>Leeville-Pike-roof.glb</div>
                  </div>
                  <div>
                    <div className='text-muted-foreground'>Size</div>
                    <div className='mt-0.5 font-medium'>245.3 MB</div>
                  </div>
                  <div>
                    <div className='text-muted-foreground'>Weight</div>
                    <div className='mt-0.5 inline-flex items-center gap-1.5 font-medium'>
                      <span className='inline-flex gap-0.5' aria-hidden='true'>
                        <span className='h-2.5 w-1 rounded-xs bg-warning' />
                        <span className='h-2.5 w-1 rounded-xs bg-warning' />
                      </span>
                      Medium
                    </div>
                  </div>
                  <div>
                    <div className='text-muted-foreground'>Created</div>
                    <div className='mt-0.5'>Oct 20, 2026 - 10:14</div>
                  </div>
                  <div>
                    <div className='text-muted-foreground'>Owner</div>
                    <div className='mt-0.5 inline-flex items-center gap-1.5'>
                      <Avatar className='size-4 text-[9px]'>
                        <AvatarFallback>T</AvatarFallback>
                      </Avatar>
                      <span>Tuan Trinh (Me)</span>
                    </div>
                  </div>
                  <div>
                    <div className='text-muted-foreground'>Proceed type</div>
                    <div className='mt-0.5'>Import</div>
                  </div>
                  <div>
                    <div className='text-muted-foreground'>Status</div>
                    <div className='mt-0.5'>
                      <Badge status='success' count='READY' variant='subtle' />
                    </div>
                  </div>
                  <div className='col-span-2'>
                    <div className='text-muted-foreground'>Local path</div>
                    <div className='mt-1 flex items-center justify-between gap-1 rounded-(--radius) border border-border bg-card-nested px-2 py-1'>
                      <span className='truncate font-mono text-[11px]'>
                        ~/SkyTrack/worlds/wld_7Q2M4K/original/Leeville-Pike-r...
                      </span>
                      <div className='flex shrink-0 items-center gap-0.5'>
                        <Button size='icon-xs' variant='ghost' aria-label='Copy path'>
                          <CopyIcon />
                        </Button>
                        <Button size='icon-xs' variant='ghost' aria-label='Open folder'>
                          <FolderOpenIcon />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <Separator />

              <section className='flex flex-col gap-3'>
                <div className='flex items-center justify-between gap-2'>
                  <h3 className='text-base font-medium text-foreground'>Location</h3>
                  <Badge variant='outline' count='ENU · HEADING_DEG = 0' />
                </div>
                <div className='grid grid-cols-2 gap-x-4 gap-y-3'>
                  <div>
                    <div className='text-muted-foreground'>Origin</div>
                    <div className='mt-0.5 font-mono'>10.8231, 106.6297 · 4.0 m</div>
                  </div>
                  <div>
                    <div className='text-muted-foreground'>North</div>
                    <div className='mt-0.5'>12°</div>
                  </div>
                  <div>
                    <div className='text-muted-foreground'>Scale</div>
                    <div className='mt-0.5'>0.98 (58.8 × 35.3 × 8.8 m)</div>
                  </div>
                  <div>
                    <div className='text-muted-foreground'>Spawn</div>
                    <div className='mt-0.5 font-mono'>(-9.0, -4.5, 0.0) m</div>
                  </div>
                </div>
              </section>

              <Separator />

              <section className='flex flex-col gap-2.5'>
                <h3 className='text-base font-medium text-foreground'>Used in missions</h3>
                <div className='overflow-hidden rounded-(--radius) border border-border'>
                  <div className='grid grid-cols-[1fr_5.5rem_2rem] items-center border-b border-border bg-muted/40 px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground'>
                    <span className='inline-flex items-center gap-1'>
                      Mission <ArrowsDownUpIcon className='size-3' />
                    </span>
                    <span className='inline-flex items-center gap-1'>
                      Project <ArrowsDownUpIcon className='size-3' />
                    </span>
                    <span />
                  </div>
                  <div className='divide-y divide-border bg-card'>
                    <div className='grid grid-cols-[1fr_5.5rem_2rem] items-center px-2.5 py-2'>
                      <span className='truncate'>Leeville Pike roof assess...</span>
                      <span className='text-muted-foreground'>Inspection</span>
                      <Button size='icon-xs' variant='ghost' aria-label='Open mission'>
                        <FolderOpenIcon />
                      </Button>
                    </div>
                    <div className='grid grid-cols-[1fr_5.5rem_2rem] items-center px-2.5 py-2'>
                      <span className='truncate'>Leeville Pike roof assess...</span>
                      <span className='text-muted-foreground'>Inspection</span>
                      <Button size='icon-xs' variant='ghost' aria-label='Open mission'>
                        <FolderOpenIcon />
                      </Button>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )
        }
      />
    </div>
  )
}

function SlotPlaceholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-(--radius) border border-dashed border-border-strong bg-muted/40 px-2 py-1 text-xs text-muted-foreground ${className}`}
    >
      <span>{label}</span>
    </div>
  )
}

export function WorkbenchShellAnatomy() {
  return (
    <WorkbenchShell
      rightOpen
      breadcrumbs={<SlotPlaceholder label='[topNav.breadcrumbs]' />}
      topActions={<SlotPlaceholder label='[topNav.actions]' />}
      railNav={
        <SlotPlaceholder
          label='[rail.nav]'
          className='h-28 w-11 [&>span]:-rotate-90 [&>span]:whitespace-nowrap'
        />
      }
      railTools={
        <SlotPlaceholder
          label='[rail.tools?]'
          className='h-28 w-11 [&>span]:-rotate-90 [&>span]:whitespace-nowrap'
        />
      }
      railFooter={
        <SlotPlaceholder
          label='[rail.footer]'
          className='h-24 w-11 [&>span]:-rotate-90 [&>span]:whitespace-nowrap'
        />
      }
      viewportHeader={<SlotPlaceholder label='[viewport.header?]' className='h-6 w-48' />}
      viewportCanvas={
        <div className='flex h-full w-full items-center justify-center bg-canvas'>
          <SlotPlaceholder label='[viewport.canvas]' className='h-32 w-64' />
        </div>
      }
      viewportTopLeft={<SlotPlaceholder label='[viewport.topLeft?]' />}
      viewportTopRight={<SlotPlaceholder label='[viewport.topRight?]' className='h-16 px-2' />}
      viewportBottomLeft={<SlotPlaceholder label='[viewport.bottomLeft?]' />}
      viewportBottomRight={<SlotPlaceholder label='[viewport.bottomRight?]' />}
      rightPane={
        <div className='flex flex-col gap-3 p-4'>
          <SlotPlaceholder label='[rightPane.header?]' className='h-9' />
          <SlotPlaceholder label='[rightPane.body (ScrollArea)]' className='h-80' />
        </div>
      }
      statusLeft={<SlotPlaceholder label='[statusBar.left]' />}
      statusCenter={<SlotPlaceholder label='[statusBar.center?]' />}
      statusRight={<SlotPlaceholder label='[statusBar.right?]' />}
    />
  )
}

export const demo: DemoMeta = {
  id: 'workbench-shell',
  title: 'Workbench Shell',
  description:
    'Domain-agnostic 5-region workbench shell (TopNav, LeftRail, CenterViewport overlays, resizable RightInspector, StatusBar) reusable across contexts.',
  group: 'UI shell',
  variants: [
    { name: 'Context Switching (Mission & World)', render: () => <WorkbenchShellDemo /> },
    { name: 'Slot Anatomy', render: () => <WorkbenchShellAnatomy /> }
  ]
}
