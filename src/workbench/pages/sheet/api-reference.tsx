import * as React from 'react'
import { CaretDownIcon, CopyIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@/components/ui/collapsible'
import { cn } from '@/lib/utils'
import generatedData from '@/workbench/data/component-specs/component-specs.generated.json'

/**
 * Standalone API reference block for one component id.
 *
 * Facts come from `component-specs.generated.json`; this module only presents
 * them. It never imports the documented component modules, so opening the block
 * cannot pull component runtime code into the Sheet. Base UI pass-through props
 * are explicitly marked incomplete instead of being inferred or expanded here.
 */

type GeneratedProp = {
  name: string
  type: string
  default: string | null
  required: boolean
  description: string | null
}

type GeneratedPart = {
  name: string
  description: string | null
  passThrough: boolean
  inherited: string | null
  props: GeneratedProp[]
}

type GeneratedComponent = {
  file: string
  parts: GeneratedPart[]
}

type GeneratedApiData = {
  api: {
    optIn: string[]
    note: string
  }
  components: Record<string, GeneratedComponent>
}

const GENERATED = generatedData as unknown as GeneratedApiData
const OPT_IN = new Set(GENERATED.api.optIn)

/** Long type signatures collapse so a table row stays scannable. */
const MAX_TYPE_LENGTH = 48

export type ApiReferenceProps = {
  /** Sheet component id, e.g. `button`, `field`, or `data-table`. */
  componentId: string
  /** Render the disclosure open on first paint. Defaults to closed. */
  defaultOpen?: boolean
  className?: string
}

/** True when the generated data opts this component into the API reference. */
export function isApiReferenceEligible(componentId: string): boolean {
  return OPT_IN.has(componentId) && GENERATED.components[componentId] != null
}

/**
 * Generated data can repeat a prop when a part merges an explicit prop with the
 * same cva axis. Keep the first declaration; never merge or invent values.
 */
function uniqueProps(part: GeneratedPart): GeneratedProp[] {
  const seen = new Set<string>()
  return part.props.filter((prop) => {
    if (seen.has(prop.name)) return false
    seen.add(prop.name)
    return true
  })
}

function TypeCell({ propName, type }: { propName: string; type: string }) {
  const typeId = React.useId()
  const [expanded, setExpanded] = React.useState(false)
  const [feedback, setFeedback] = React.useState('')
  const resetTimer = React.useRef<number | undefined>(undefined)
  const isLong = type.length > MAX_TYPE_LENGTH

  React.useEffect(
    () => () => {
      if (resetTimer.current !== undefined) window.clearTimeout(resetTimer.current)
    },
    []
  )

  const visibleType = isLong && !expanded ? `${type.slice(0, MAX_TYPE_LENGTH)}…` : type

  async function copyType() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable')
      await navigator.clipboard.writeText(type)
      setFeedback('Copied')
    } catch {
      setFeedback('Copy unavailable')
    }
    if (resetTimer.current !== undefined) window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => setFeedback(''), 1800)
  }

  return (
    <div className='flex min-w-0 flex-col gap-1'>
      <code id={typeId} className='block max-w-md break-words font-mono text-xs text-foreground'>
        {visibleType}
      </code>
      {isLong && (
        <div className='flex flex-wrap items-center gap-x-3 gap-y-1'>
          <Button
            type='button'
            size='sm'
            variant='link'
            aria-expanded={expanded}
            aria-controls={typeId}
            aria-label={`${expanded ? 'Collapse' : 'Show'} full type for ${propName}`}
            onClick={() => setExpanded((value) => !value)}
            className='h-auto min-h-0 cursor-pointer p-0 text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline'
          >
            {expanded ? 'Collapse type' : 'Show full type'}
          </Button>
          <Button
            type='button'
            size='sm'
            variant='link'
            aria-label={`Copy type for ${propName}`}
            onClick={copyType}
            className='h-auto min-h-0 cursor-pointer gap-1 p-0 text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline'
          >
            <CopyIcon aria-hidden='true' className='size-3' />
            Copy type
          </Button>
          {feedback !== '' && (
            <span role='status' className='text-xs text-muted-foreground'>
              {feedback}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

function PropRow({ prop }: { prop: GeneratedProp }) {
  return (
    <tr className='border-b border-border last:border-b-0'>
      <th scope='row' className='px-3 py-2 align-top font-mono text-xs font-medium text-foreground'>
        {prop.name}
      </th>
      <td className='px-3 py-2 align-top'>
        <TypeCell propName={prop.name} type={prop.type} />
      </td>
      <td className='px-3 py-2 align-top'>
        {prop.default === null ? (
          <span className='text-xs text-muted-foreground'>Not documented</span>
        ) : (
          <code className='font-mono text-xs text-foreground'>{prop.default}</code>
        )}
      </td>
      <td className='px-3 py-2 align-top text-xs'>
        <span className={prop.required ? 'font-medium text-foreground' : 'text-muted-foreground'}>
          {prop.required ? 'Yes' : 'No'}
        </span>
      </td>
      <td className='px-3 py-2 align-top text-xs text-muted-foreground'>
        {prop.description ?? (
          <>
            <span aria-hidden='true'>—</span>
            <span className='sr-only'>No description</span>
          </>
        )}
      </td>
    </tr>
  )
}

function PartRows({ part }: { part: GeneratedPart }) {
  const props = uniqueProps(part)

  return (
    <tbody data-part={part.name}>
      <tr className='border-b border-border bg-muted/40'>
        <th scope='rowgroup' colSpan={5} className='px-3 py-2 text-left align-top font-normal'>
          <span className='flex flex-wrap items-baseline gap-x-2 gap-y-1'>
            <span className='text-sm font-medium text-foreground'>{part.name}</span>
            {part.passThrough && (
              <span className='text-xs text-muted-foreground'>
                Base UI props not expanded —{' '}
                <a
                  href='https://base-ui.com'
                  target='_blank'
                  rel='noreferrer'
                  aria-label={`Base UI documentation for ${part.name} (opens in a new tab)`}
                  className='underline underline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring'
                >
                  Base UI docs
                </a>
              </span>
            )}
          </span>
          {part.description !== null && (
            <p className='mt-1 max-w-prose text-xs font-normal text-muted-foreground'>{part.description}</p>
          )}
        </th>
      </tr>
      {props.length === 0 ? (
        <tr className='border-b border-border last:border-b-0'>
          <td colSpan={5} className='px-3 py-2 text-xs text-muted-foreground'>
            No own props generated for this part.
          </td>
        </tr>
      ) : (
        props.map((prop) => <PropRow key={prop.name} prop={prop} />)
      )}
    </tbody>
  )
}

function ApiReferenceContent({ componentId, component }: { componentId: string; component: GeneratedComponent }) {
  const passThroughCount = component.parts.filter((part) => part.passThrough).length

  return (
    <div className='mt-3 flex flex-col gap-3'>
      <p className='text-xs text-muted-foreground'>
        Generated own props only; Base UI props are not expanded.
        {passThroughCount > 0
          ? ' Parts marked “Base UI props not expanded” accept Base UI ComponentProps that are not listed here.'
          : ''}{' '}
        See the{' '}
        <a
          href='https://base-ui.com'
          target='_blank'
          rel='noreferrer'
          className='underline underline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring'
        >
          Base UI documentation
        </a>{' '}
        for the complete API.
      </p>

      <div className='w-full overflow-x-auto rounded-(--radius) border border-border'>
        <table className='w-full min-w-[44rem] border-collapse text-left text-sm'>
          <caption className='sr-only'>
            API reference for {componentId}: generated own props only, grouped by exported part
          </caption>
          <thead className='bg-muted text-muted-foreground'>
            <tr className='border-b border-border'>
              <th scope='col' className='px-3 py-2 font-medium'>
                Prop
              </th>
              <th scope='col' className='px-3 py-2 font-medium'>
                Type
              </th>
              <th scope='col' className='px-3 py-2 font-medium'>
                Default
              </th>
              <th scope='col' className='px-3 py-2 font-medium'>
                Required
              </th>
              <th scope='col' className='px-3 py-2 font-medium'>
                Description
              </th>
            </tr>
          </thead>
          {component.parts.map((part) => (
            <PartRows key={part.name} part={part} />
          ))}
        </table>
      </div>
    </div>
  )
}

/**
 * Collapsible API section for one component. Renders nothing for ids outside
 * the generated opt-in list, so callers can mount it for every Sheet row.
 */
export function ApiReference({ componentId, defaultOpen = false, className }: ApiReferenceProps) {
  if (!isApiReferenceEligible(componentId)) return null

  const component = GENERATED.components[componentId]
  const propCount = component.parts.reduce((total, part) => total + uniqueProps(part).length, 0)
  const partLabel = component.parts.length === 1 ? 'part' : 'parts'
  const propLabel = propCount === 1 ? 'own prop' : 'own props'

  return (
    <section aria-label={`API reference for ${componentId}`} className={cn('flex flex-col', className)}>
      <Collapsible defaultOpen={defaultOpen} className='w-full'>
        <CollapsibleTrigger className='group flex w-full cursor-pointer items-center justify-between gap-3 rounded-(--radius) border border-border bg-card px-3 py-2 text-left text-sm font-medium hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-ring'>
          <span className='inline-flex items-center gap-2'>
            <CaretDownIcon
              aria-hidden='true'
              className='size-3.5 shrink-0 transition-transform group-data-panel-open:rotate-180'
            />
            API reference
          </span>
          <span className='text-xs font-normal text-muted-foreground'>
            {component.parts.length} {partLabel} · {propCount} {propLabel}
          </span>
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <ApiReferenceContent componentId={componentId} component={component} />
        </CollapsiblePanel>
      </Collapsible>
    </section>
  )
}
