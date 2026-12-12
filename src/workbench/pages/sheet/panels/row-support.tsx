import { ArrowClockwiseIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import { type ComponentSpec } from '@/workbench/data/component-specs'
import { componentGuidelinesBySlug } from '@/workbench/shared/guidelines'
import { demosMap } from '@/workbench/shell/registry'

export function combinationCount(spec: ComponentSpec) {
  if (!spec.axes?.length) return 1
  if (spec.id === 'progress-indicator') return 3
  return spec.axes.reduce((n, axis) => n * axis.values.length, 1)
}

export function ResetDefaultButton({ onClick }: { onClick: () => void }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button type='button' size='icon-sm' variant='ghost' aria-label='Reset default' onClick={onClick}>
              <ArrowClockwiseIcon aria-hidden='true' />
            </Button>
          }
        />
        <TooltipPortal>
          <TooltipPositioner side='top' align='end' sideOffset={4}>
            <TooltipPopup>Reset default</TooltipPopup>
          </TooltipPositioner>
        </TooltipPortal>
      </Tooltip>
    </TooltipProvider>
  )
}

function storySlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function ComponentCrossLinks({ spec }: { spec: ComponentSpec }) {
  const guideline = componentGuidelinesBySlug[spec.id]
  const demo = demosMap[spec.id]
  const sourcePath = guideline?.implementation?.match(/src\/components\/ui\/[\w-]+\.tsx/)?.[0]
  const sourceHref = sourcePath
    ? import.meta.env.DEV
      ? `${import.meta.env.BASE_URL}${sourcePath}`
      : `https://github.com/tgt95/skytrack-ui/blob/main/${sourcePath}`
    : undefined
  const storyVariant = demo?.variants[0]?.name
  const storyTitle = demo ? `${demo.group}/${demo.title}` : ''
  const storyId = demo && storyVariant ? `${storySlug(storyTitle)}--${storySlug(storyVariant)}` : null
  const storyHref = storyId
    ? import.meta.env.DEV
      ? `http://${window.location.hostname}:6006/?path=/story/${storyId}`
      : `${import.meta.env.BASE_URL}storybook/?path=/story/${storyId}`
    : undefined

  return (
    <nav aria-label={`${spec.title} references`} className='flex flex-wrap gap-x-4 gap-y-1 text-xs'>
      <a
        className='text-muted-foreground underline underline-offset-2 hover:text-foreground'
        href={`${import.meta.env.BASE_URL}?view=components&component=${encodeURIComponent(spec.id)}`}
      >
        Guideline
      </a>
      {sourcePath && sourceHref && (
        <a className='text-muted-foreground underline underline-offset-2 hover:text-foreground' href={sourceHref}>
          Implementation source
        </a>
      )}
      {storyHref && storyVariant && (
        <a className='text-muted-foreground underline underline-offset-2 hover:text-foreground' href={storyHref}>
          Story: {demo?.title} · {storyVariant}
        </a>
      )}
    </nav>
  )
}
