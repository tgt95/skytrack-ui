import {
  ArrowRightIcon,
  BookOpenIcon,
  EyeglassesIcon,
  EyedropperIcon,
  FilesIcon,
  TableIcon
} from '@phosphor-icons/react'
import type { ToolsPanel } from '@/workbench/shell/registry'
import { PageHeader } from '@/workbench/shell/page-header'
import { GridFrame } from '@/workbench/shell/grid-frame'

const TOOLS = [
  {
    panel: 'contrast-checker',
    title: 'Contrast checker',
    description: 'Check WCAG 2.1 AA/AAA ratios across SkyTrack tokens, Neutral steps, and custom colors.',
    Icon: EyeglassesIcon
  },
  {
    panel: 'token-picker',
    title: 'Token picker',
    description: 'Find a matching SkyTrack UI token and pairing rule for a design decision.',
    Icon: EyedropperIcon
  },
  {
    panel: 'sheet',
    title: 'Sheet',
    description: 'Component specs, states, and design tokens.',
    Icon: FilesIcon
  },

  {
    panel: 'token-guide',
    title: 'Token guide',
    description: 'Learn what Shadcn and SkyTrack tokens mean and where to use them.',
    Icon: BookOpenIcon
  },
  {
    panel: 'composer',
    title: 'Composition builder (Experiment)',
    description: 'Compose DataTable recipes, preview variants, and export JSX references.',
    Icon: TableIcon
  }
] as const

export function ToolsPage ({ onOpenTool }: { onOpenTool: (panel: ToolsPanel) => void }) {
  return (
    <>
      <PageHeader title='Tools' description='Utilities for exploring the design system.' />
      <GridFrame>
        <section className='mx-auto w-full max-w-7xl px-6 py-10 sm:px-8' aria-label='Tools'>
          <div className='grid items-stretch gap-0.5 sm:grid-cols-2'>
            {TOOLS.map(({ panel, title, description, Icon }) => (
              <button
                key={panel}
                type='button'
                onClick={() => onOpenTool(panel)}
                className='group aspect-2/1 flex h-full min-w-0 cursor-pointer flex-col items-start justify-between gap-6 rounded-(--radius) bg-card-nested p-6 text-left transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary'
              >
                <Icon aria-hidden='true' className='size-16 text-muted-foreground' weight='thin' />
                <div className='min-w-0 w-full flex flex-row items-end justify-between gap-4'>
                  <div className='space-y-2'>
                    <div className='h4'>{title}</div>
                    <div className='text-muted-foreground'>{description}</div>
                  </div>
                  <ArrowRightIcon
                    aria-hidden='true'
                    className='mb-1 size-6 shrink-0 text-muted-foreground transition-transform group-hover:-rotate-45'
                  />
                </div>
              </button>
            ))}
          </div>
        </section>
      </GridFrame>
    </>
  )
}
