import changelogMarkdown from '../../../CHANGELOG.md?raw'
import { Badge, type BadgeProps } from '@/components/ui/badge'
import { renderInlineMarkdown } from '../component-guidelines/markdown-renderer'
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
  Accessibility: 'secondary',
  Docs: 'default'
}

function ReleaseGroup({ group }: { group: ChangelogGroup }) {
  return (
    <section className='grid gap-2 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-6'>
      <h3 className='flex items-center gap-2 self-start text-xs sub-heading sm:pt-1'>
        {group.title}
        <Badge status={GROUP_STATUS[group.title] ?? 'default'} count={group.items.length} size='sm' />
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
    <section id={`release-${release.id}`} className='scroll-mt-24'>
      <div className='flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-border pb-3'>
        <h2 className='h2'>{release.version}</h2>
        {release.unreleased && <Badge status='processing' count='In progress' size='sm' />}
        {date && (
          <time dateTime={release.date ?? undefined} className='ml-auto text-sm text-muted-foreground tabular-nums'>
            {date}
          </time>
        )}
      </div>
      {release.notes.length > 0 && (
        <div className='mt-4 space-y-2 text-muted-foreground'>
          {release.notes.map((note) => (
            <p key={note}>{renderInlineMarkdown(note)}</p>
          ))}
        </div>
      )}
      <div className='mt-6 space-y-6'>
        {release.groups.map((group) => (
          <ReleaseGroup key={group.title} group={group} />
        ))}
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
    <div className='mx-auto max-w-6xl px-6 py-10 sm:px-8'>
      <header className='max-w-2xl space-y-1'>
        <h1 className='h1'>Changelogs</h1>
        <p className='text-muted-foreground'>
          Changes to SkyTrack UI, grouped by release. Entries are written from the commit history before each release
          and rendered from the package changelog.
        </p>
      </header>

      {changelog.releases.length === 0 ? (
        <p className='mt-10 text-muted-foreground'>No changelog entries yet.</p>
      ) : (
        <div className='mt-8 grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)]'>
          <nav aria-label='Changelog releases' className='hidden lg:block'>
            <div className='sticky top-20 space-y-1'>
              <div className='px-2 pb-1 text-xs sub-heading'>Releases</div>
              {changelog.releases.map((release) => {
                const date = formatReleaseDate(release.date)
                return (
                  <a
                    key={release.id}
                    href={`#release-${release.id}`}
                    className='block rounded-(--radius) px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground'
                  >
                    <span className='block'>{release.version}</span>
                    <span className='mt-0.5 block text-xs text-muted-foreground tabular-nums'>
                      {date ?? 'In progress'}
                    </span>
                  </a>
                )
              })}
            </div>
          </nav>

          <div className='flex gap-2 overflow-x-auto pb-1 lg:hidden'>
            {changelog.releases.map((release) => {
              const date = formatReleaseDate(release.date)
              return (
                <a
                  key={release.id}
                  href={`#release-${release.id}`}
                  className='shrink-0 rounded-(--radius) border border-border px-2.5 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground'
                >
                  <span className='block'>{release.version}</span>
                  <span className='block text-xs tabular-nums'>{date ?? 'In progress'}</span>
                </a>
              )
            })}
          </div>

          <div className='min-w-0 space-y-16'>
            {changelog.releases.map((release) => (
              <ReleaseSection key={release.id} release={release} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
