import changelogMarkdown from '../../../CHANGELOG.md?raw'
import { Badge, type BadgeProps } from '@/components/ui/badge'
import { renderInlineMarkdown } from '../component-guidelines/markdown-renderer'
import { PageHeader } from '../app/page-header'
import { ShowcaseGridFrame } from '../app/showcase-grid-frame'
import { parseChangelog, type ChangelogGroup, type ChangelogRelease } from './parser'

const changelog = parseChangelog(changelogMarkdown)

const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC'
})

function formatReleaseDate(date: string | null) {
  if (!date) return null
  const parsed = new Date(date)
  return Number.isNaN(parsed.getTime()) ? date : DATE_FORMAT.format(parsed)
}

const GROUP_STATUS: Record<string, BadgeProps['status']> = {
  Added: 'success',
  Changed: 'processing',
  Fixed: 'warning',
  Accessibility: 'info',
  Docs: 'default'
}

function ReleaseGroup({ group }: { group: ChangelogGroup }) {
  return (
    <section className='grid gap-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 not-last:border-b not-last:border-border not-last:pb-6'>
      <h3 className='flex items-center gap-2 self-start text-xs sub-heading sm:pt-1'>
        <Badge status={GROUP_STATUS[group.title] ?? 'default'} count={group.items.length} size='sm' className='!w-6'/>
        {group.title}
      </h3>
      <ul className='space-y-3'>
        {group.items.map((item, index) => (
          <li key={`${index}-${item}`} className='flex gap-3 text-muted-foreground'>
            <span aria-hidden='true' className='mt-2.5 size-1.5 shrink-0 rounded-full bg-border' />
            <p>{renderInlineMarkdown(item)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function ReleaseSection({ release }: { release: ChangelogRelease }) {
  const date = formatReleaseDate(release.date)

  return (
    <section
      id={`release-${release.id}`}
      className='grid scroll-mt-24 grid-cols-[7rem_minmax(0,1fr)] not-first:border-t not-first:border-border not-first:pt-8 sm:grid-cols-[13rem_minmax(0,1fr)]'
    >
      <aside className='space-y-1 p-6 sm:p-8 sm:border-r sm:border-border' aria-label={`Release ${release.version}`}>
        <div className='flex flex-wrap items-center gap-2'>
          <h2 className='h5 text-foreground'>{release.version}</h2>
          {release.unreleased && <Badge status='processing' count='In progress' size='sm' />}
        </div>
        {date && (
          <time dateTime={release.date ?? undefined} className='block text-xs text-muted-foreground tabular-nums'>
            {date}
          </time>
        )}
      </aside>

      <div className='min-w-0 p-6 sm:p-8'>
        {release.notes.length > 0 && (
          <div className='space-y-2 text-muted-foreground'>
            {release.notes.map((note) => (
              <p key={note}>{renderInlineMarkdown(note)}</p>
            ))}
          </div>
        )}
        <div className='not-first:mt-6 space-y-6'>
          {release.groups.map((group) => (
            <ReleaseGroup key={group.title} group={group} />
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * Renders the package `CHANGELOG.md` as the `Changelogs` view. The markdown is imported raw at
 * build time, so a deployed showcase always shows the changelog shipped with that commit.
 */
export function ChangelogPage() {
  return (
    <div className='flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto'>
      <PageHeader
        title='Changelogs'
      />
      <ShowcaseGridFrame>
        <div className='mx-auto w-full max-w-7xl space-y-8'>
          {changelog.releases.length === 0 ? (
            <p className='mt-10 text-muted-foreground'>No changelog entries yet.</p>
          ) : (
            <div className='min-w-0 space-y-8'>
              {changelog.releases.map((release) => (
                <ReleaseSection key={release.id} release={release} />
              ))}
            </div>
          )}
        </div>
      </ShowcaseGridFrame>
    </div>
  )
}
