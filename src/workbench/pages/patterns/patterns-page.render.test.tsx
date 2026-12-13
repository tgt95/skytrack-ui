import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import {
  PATTERNS,
  PatternDemo,
  PatternSourceContent,
  PATTERN_PAGE_CONTENT,
  renderPatternDemo,
  renderPatternPage,
  renderWithSidebar
} from '@/workbench/pages/patterns/pattern-test-utils'

describe('Patterns page rendering', () => {
  it('distinguishes read-only values visually while keeping them reviewable', () => {
    const { container } = renderPatternDemo('read-only-states')
    const example = container.querySelector<HTMLElement>('[data-pattern-example-id="read-only-mission-settings"]')!
    const readOnly = within(example).getByLabelText('Workspace ID · read-only')

    expect(readOnly).toHaveProperty('readOnly', true)
    expect(readOnly.className).toContain('border-transparent')
    expect(readOnly.className).toContain('bg-transparent')
    expect(readOnly.className).toContain('px-0')
    expect(within(example).getByLabelText('Workspace ID · editable')).not.toHaveProperty('readOnly', true)
    expect(within(example).getByLabelText('Launch approval · disabled')).toHaveProperty('disabled', true)
  })

  it('navigates through every catalog entry and renders all of its examples', async () => {
    const user = userEvent.setup()
    renderPatternPage()
    const navigation = screen.getByRole('navigation', { name: 'Pattern catalog navigation' })

    for (const pattern of PATTERNS) {
      await user.click(within(navigation).getByRole('button', { name: new RegExp(pattern.title, 'i') }))
      expect(screen.getByRole('heading', { level: 2, name: pattern.title })).toBeTruthy()

      const article = screen.getByRole('article')
      const renderedExamples = [...article.querySelectorAll<HTMLElement>('[data-pattern-example-id]')]
      const expectedDemoIds = new Set(PATTERN_PAGE_CONTENT[pattern.id].demos.map((demo) => demo.id))
      expect(renderedExamples.length, `${pattern.id} should render at least one use case`).toBeGreaterThan(0)
      expect(
        renderedExamples.every((example) => expectedDemoIds.has(example.dataset.patternExampleId ?? '')),
        `${pattern.id} should only render examples mapped to its source page`
      ).toBe(true)
    }
  })

  it('renders interactive demos inside the section they explain', () => {
    for (const pattern of PATTERNS) {
      const { container, unmount } = renderWithSidebar(
        <>
          <PatternSourceContent page={PATTERN_PAGE_CONTENT[pattern.id]} />
          <PatternDemo patternId={pattern.id} />
        </>
      )
      const page = PATTERN_PAGE_CONTENT[pattern.id]
      for (const demo of page.demos) {
        const slot = container.querySelector<HTMLElement>(`[data-pattern-demo-slot="${demo.id}"]`)
        expect(slot, `${pattern.id} is missing a slot for ${demo.title}`).toBeTruthy()
        if (demo.sectionId !== 'UNMAPPED') {
          const sourceSection = container.querySelector<HTMLElement>(`#pattern-section-${pattern.id}-${demo.sectionId}`)
          expect(sourceSection?.contains(slot ?? null), `${demo.title} is outside its source section`).toBe(true)
        }
      }
      for (const example of container.querySelectorAll<HTMLElement>('[data-pattern-example-id]')) {
        const id = example.dataset.patternExampleId
        const demo = page.demos.find((item) => item.id === id)
        const demoCard = example.querySelector<HTMLElement>('[data-pattern-demo-card]')
        const instruction = demoCard?.querySelector<HTMLElement>('[data-pattern-demo-instruction]')
        expect(container.querySelector(`[data-pattern-demo-slot="${id}"]`)?.contains(example)).toBe(true)
        expect(demoCard?.textContent).toContain(demo?.interactive ? 'Interactive example' : 'Visual example')
        expect(instruction).toBeTruthy()
        if (demo?.scenario) expect(example.textContent).toContain(demo.scenario)
        if (demo?.interactive) {
          expect(demoCard?.textContent).toContain('Try it')
          expect(instruction?.textContent).toBe(
            'Use a control below, then look for the sample result in this example. Changes stay in this preview.'
          )
        } else {
          expect(demoCard?.textContent).toContain('Reference')
          expect(instruction?.textContent).toBe(
            'Visual reference only. The sample shows this pattern’s state or layout without a live interaction.'
          )
        }
      }
      expect(container.querySelector('a[href^="#pattern-example-"]')).toBeNull()
      unmount()
    }
  })

  it('shows a section demo after its source guidance and considerations', () => {
    const { container } = renderWithSidebar(
      <>
        <PatternSourceContent page={PATTERN_PAGE_CONTENT['common-actions']} />
        <PatternDemo patternId='common-actions' />
      </>
    )
    const addSection = container.querySelector<HTMLElement>('#pattern-section-common-actions-add')
    const considerations = addSection?.textContent?.indexOf('Clarify operational consequences') ?? -1
    const addDemo = addSection?.querySelector('[data-pattern-demo-slot="common-actions-add"]')
    const demoIndex = addSection?.textContent?.indexOf('Add an existing mission') ?? -1

    expect(considerations).toBeGreaterThan(-1)
    expect(demoIndex).toBeGreaterThan(considerations)
    expect(addDemo).toBeTruthy()
  })

  it('does not repeat a demo title that matches its source section heading', () => {
    renderPatternDemo('common-actions')

    expect(screen.getAllByRole('heading', { name: 'Add' })).toHaveLength(1)
    expect(screen.getByText(/After success, animate the item out of the list/)).toBeTruthy()
    expect(screen.getByText(/when available/)).toBeTruthy()
  })

  it('shows a persistent Callout beside its field and limits brief toasts to non-actionable outcomes', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('notifications')
    const calloutExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="notifications-callout-on-load"]'
    )
    expect(calloutExample).toBeTruthy()
    expect(within(calloutExample!).getByRole('note', { name: 'Page-load callout' })).toBeTruthy()
    expect(within(calloutExample!).getByRole('textbox', { name: 'Workspace name' })).toHaveProperty('readOnly', true)
    expect(
      within(calloutExample!)
        .getAllByRole('button')
        .filter((button) => button.textContent?.trim() !== 'Fullscreen')
    ).toHaveLength(0)
    expect(within(calloutExample!).getByText(/stays beside the field/)).toBeTruthy()

    const toastExample = container.querySelector<HTMLElement>('[data-pattern-example-id="notifications-toast-brief"]')
    expect(within(toastExample!).getByRole('button', { name: 'Show success toast' })).toBeTruthy()
    expect(within(toastExample!).getByRole('button', { name: 'Show information toast' })).toBeTruthy()
    expect(within(toastExample!).queryByRole('button', { name: /warning|error/i })).toBeNull()

    const panelExample = container.querySelector<HTMLElement>('[data-pattern-example-id="notifications-panel-review"]')
    await user.click(within(panelExample!).getByRole('button', { name: 'Open sample panel' }))
    expect(within(panelExample!).getByText(/Experimental local illustration/)).toBeTruthy()
    expect(within(panelExample!).getByText('Information')).toBeTruthy()
    expect(within(panelExample!).getByText('Success')).toBeTruthy()
    expect(within(panelExample!).getByText('Warning')).toBeTruthy()
  })

  it('pairs a disabled primary action with its unsaved-route warning', () => {
    const { container } = renderPatternDemo('disabled-states')
    const example = container.querySelector<HTMLElement>('[data-pattern-example-id="disabled-states-warning"]')
    expect(example).toBeTruthy()
    expect(within(example!).getByRole('alert').textContent).toContain('Save the route before continuing')
    expect(within(example!).getByRole('alert').textContent).toContain('Save them before scheduling')
    expect(
      (within(example!).getByRole('button', { name: 'Continue to scheduling' }) as HTMLButtonElement).disabled
    ).toBe(true)
    expect(within(example!).queryByRole('button', { name: 'Export GeoJSON' })).toBeNull()
  })

  it('shows Login layout changes in the layout example instead of another use case', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('login')
    const layoutExample = container.querySelector<HTMLElement>('[data-pattern-example-id="login-choose-layout"]')
    const authExample = container.querySelector<HTMLElement>('[data-pattern-example-id="login-progressive-auth"]')
    const authForm = authExample?.querySelector('form')

    await user.click(within(layoutExample as HTMLElement).getByRole('button', { name: 'Split welcome' }))

    expect(
      within(layoutExample as HTMLElement).getByRole('region', { name: 'Sign-in layout preview' }).className
    ).toContain('sm:grid-cols-2')
    expect(within(layoutExample as HTMLElement).getByRole('status').textContent).toContain('Split welcome preview')
    expect(authExample?.querySelector('form')?.className).toBe(authForm?.className)
    expect(within(authExample as HTMLElement).getByRole('status').textContent).toContain(
      'This form does not authenticate'
    )
  })

  it('keeps progressive sign-in steps separate and recovers credential errors without account disclosure', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('login')
    const authExample = container.querySelector<HTMLElement>('[data-pattern-example-id="login-progressive-auth"]')
    expect(authExample).toBeTruthy()
    await user.type(within(authExample!).getByRole('textbox', { name: 'Work email' }), 'pilot@example.com')
    await user.click(within(authExample!).getByRole('button', { name: 'Continue' }))
    expect(within(authExample!).queryByRole('textbox', { name: 'Work email' })).toBeNull()
    expect(within(authExample!).getByText('pilot@example.com')).toBeTruthy()
    expect(within(authExample!).getByLabelText('Password')).toBeTruthy()
    expect(within(authExample!).queryByRole('button', { name: 'Continue with organization SSO' })).toBeNull()

    await user.type(within(authExample!).getByLabelText('Password'), 'not-a-real-password')
    await user.click(within(authExample!).getByRole('button', { name: 'Preview credential error' }))
    expect(within(authExample!).getByRole('alert').textContent).toContain('Incorrect ID or password. Try again.')
    expect(within(authExample!).getByRole('textbox', { name: 'Work email' })).toHaveProperty(
      'value',
      'pilot@example.com'
    )
    expect(within(authExample!).queryByLabelText('Password')).toBeNull()

    await user.click(within(authExample!).getByRole('button', { name: 'Continue' }))
    await user.type(within(authExample!).getByLabelText('Password'), 'sample-only')
    await user.click(within(authExample!).getByRole('button', { name: 'Continue to verification' }))
    expect(within(authExample!).getByText(/MFA guidance not standardized/)).toBeTruthy()
    expect(within(authExample!).getByRole('textbox', { name: 'Verification code' })).toBeTruthy()
  })

  it('keeps every Empty States action and recovery outcome inside its own example', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('empty-states')
    const example = (id: string) =>
      container.querySelector<HTMLElement>(`[data-pattern-example-id="${id}"]`) as HTMLElement
    const noData = example('empty-states-no-data')
    const noResults = example('empty-states-no-results')
    const loadError = example('empty-states-error')
    const inlineHelp = example('empty-states-inline-doc')
    const onboarding = example('empty-states-onboarding')
    const starter = example('empty-states-starter-content')

    await user.click(within(noData).getByRole('button', { name: 'Create flight plan' }))
    expect(within(noData).getByText('First plan created')).toBeTruthy()
    expect(within(noData).getByRole('list', { name: 'Sample flight plans' }).textContent).toContain(
      'North coast survey'
    )

    const search = within(noResults).getByLabelText('Search flight plans')
    await user.clear(search)
    await user.type(search, 'North')
    expect(within(noResults).getByRole('list', { name: 'Matching flight plans' }).textContent).toContain(
      'North coast survey'
    )
    await user.clear(search)
    await user.type(search, 'unmatched route')
    expect(within(noResults).getByText('No plans match “unmatched route”')).toBeTruthy()
    await user.click(within(noResults).getByRole('button', { name: 'Clear search' }))
    expect(within(noResults).getByRole('list', { name: 'Matching flight plans' }).textContent).toContain(
      'River mapping'
    )

    await user.click(within(loadError).getByRole('button', { name: 'Retry' }))
    expect(within(loadError).getByText('Flight plans loaded')).toBeTruthy()

    const noDataList = within(noData).getByRole('list', { name: 'Sample flight plans' })
    const noDataListBeforeInlineAction = noDataList.textContent
    await user.click(within(inlineHelp).getByRole('button', { name: 'Create a plan' }))
    expect(within(inlineHelp).getByRole('status').textContent).toContain('North coast survey · Draft')
    expect(noDataList.textContent).toBe(noDataListBeforeInlineAction)

    await user.click(within(onboarding).getByRole('button', { name: 'Complete next step' }))
    expect(within(onboarding).getByRole('status').textContent).toContain('2 of 3 setup steps complete')
    await user.click(within(onboarding).getByRole('button', { name: 'Dismiss guide' }))
    expect(within(onboarding).getByText(/Setup guide dismissed/)).toBeTruthy()
    await user.click(within(onboarding).getByRole('button', { name: 'Show setup guide' }))
    expect(within(onboarding).getByRole('button', { name: 'Complete next step' })).toBeTruthy()

    await user.click(within(starter).getByRole('button', { name: 'Clear sample content' }))
    expect(within(starter).getByRole('status').textContent).toContain('Sample content cleared')
    await user.click(within(starter).getByRole('button', { name: 'Restore sample content' }))
    expect(within(starter).getByRole('list', { name: 'Starter flight plans' }).textContent).toContain(
      'North coast survey'
    )
  })

  it('keeps Create examples aligned with required fields and local outcomes', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-create-flows')
    const quickExample = container.querySelector<HTMLElement>('[data-pattern-example-id="create-flows-inline"]')!

    expect(within(quickExample).getAllByLabelText('Mission name')).toHaveLength(1)
    const quickName = within(quickExample).getByLabelText('Mission name')
    await user.clear(quickName)
    expect(within(quickExample).getByRole('button', { name: 'Create mission' }).hasAttribute('disabled')).toBe(true)
    await user.type(quickName, 'River mapping')
    await user.click(within(quickExample).getByRole('button', { name: 'Create mission' }))
    expect(within(quickExample).getByRole('alert').textContent).toContain('River mapping')
    expect(within(quickExample).getByRole('alert').textContent).toContain('local sample only')

    const sidePanelExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="create-flows-side-panel"]'
    )!
    await user.click(within(sidePanelExample).getByRole('button', { name: 'Create a mission' }))
    await user.click(within(sidePanelExample).getByRole('button', { name: 'River mapping' }))
    expect(within(sidePanelExample).getByRole('complementary', { name: 'New mission side panel' })).toBeTruthy()
    expect(within(sidePanelExample).getByText(/Create beside River mapping/)).toBeTruthy()
    await user.click(within(sidePanelExample).getByRole('button', { name: 'Create mission' }))
    expect(within(sidePanelExample).getByRole('status').textContent).toContain('no mission was saved')

    const fullPageExample = container.querySelector<HTMLElement>('[data-pattern-example-id="create-flows-full-page"]')!
    await user.click(within(fullPageExample).getByRole('button', { name: 'Preview required workspace setup' }))
    const fullPage = within(fullPageExample)
    const workspaceName = fullPage.getByLabelText('Workspace name')
    await user.clear(workspaceName)
    expect(fullPage.getByRole('button', { name: 'Next step' }).hasAttribute('disabled')).toBe(true)
    await user.type(workspaceName, 'River Operations')
    await user.click(fullPage.getByRole('button', { name: 'Cancel setup' }))
    const discardDialog = await screen.findByRole('alertdialog', { name: 'Discard workspace setup?' })
    await user.click(within(discardDialog).getByRole('button', { name: 'Discard setup' }))
    await user.click(fullPage.getByRole('button', { name: 'Preview required workspace setup' }))
    expect(fullPage.getByLabelText('Workspace name').getAttribute('value')).toBe('Northstar Flight Operations')
    const retainedWorkspaceName = fullPage.getByLabelText('Workspace name')
    await user.clear(retainedWorkspaceName)
    await user.type(retainedWorkspaceName, 'River Operations')
    await user.click(fullPage.getByRole('button', { name: 'Next step' }))
    expect(fullPage.getByText('Step 2 of 2 · Operating area')).toBeTruthy()
    expect(
      fullPage.getByRole('list', { name: 'Workspace setup steps' }).querySelector('[aria-current="step"]')?.textContent
    ).toContain('Operating area')
    expect(fullPage.getByText('Workspace: River Operations')).toBeTruthy()
    const operatingArea = fullPage.getByLabelText('Primary operating area')
    await user.clear(operatingArea)
    expect(fullPage.getByRole('button', { name: 'Complete setup' }).hasAttribute('disabled')).toBe(true)
    await user.type(operatingArea, 'River delta')
    await user.click(fullPage.getByRole('button', { name: 'Complete setup' }))
    expect(fullPage.getByRole('status').textContent).toContain('Initial setup for River Operations is complete')
    expect(fullPage.getByRole('status').textContent).toContain('no workspace was saved')

    const wideTearsheet = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="create-flows-wide-tearsheet"]'
    )!
    expect(within(wideTearsheet).getByRole('complementary', { name: 'Setup progress' })).toBeTruthy()
    expect(
      within(wideTearsheet).getByRole('list', { name: 'Mission setup steps' }).querySelector('[aria-current="step"]')
    ).toBeTruthy()
    expect(
      within(wideTearsheet).getByText(/overlay blocks the page until operators finish or exit the flow/i)
    ).toBeTruthy()

    const narrowTearsheet = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="create-flows-narrow-tearsheet"]'
    )!
    expect(within(narrowTearsheet).getByText('Narrow tearsheet · scrollable form')).toBeTruthy()
    expect(narrowTearsheet.querySelector('.overflow-y-auto')).toBeTruthy()
    expect(within(narrowTearsheet).getByRole('heading', { name: 'Mission details' })).toBeTruthy()
    expect(within(narrowTearsheet).getByRole('heading', { name: 'Flight settings' })).toBeTruthy()
    expect(within(narrowTearsheet).getByRole('button', { name: 'Cancel' }).hasAttribute('disabled')).toBe(true)
    expect(within(narrowTearsheet).getByRole('button', { name: 'Create' }).hasAttribute('disabled')).toBe(true)

    const progressExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="create-flows-completion-loading"]'
    )!
    const resetProgress = within(progressExample).getByRole('button', { name: 'Reset sample' })
    expect(resetProgress.hasAttribute('disabled')).toBe(true)
    await user.click(within(progressExample).getByRole('button', { name: 'Submit sample mission' }))
    expect(within(progressExample).getByText('50%')).toBeTruthy()
    expect(resetProgress.hasAttribute('disabled')).toBe(false)
    await user.click(resetProgress)
    expect(within(progressExample).getByText('0%')).toBeTruthy()
    await user.click(within(progressExample).getByRole('button', { name: 'Submit sample mission' }))
    await user.click(within(progressExample).getByRole('button', { name: 'Continue preparation' }))
    expect(within(progressExample).getByRole('alert').textContent).toContain('No mission was saved')
  })

  it('gives every interactive use case a control with a visible local response', async () => {
    const user = userEvent.setup()

    for (const pattern of PATTERNS) {
      for (const demo of PATTERN_PAGE_CONTENT[pattern.id].demos.filter((item) => item.interactive)) {
        const { container, unmount } = renderPatternDemo(pattern.id)
        if (pattern.id === 'community-create-flows' && demo.id === 'create-flows-modal') {
          const inline = container.querySelector<HTMLElement>('[data-pattern-example-id="create-flows-inline"]')!
          await user.click(within(inline).getByRole('button', { name: 'Modal' }))
        }
        if (pattern.id === 'community-edit' && demo.id === 'edit-high-impact-modal') {
          await user.click(screen.getByRole('button', { name: 'High-impact · modal' }))
        }
        const example = container.querySelector<HTMLElement>(`[data-pattern-example-id="${demo.id}"]`)
        expect(example, `${demo.id} is missing from ${pattern.id}`).toBeTruthy()

        const controls = example?.querySelectorAll<HTMLElement>(
          'button:not([disabled]):not([aria-disabled="true"]), input:not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled]), [role="radio"], [role="checkbox"], [role="tab"], [role="combobox"], summary'
        )
        expect(controls?.length, `${demo.id} has no enabled control to try`).toBeGreaterThan(0)

        const signature = (node: HTMLElement) =>
          [
            node.outerHTML,
            ...Array.from(
              node.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
                'input, textarea, select'
              )
            ).map((input) => `${input.value}:${'checked' in input ? input.checked : ''}`)
          ].join('\n')
        let showedResponse = false
        if (demo.id === 'disclosures-profile-menu') {
          await user.click(within(example!).getByRole('button', { name: 'Tuan Trinh · Account' }))
          await user.click(await screen.findByRole('menuitem', { name: 'Profile settings' }))
          expect(within(example!).getByRole('status').textContent).toContain('Profile settings opened')
          showedResponse = true
        } else if (demo.id === 'api-key-edit-existing') {
          await user.click(within(example!).getByRole('button', { name: 'Manage key' }))
          await user.click(await screen.findByRole('menuitem', { name: 'Edit permissions' }))
          expect(within(example!).getByText('Edit key settings')).toBeTruthy()
          showedResponse = true
        } else if (demo.id === 'api-key-create-and-manage') {
          await user.click(within(example!).getByRole('button', { name: 'Configure API key' }))
          expect(await screen.findByRole('dialog', { name: 'Configure API key' })).toBeTruthy()
          showedResponse = true
        } else if (demo.id === 'create-flows-inline') {
          await user.click(within(example!).getByRole('button', { name: 'Create mission' }))
          expect(within(example!).getByRole('alert').textContent).toContain('local sample only')
          showedResponse = true
        } else if (demo.id === 'create-flows-modal') {
          await user.click(within(example!).getByRole('button', { name: 'Create mission' }))
          const dialog = await screen.findByRole('dialog', { name: 'New mission' })
          await user.click(within(dialog).getByRole('button', { name: 'Create mission' }))
          expect(within(example!).getByRole('alert').textContent).toContain('local sample only')
          showedResponse = true
        } else if (demo.id === 'edit-inline-local') {
          await user.click(within(example!).getByRole('button', { name: 'North coast survey' }))
          const nameInput = within(example!).getByRole('textbox', { name: 'Mission name' })
          await user.clear(nameInput)
          await user.type(nameInput, 'River mapping')
          await user.keyboard('{Enter}')
          expect(within(example!).getByRole('status').textContent).toContain('updated in this sample')
          showedResponse = true
        } else if (demo.id === 'edit-high-impact-modal') {
          await user.click(within(example!).getByRole('button', { name: 'Edit mission details' }))
          const dialog = await screen.findByRole('dialog', { name: 'Edit mission' })
          const nameInput = within(dialog).getByRole('textbox', { name: 'Mission name' })
          await user.clear(nameInput)
          await user.type(nameInput, 'River mapping')
          await user.click(within(dialog).getByRole('button', { name: 'Review change' }))
          const confirmation = await screen.findByRole('alertdialog', { name: 'Confirm this higher-impact edit' })
          await user.click(within(confirmation).getByRole('button', { name: 'Confirm edit' }))
          expect(within(example!).getByRole('alert').textContent).toContain('saved in this sample after confirmation')
          showedResponse = true
        } else if (demo.id === 'import-single-file-modal') {
          await user.click(within(example!).getByRole('button', { name: 'Import one mission file' }))
          const dialog = await screen.findByRole('dialog', { name: 'Import mission file' })
          await user.click(within(dialog).getByRole('button', { name: 'URL' }))
          await user.type(within(dialog).getByRole('textbox', { name: 'Source URL' }), 'https://example.com/data.json')
          await user.click(within(dialog).getByRole('button', { name: 'Add URL' }))
          await user.click(within(dialog).getByRole('button', { name: 'Import file' }))
          expect(within(example!).getByRole('status').textContent).toContain('No data was fetched')
          showedResponse = true
        } else if (demo.id === 'overflow-breadcrumbs') {
          await user.click(within(example!).getByRole('button', { name: 'Show earlier locations' }))
          expect(await screen.findByRole('menuitem', { name: 'Organization' })).toBeTruthy()
          showedResponse = true
        } else if (demo.id === 'notifications-toast-brief') {
          await user.click(within(example!).getByRole('button', { name: 'Show success toast' }))
          const savedMessages = await screen.findAllByText('Your changes have been saved.')
          expect(savedMessages.some((message) => message.getAttribute('data-slot') === 'toast-description')).toBe(true)
          showedResponse = true
        } else {
          for (const control of Array.from(controls ?? [])) {
            const before = signature(example!)
            if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) {
              await user.type(control, 'x')
            } else {
              await user.click(control)
            }
            if (signature(example!) !== before) {
              showedResponse = true
              break
            }
          }
        }
        expect(showedResponse, `${demo.id} did not show a response to any available control`).toBe(true)
        unmount()
      }
    }
  })

  it('keeps every visual reference free of enabled actions or editable fields', () => {
    for (const pattern of PATTERNS) {
      const { container, unmount } = renderPatternDemo(pattern.id)
      for (const demo of PATTERN_PAGE_CONTENT[pattern.id].demos.filter((item) => !item.interactive)) {
        const example = container.querySelector<HTMLElement>(`[data-pattern-example-id="${demo.id}"]`)
        expect(example, `${demo.id} is missing from ${pattern.id}`).toBeTruthy()
        const liveControls = Array.from(
          example!.querySelectorAll(
            'button:not([disabled]):not([aria-disabled="true"]), input:not([aria-hidden="true"]):not([disabled]):not([readonly]), input[type="date"]:not([disabled]), textarea:not([disabled]):not([readonly]), select:not([disabled]), [role="radio"]:not([aria-disabled="true"]):not([aria-readonly="true"]), [role="checkbox"]:not([aria-disabled="true"]):not([aria-readonly="true"]), [role="combobox"]:not([aria-disabled="true"]), a[href]'
          )
        ).filter((control) => !(control instanceof HTMLButtonElement && control.textContent?.trim() === 'Fullscreen'))
        expect(
          liveControls.length,
          `${demo.id} is marked static but has operable controls: ${Array.from(liveControls)
            .map((control) => control.outerHTML)
            .join(' | ')}`
        ).toBe(0)
      }
      unmount()
    }
  })
})
