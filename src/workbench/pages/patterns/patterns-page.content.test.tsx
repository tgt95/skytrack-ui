import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen, within, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { PATTERN_EXAMPLE_TEACHING } from '@/workbench/pages/patterns/test-fixtures/example-copy'
import {
  PATTERNS,
  type PatternId,
  PATTERN_PAGE_CONTENT,
  renderPatternDemo,
  renderPatternPage,
  type PatternPageDraft,
  type SectionNode
} from '@/workbench/pages/patterns/pattern-test-utils'

describe('Patterns page content', () => {
  it('has source-shaped content for every Core and Community pattern', () => {
    expect(PATTERNS).toHaveLength(26)
    expect(PATTERNS.filter((pattern) => pattern.group === 'Core')).toHaveLength(17)
    expect(PATTERNS.filter((pattern) => pattern.group === 'Community')).toHaveLength(9)

    expect(Object.keys(PATTERN_PAGE_CONTENT)).toHaveLength(PATTERNS.length)
    const allDemos = PATTERNS.flatMap((pattern) => {
      const page = PATTERN_PAGE_CONTENT[pattern.id]
      expect(page.id).toBe(pattern.id)
      expect(page.group).toBe(pattern.group)
      expect(page.source.status).toBe(pattern.sourceStatus)
      expect(page.sections.length).toBeGreaterThan(0)
      return page.demos.map((demo) => ({ ...demo, patternId: pattern.id }))
    })
    expect(allDemos).toHaveLength(106)
    expect(new Set(allDemos.map(({ patternId, id }) => `${patternId}:${id}`)).size).toBe(allDemos.length)

    const legacyTitles = Object.entries(PATTERN_EXAMPLE_TEACHING).flatMap(([patternId, examples]) =>
      Object.keys(examples).map((title) => `${patternId}:${title}`)
    )
    expect(allDemos.map(({ patternId, title }) => `${patternId}:${title}`).sort()).toEqual(legacyTitles.sort())

    const collectSections = (sections: SectionNode[]): SectionNode[] =>
      sections.flatMap((section) => [section, ...collectSections(section.children ?? [])])
    const allSections = PATTERNS.flatMap((pattern) => collectSections(PATTERN_PAGE_CONTENT[pattern.id].sections))
    const audienceCopy = PATTERNS.flatMap((pattern) => {
      const page = PATTERN_PAGE_CONTENT[pattern.id]
      return [
        page.title,
        page.summary,
        ...collectSections(page.sections).flatMap((section) => [
          section.heading,
          ...section.blocks.map((block) => JSON.stringify(block))
        ]),
        ...page.demos.flatMap((demo) => [
          demo.title,
          demo.scenario,
          demo.teaching.meaning,
          demo.teaching.decision,
          demo.teaching.consider
        ]),
        ...(page.notes ?? []).map((note) => note.text)
      ]
    })
    const sectionIdsByPattern = new Map<PatternPageDraft['id'], Set<string>>()
    for (const pattern of PATTERNS) {
      sectionIdsByPattern.set(
        pattern.id,
        new Set(collectSections(PATTERN_PAGE_CONTENT[pattern.id].sections).map((section) => section.id))
      )
    }
    expect(allSections.every((section) => section.heading.trim() && section.id.trim())).toBe(true)
    for (const pattern of PATTERNS) {
      const sections = collectSections(PATTERN_PAGE_CONTENT[pattern.id].sections)
      expect(new Set(sections.map((section) => section.id)).size, `${pattern.id} has duplicate section anchors`).toBe(
        sections.length
      )
    }
    for (const pattern of PATTERNS) {
      const page = PATTERN_PAGE_CONTENT[pattern.id]
      const sectionIds = sectionIdsByPattern.get(page.id)!
      const demoIds = new Set(page.demos.map((demo) => demo.id))
      expect(new Set(page.demos.map((demo) => demo.title)).size).toBe(page.demos.length)
      for (const section of collectSections(page.sections)) {
        for (const demoRef of section.demoRefs ?? []) expect(demoIds.has(demoRef)).toBe(true)
      }
      for (const demo of page.demos) {
        if (demo.sectionId !== 'UNMAPPED') {
          expect(sectionIds.has(demo.sectionId)).toBe(true)
          expect(collectSections(page.sections).find((section) => section.id === demo.sectionId)?.demoRefs).toContain(
            demo.id
          )
        }
        expect(typeof demo.interactive).toBe('boolean')
      }
    }
    expect(
      PATTERNS.flatMap((pattern) => PATTERN_PAGE_CONTENT[pattern.id].demos).filter((demo) => !demo.interactive)
    ).toHaveLength(21)

    const catalogOnlyIds: PatternId[] = ['community-in-app-learning', 'community-order-summary']
    for (const id of catalogOnlyIds) {
      const page = PATTERN_PAGE_CONTENT[id]
      const blocks = collectSections(page.sections).flatMap((section) => section.blocks)
      const calloutKinds = blocks.flatMap((block) => (block.type === 'callout' ? [block.kind] : []))
      expect(page.source.status).toBe('Community catalog only')
      expect(page.source.catalogEvidence).toBeTruthy()
      expect(page.source.limits?.length).toBeGreaterThan(0)
      expect(calloutKinds).toContain('source-limit')
      expect(calloutKinds).toContain('local-interpretation')
    }
    expect(PATTERN_PAGE_CONTENT['community-chatbots'].source.subpages?.map((page) => page.id)).toEqual([
      'overview',
      'usage',
      'flows',
      'content'
    ])

    expect(audienceCopy.join(' ')).not.toMatch(/carbon|ibm/i)
  })

  it('keeps every primary and supporting source citation resolvable', () => {
    const sourceRoot = resolve(process.cwd(), 'docs/carbon-ds-reference')
    const collectSections = (sections: SectionNode[]): SectionNode[] =>
      sections.flatMap((section) => [section, ...collectSections(section.children ?? [])])
    const sourceReferences: Array<{ path: string; lines?: string }> = PATTERNS.flatMap((pattern) => {
      const page = PATTERN_PAGE_CONTENT[pattern.id]
      const primaryPath = page.source._primaryPath.replace(/^docs\/carbon-ds-reference\//, '')
      return [
        { path: primaryPath, lines: page.source._primaryLines },
        ...(page.source._relatedSources ?? []),
        ...(page.source.subpages ?? []).map((source) => ({
          path: source._path.replace(/^docs\/carbon-ds-reference\//, '')
        })),
        ...collectSections(page.sections).flatMap((section) => {
          expect(section._sourceCitation.lines, `${pattern.id}:${section.id} must cite source lines`).toBeTruthy()
          return [
            {
              path: section._sourceCitation.path,
              lines: section._sourceCitation.lines
            },
            ...(section._sourceCitation.related ?? [])
          ]
        })
      ]
    })
    const missingPaths = [...new Set(sourceReferences.map((source) => source.path))].filter(
      (path) => !existsSync(resolve(sourceRoot, path))
    )
    const invalidLines = sourceReferences.flatMap((source) => {
      if (!source.lines) return []
      const sourcePath = resolve(sourceRoot, source.path)
      if (!existsSync(sourcePath)) return []
      const sourceLineCount = readFileSync(sourcePath, 'utf8').split(/\r?\n/).length
      const citedLineNumbers = source.lines.match(/\d+/g)?.map(Number) ?? []
      return citedLineNumbers.some((line) => line > sourceLineCount)
        ? [`${source.path}:${source.lines} (file has ${sourceLineCount} lines)`]
        : []
    })

    expect(missingPaths).toEqual([])
    expect(invalidLines).toEqual([])
  })

  it('renders source headings and on-page navigation instead of generic page headings', () => {
    renderPatternPage()

    expect(screen.getByRole('heading', { level: 1, name: 'Design patterns' })).toBeTruthy()
    expect(screen.getAllByRole('heading', { name: 'Add' })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { name: 'Hierarchy and placement' })).toHaveLength(2)
    expect(screen.queryByRole('heading', { name: 'What this pattern is' })).toBeNull()
    expect(screen.queryByRole('heading', { name: 'Why this helps' })).toBeNull()
    expect(screen.queryByText(/carbon|ibm/i)).toBeNull()
    expect(screen.queryByText('Pattern library · SkyTrack UI')).toBeNull()
    expect(screen.queryByRole('heading', { name: 'Pattern catalog' })).toBeNull()
    expect(screen.queryByText(/core topics, including 14 marked universal/i)).toBeNull()
    expect(screen.getByRole('navigation', { name: 'Common actions sections' })).toBeTruthy()
    const desktopTableOfContents = document.querySelector<HTMLElement>('[aria-label="Common actions section overview"]')
    const addTocLink = desktopTableOfContents?.querySelector<HTMLAnchorElement>(
      'a[href="#pattern-section-common-actions-add"]'
    )
    expect(addTocLink).toBeTruthy()
    expect(addTocLink?.getAttribute('aria-label')).toBe('Add')
    expect(addTocLink?.getAttribute('aria-current')).toBe('location')
    expect(addTocLink?.firstElementChild?.className).toContain('h-px')
    expect(desktopTableOfContents?.className).toContain('max-h-[calc(100vh-2rem)]')
    expect(desktopTableOfContents?.className).toContain('overflow-y-auto')
    expect(addTocLink?.getAttribute('aria-haspopup')).toBe('dialog')
    expect(addTocLink?.getAttribute('aria-controls')).toBe('pattern-outline-common-actions')
    expect(addTocLink?.getAttribute('aria-expanded')).toBe('false')
    const patternNavigation = screen.getByRole('navigation', { name: 'Pattern catalog navigation' })
    expect(screen.queryByRole('tablist', { name: 'Filter patterns by source group' })).toBeNull()
    const patternNavCard = patternNavigation.closest('aside')
    const patternSidebar = patternNavigation.closest('[data-slot="sidebar"]')
    expect(patternNavCard).toBeTruthy()
    expect(patternSidebar).toBe(patternNavCard)
    expect(patternSidebar?.getAttribute('data-sidebar')).toBe('sidebar')
    expect(patternSidebar?.parentElement?.className).toContain('fixed')
    expect(patternSidebar?.parentElement?.className).toContain('inset-y-0')
    expect(patternSidebar?.parentElement?.className).toContain('md:flex')
    expect(patternSidebar?.parentElement?.className).toContain('left-0')
    expect(patternSidebar?.className).toContain('overflow-hidden')
    expect(patternSidebar?.className).toContain('h-full')
    expect(patternSidebar?.className).toContain('w-full')

    const patternTitle = document.querySelector<HTMLElement>('#selected-pattern-title')
    const addSection = document.querySelector<HTMLElement>('#pattern-section-common-actions-add')
    const addHeading = document.querySelector<HTMLElement>('#pattern-section-common-actions-add-heading')
    const addExample = addSection?.querySelector<HTMLElement>('[data-pattern-example]')
    expect(patternTitle?.classList.contains('h3')).toBe(true)
    expect(addHeading?.classList.contains('h4')).toBe(true)
    expect(addExample?.querySelector('[data-pattern-demo-card]')).toBeTruthy()
  })

  it('keeps example headings below the source sections they illustrate', () => {
    renderPatternDemo('dialogs')

    expect(screen.getByRole('heading', { level: 5, name: 'Task completion and loading' })).toBeTruthy()
    expect(screen.getByRole('heading', { level: 6, name: 'Show progress after confirming a longer task' })).toBeTruthy()
  })

  it('qualifies deletion reversibility and describes the Wide tearsheet as blocking', () => {
    const flattenSections = (sections: SectionNode[]): SectionNode[] =>
      sections.flatMap((section) => [section, ...flattenSections(section.children ?? [])])
    const deleteSection = flattenSections(PATTERN_PAGE_CONTENT['common-actions'].sections).find(
      (section) => section.id === 'delete'
    )
    const removeSummary = PATTERN_PAGE_CONTENT['community-remove'].summary
    const wideTearsheet = PATTERN_PAGE_CONTENT['community-create-flows'].demos.find(
      (demo) => demo.id === 'create-flows-wide-tearsheet'
    )

    expect(JSON.stringify(deleteSection?.blocks)).toMatch(/usually permanent or difficult to reverse/i)
    expect(deleteSection?.children?.[0]?.heading).toBe('Low-impact deletion')
    expect(removeSummary).toMatch(/usually permanent or difficult to reverse/i)
    expect(wideTearsheet?.scenario).toMatch(/overlay blocks the page until operators finish or exit/i)
    expect(wideTearsheet?.scenario).not.toMatch(/still use the rest of the product/i)
  })

  it('renders explanatory copy before each demo for every pattern', () => {
    const totalCopyVariants = Object.values(PATTERN_EXAMPLE_TEACHING).reduce(
      (total, examples) => total + Object.keys(examples).length,
      0
    )
    expect(totalCopyVariants).toBe(106)

    for (const pattern of PATTERNS) {
      const { container, unmount } = renderPatternDemo(pattern.id)
      const examples = container.querySelectorAll('[data-pattern-example]')
      expect(examples.length).toBeGreaterThan(0)

      for (const example of examples) {
        const teaching = example.querySelector('[data-pattern-teaching-copy]')
        const demoCard = example.querySelector('[data-pattern-demo-card]')

        expect(teaching?.textContent).toContain('What it means')
        expect(teaching?.textContent).toContain('How to choose')
        expect(teaching?.textContent).toContain('Before you ship')
        expect(demoCard).toBeTruthy()
        if (!teaching || !demoCard) throw new Error(`Missing teaching copy or demo card for ${pattern.id}`)
        expect(demoCard.contains(teaching)).toBe(false)
        expect(teaching.compareDocumentPosition(demoCard) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
      }

      unmount()
    }
  })

  it('labels static tearsheet layouts as visual references and disables inert controls', () => {
    const { container } = renderPatternDemo('community-create-flows')
    const example = container.querySelector<HTMLElement>('[data-pattern-example-id="create-flows-narrow-tearsheet"]')

    expect(example?.textContent).toContain('Visual example')
    expect(example?.textContent).toContain('Visual reference only')
    expect(
      within(example as HTMLElement)
        .getByRole('button', { name: 'Create' })
        .hasAttribute('disabled')
    ).toBe(true)
    expect(
      within(example as HTMLElement)
        .getByLabelText('Mission name')
        .hasAttribute('readonly')
    ).toBe(true)
  })

  it('labels API-key copy, rotation, and revocation as local previews', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-api-key')
    const createExample = container.querySelector<HTMLElement>('[data-pattern-example-id="api-key-create-and-manage"]')

    await user.click(within(createExample as HTMLElement).getByRole('button', { name: 'Configure API key' }))
    const result = await screen.findByRole('dialog', { name: 'Configure API key' })
    await user.click(within(result).getByRole('button', { name: 'Generate key' }))
    const generated = await screen.findByRole('dialog', { name: 'API key result preview' })
    await user.click(within(generated).getByRole('button', { name: 'Preview copy feedback' }))
    expect(within(createExample as HTMLElement).getByRole('status').textContent).toContain('Clipboard was not accessed')
    expect(within(generated).getByRole('button', { name: 'Copy preview shown' })).toBeTruthy()

    await user.click(within(generated).getByRole('button', { name: 'Manage key' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Preview key rotation' }))
    expect(within(createExample as HTMLElement).getByRole('status').textContent).toContain('no credential was changed')
    await user.click(within(generated).getByRole('button', { name: 'Manage key' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Preview key revocation' }))
    expect(within(createExample as HTMLElement).getByRole('status').textContent).toContain('no credential was revoked')
  })

  it('keeps read-only empty values factual and hides zero-count status badges', () => {
    const { container: readOnlyContainer } = renderPatternDemo('read-only-states')
    const emptyExample = readOnlyContainer.querySelector<HTMLElement>(
      '[data-pattern-example-id="read-only-empty-informative"]'
    )
    expect(within(emptyExample as HTMLElement).getByText('No note provided')).toBeTruthy()
    expect(within(emptyExample as HTMLElement).queryByRole('textbox')).toBeNull()
    expect(
      readOnlyContainer.querySelector('[data-pattern-example-id="read-only-selected-bound"] input[type="date"]')
    ).toBeNull()

    cleanup()
    const { container: statusContainer } = renderPatternDemo('status-indicators')
    const badgeExample = statusContainer.querySelector<HTMLElement>(
      '[data-pattern-example-id="status-badge-navigation"]'
    )
    expect(within(badgeExample as HTMLElement).getByText('0 unread · badge hidden')).toBeTruthy()
    expect(within(badgeExample as HTMLElement).queryByText('0', { exact: true })).toBeNull()
  })

  it('keeps irreversible deletion examples irreversible in their outcomes', async () => {
    const user = userEvent.setup()
    renderPatternDemo('community-remove')

    await user.click(screen.getByRole('button', { name: 'Delete permanently' }))
    const highImpactDialog = await screen.findByRole('alertdialog')
    await user.type(within(highImpactDialog).getByLabelText('Resource name'), 'North coast survey')
    await user.click(within(highImpactDialog).getByRole('button', { name: 'Delete' }))
    expect(await screen.findByText(/Deleted in this sample · reload the page/)).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Restore sample' })).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Delete saved filter' }))
    const mediumImpactDialog = await screen.findByRole('alertdialog')
    await user.click(within(mediumImpactDialog).getByRole('button', { name: 'Delete filter' }))
    expect(screen.getAllByText(/Deleted in this sample · reload the page/)).toHaveLength(2)
    expect(screen.queryByRole('button', { name: 'Restore saved filter' })).toBeNull()
  })

  it('distinguishes low-impact deletion from low-impact removal and keeps Undo beside the deletion result', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-remove')
    const deletion = container.querySelector<HTMLElement>('[data-pattern-example-id="remove-low-impact-delete"]')
    const unlink = container.querySelector<HTMLElement>('[data-pattern-example-id="remove-low-impact-unlink"]')

    expect(
      within(deletion as HTMLElement).getByRole('heading', { name: 'Low-impact deletion · undo a draft deletion' })
    ).toBeTruthy()
    await user.click(within(deletion as HTMLElement).getByRole('button', { name: 'Delete draft' }))
    expect(within(deletion as HTMLElement).getByText('Draft deleted from the sample list.')).toBeTruthy()
    expect(within(deletion as HTMLElement).getByRole('status').textContent).toContain('Undo is available')
    await user.click(within(deletion as HTMLElement).getByRole('button', { name: 'Undo' }))
    expect(within(deletion as HTMLElement).getByText('North coast survey · unsent draft')).toBeTruthy()
    expect(within(deletion as HTMLElement).getByRole('status').textContent).toBe('Draft restored to the sample list.')

    expect(
      within(unlink as HTMLElement).getByRole('heading', { name: 'Low-impact removal · unlink and undo' })
    ).toBeTruthy()
    expect(within(unlink as HTMLElement).getByRole('button', { name: 'Remove saved item' })).toBeTruthy()
  })

  it('does not offer restoration for a medium-impact removal described as non-reversible', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-remove')
    const example = container.querySelector<HTMLElement>('[data-pattern-example-id="remove-medium-impact-unlink"]')

    await user.click(within(example as HTMLElement).getByRole('button', { name: 'Remove from team' }))
    const confirmation = await screen.findByRole('alertdialog', { name: 'Remove from the team collection?' })
    await user.click(within(confirmation).getByRole('button', { name: 'Remove' }))

    expect(
      within(example as HTMLElement).getByText(/Removed from the team collection · reload to restart/)
    ).toBeTruthy()
    expect(within(example as HTMLElement).queryByRole('button', { name: /restore|undo/i })).toBeNull()
    expect(within(example as HTMLElement).getByRole('status').textContent).toContain('owner’s resource remains')
  })

  it('shows local recovery results in Chatbots and navigable help in In-app learning', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-chatbots')
    const retryExample = container.querySelector<HTMLElement>('[data-pattern-example-id="chatbots-error-recovery"]')!

    await user.click(within(retryExample).getByRole('button', { name: 'Simulate connection error' }))
    expect(within(retryExample).getByRole('alert').textContent).toContain('was not sent')
    await user.click(within(retryExample).getByRole('button', { name: 'Preview retry' }))
    expect(within(retryExample).getByRole('status').textContent).toContain('The sample did not send it')

    const handoffExample = container.querySelector<HTMLElement>('[data-pattern-example-id="chatbots-human-handoff"]')!
    const returnToHelper = within(handoffExample).getByRole('button', { name: 'Return to mission helper' })
    expect(returnToHelper.hasAttribute('disabled')).toBe(true)
    await user.click(within(handoffExample).getByRole('button', { name: 'Preview support handoff' }))
    expect(within(handoffExample).getByRole('alert').textContent).toContain('No teammate was contacted')
    expect(within(handoffExample).queryByText('Support conversation started')).toBeNull()
    expect(returnToHelper.hasAttribute('disabled')).toBe(false)
    await user.click(returnToHelper)
    expect(within(handoffExample).getByRole('button', { name: 'Preview support handoff' })).toBeTruthy()
    const firstChatExample = container.querySelector<HTMLElement>('[data-pattern-example-id="chatbots-mission-help"]')!
    expect(within(firstChatExample).queryByText(/How can I review my route/)).toBeNull()
    const send = within(firstChatExample).getByRole('button', { name: 'Send' })
    const clearConversation = within(firstChatExample).getByRole('button', { name: 'Clear conversation' })
    expect(send.hasAttribute('disabled')).toBe(true)
    expect(clearConversation.hasAttribute('disabled')).toBe(true)
    await user.click(within(firstChatExample).getByRole('button', { name: 'Review route' }))
    expect(within(firstChatExample).getByRole('log').textContent).toContain('Open Missions to review the route')
    await user.click(within(firstChatExample).getByRole('button', { name: 'Clear conversation' }))
    expect(within(firstChatExample).queryByText('You: How do I review a mission route?')).toBeNull()
    await user.type(within(firstChatExample).getByRole('textbox', { name: 'Message the local demo' }), 'mission status')
    expect(send.hasAttribute('disabled')).toBe(false)
    await user.click(send)
    expect(within(firstChatExample).getByRole('log').textContent).toContain('You: mission status')

    cleanup()
    const learningRender = renderPatternDemo('community-in-app-learning')
    const welcome = learningRender.container.querySelector<HTMLElement>(
      '[data-pattern-example-id="in-app-learning-welcome"]'
    )!
    await user.click(within(welcome).getByRole('button', { name: 'Get started' }))
    expect(within(welcome).getByText('Getting started · step 1 of 3')).toBeTruthy()
    await user.click(within(welcome).getByRole('button', { name: 'Back to welcome' }))
    await user.click(within(welcome).getByRole('button', { name: 'Dismiss intro' }))
    expect(within(welcome).getByText('Introduction dismissed')).toBeTruthy()
    await user.click(within(welcome).getByRole('button', { name: 'Show welcome' }))
    expect(within(welcome).getByText('Welcome to Mission planning')).toBeTruthy()

    const help = learningRender.container.querySelector<HTMLElement>(
      '[data-pattern-example-id="in-app-learning-global-help"]'
    )!
    await user.click(within(help).getByText('Workspace help and guidance'))
    expect(within(help).getByText('Keyboard and navigation help')).toBeTruthy()
  })

  it('labels static fluid layouts as references and keeps real overflow navigation interactive', async () => {
    const user = userEvent.setup()
    const fluid = renderPatternDemo('fluid-styles')
    const widthExample = fluid.container.querySelector<HTMLElement>(
      '[data-pattern-example-id="fluid-styles-match-width"]'
    )!
    expect(within(widthExample).getByText(/Visual reference only/)).toBeTruthy()
    expect(within(widthExample).getByRole('button', { name: 'Continue' }).hasAttribute('disabled')).toBe(true)
    const actionExample = fluid.container.querySelector<HTMLElement>(
      '[data-pattern-example-id="fluid-styles-align-actions"]'
    )!
    const actionFooter = actionExample.querySelector<HTMLElement>('.grid.grid-cols-2')
    expect(actionFooter?.className).toContain('border-t')
    expect(actionFooter?.className).not.toContain('gap-')
    expect(actionFooter?.querySelectorAll('button')).toHaveLength(2)
    expect(within(actionExample).getByText('Two related next steps for this mission.')).toBeTruthy()
    const edgeForm = fluid.container.querySelector<HTMLElement>('[data-pattern-example-id="fluid-styles-edge-form"]')!
    expect(within(edgeForm).getByLabelText('Teammate email').hasAttribute('readonly')).toBe(true)
    expect(within(edgeForm).getByRole('button', { name: 'Send invitation' }).hasAttribute('disabled')).toBe(true)
    expect(
      within(edgeForm).getByText(
        /Exact zero-gap fluid inputs with internal labels need a dedicated field implementation/
      )
    ).toBeTruthy()

    cleanup()
    const loading = renderPatternDemo('loading')
    const skeleton = loading.container.querySelector<HTMLElement>(
      '[data-pattern-example-id="loading-skeleton-list"] [aria-label="Illustrative loading skeleton for flight plans"]'
    )
    expect(skeleton?.getAttribute('aria-busy')).toBe('true')
    expect(skeleton?.getAttribute('role')).toBe('region')
    expect(skeleton?.querySelectorAll('[aria-hidden="true"]')).toHaveLength(9)

    cleanup()
    const status = renderPatternDemo('status-indicators')
    const badgeExample = status.container.querySelector<HTMLElement>(
      '[data-pattern-example-id="status-badge-navigation"]'
    )!
    expect(within(badgeExample).getByText('999+')).toBeTruthy()
    expect(within(badgeExample).getByText('999+ unread · capped')).toBeTruthy()
    expect(within(badgeExample).getByText('0 unread · badge hidden')).toBeTruthy()

    cleanup()
    const overflow = renderPatternDemo('overflow-content')
    const breadcrumb = overflow.container.querySelector<HTMLElement>(
      '[data-pattern-example-id="overflow-breadcrumbs"]'
    )!
    await user.click(within(breadcrumb).getByRole('button', { name: 'Show earlier locations' }))
    expect(await screen.findByRole('menuitem', { name: 'Organization' })).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: 'Workspace' })).toBeTruthy()
  })

  it('keeps Loading previews honest about local completion and blocking scope', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('loading')
    const inline = container.querySelector<HTMLElement>('[data-pattern-example-id="loading-inline-check"]')!
    await user.click(within(inline).getByRole('button', { name: 'Check aircraft connection' }))
    expect(inline.querySelector('[aria-busy="true"]')).toBeTruthy()
    expect(
      (within(inline).getByRole('button', { name: 'Check aircraft connection' }) as HTMLButtonElement).disabled
    ).toBe(true)
    expect((within(inline).getByRole('button', { name: 'Cancel check' }) as HTMLButtonElement).disabled).toBe(true)
    await user.click(within(inline).getByRole('button', { name: 'Complete sample check' }))
    expect(within(inline).getByRole('status').textContent).toContain('completed in this sample')

    const pageLevel = container.querySelector<HTMLElement>('[data-pattern-example-id="loading-full-screen-save"]')!
    expect(within(pageLevel).getByText(/a real blocking save would also prevent interaction/)).toBeTruthy()

    const batches = container.querySelector<HTMLElement>('[data-pattern-example-id="loading-batch-collection"]')!
    await user.click(within(batches).getByRole('button', { name: 'Load next sample batch' }))
    expect(within(batches).getByText('All sample items revealed.')).toBeTruthy()
    expect(within(batches).getByText(/does not fetch data or simulate a network delay/)).toBeTruthy()
  })

  it('keeps the Order summary example honest about its local preview outcome', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-order-summary')
    const example = container.querySelector<HTMLElement>('[data-pattern-example-id="order-summary-service-review"]')!

    await user.click(within(example).getByRole('button', { name: 'Show capabilities' }))
    expect(within(example).getByText('Plan and schedule survey missions')).toBeTruthy()
    await user.click(within(example).getByRole('button', { name: 'Preview service details' }))
    expect(within(example).getByRole('alert').textContent).toContain('previewed in this sample')
    expect(within(example).getByText(/No external service page was opened or changed/)).toBeTruthy()
  })

  it('keeps long identifiers and right-to-left search examples faithful to their guidance', () => {
    const overflow = renderPatternDemo('overflow-content')
    const identifiers = overflow.container.querySelector<HTMLElement>(
      '[data-pattern-example-id="overflow-identifiers-links"]'
    )!
    expect(within(identifiers).getByText('flight-plan-4829017356-revision-a')).toBeTruthy()
    expect(within(identifiers).getByTitle('flight-plan-4829017356-revision-a')).toBeTruthy()
    const isolatedUrl = identifiers.querySelector('bdi[dir="ltr"]')
    expect(isolatedUrl?.textContent).toContain('https://skytrack.example.com/missions/north-coast-survey')

    cleanup()
    const search = renderPatternDemo('search')
    const rtlExample = search.container.querySelector<HTMLElement>(
      '[data-pattern-example-id="search-loading-and-rtl"]'
    )!
    expect(within(rtlExample).getByRole('textbox', { name: 'Search missions in right-to-left layout' })).toBeTruthy()
    expect(within(rtlExample).queryByText('Mission catalog · right-to-left example')).toBeNull()
  })
})
