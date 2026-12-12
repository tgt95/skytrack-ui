import { Suspense, lazy } from 'react'
import {
  ClockCounterClockwiseIcon,
  FilesIcon,
  AtomIcon,
  CubeIcon,
  PuzzlePieceIcon,
  WrenchIcon,
  ArrowRightIcon,
  type Icon
} from '@phosphor-icons/react'
import { demos, HOME_VIEWS, type View } from '@/workbench/shell/registry'
import { GridFrame } from '@/workbench/shell/grid-frame'

const DroneBlueprintHero = lazy(() =>
  import('@/workbench/pages/home/hero/DroneBlueprintHero').then((module) => ({ default: module.DroneBlueprintHero }))
)

const HOME_CARD_DETAILS: Record<(typeof HOME_VIEWS)[number][0], { summary: string; icon: Icon }> = {
  foundations: {
    icon: AtomIcon,
    summary: 'Explore the color and visual tokens behind the design system.'
  },
  components: {
    icon: PuzzlePieceIcon,
    summary: 'Browse reusable components, examples, and implementation guidance.'
  },
  showcase: {
    icon: CubeIcon,
    summary: 'Interactive design system examples.'
  },
  pattern: {
    icon: FilesIcon,
    summary: 'Discover interface patterns and reusable interaction flows.'
  },
  changelog: {
    icon: ClockCounterClockwiseIcon,
    summary: 'Review changes to SkyTrack UI across releases.'
  },
  tools: {
    icon: WrenchIcon,
    summary: 'Inspect design tokens and their theme values.'
  }
}

export function HomePage({ dark, onNavigate }: { dark: boolean; onNavigate: (view: View) => void }) {
  return (
    <div className='min-w-0 flex-1'>
      <Suspense
        fallback={
          <div className='flex h-[calc(100vh-3.5rem)] min-h-[520px] w-full items-center justify-center border-b border-border bg-background font-mono text-xs text-muted-foreground'>
            Loading 3D blueprint...
          </div>
        }
      >
        <DroneBlueprintHero
          dark={dark}
          componentCount={demos.length}
          onBrowseCatalog={() => onNavigate('components')}
          onOpenShowcase={() => onNavigate('showcase')}
        />
      </Suspense>

      <GridFrame>
        <section id='home-explore' className='mx-auto w-full max-w-7xl space-y-6 px-6 py-12 sm:px-8 sm:py-24'>
          <header className='space-y-2'>
            {/* <p className='text-xs sub-heading'>Explore</p> */}
            <div className='h2'>Explore</div>
          </header>
          <div className='grid items-stretch gap-0.5 sm:grid-cols-2 xl:grid-cols-2'>
            {HOME_VIEWS.map(([view, label]) => {
              const details = HOME_CARD_DETAILS[view]
              const CardIcon = details.icon
              return (
                <button
                  key={view}
                  type='button'
                  onClick={() => onNavigate(view)}
                  className='group aspect-2/1 flex h-full min-w-0 flex-col items-start justify-between gap-6 rounded-(--radius) bg-card-nested p-6 text-left transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary cursor-pointer'
                >
                  <CardIcon aria-hidden='true' className='size-14 text-muted-foreground' weight='thin' />
                  <div className='min-w-0 w-full flex flex-row items-end justify-between gap-4'>
                    <div className='space-y-2'>
                      <div className='h4'>{label}</div>
                      <div className='text-muted-foreground'>{details.summary}</div>
                    </div>
                    <ArrowRightIcon className='size-6 text-muted-foreground mb-1 group-hover:-rotate-45 transition-transform' />
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      </GridFrame>
    </div>
  )
}
