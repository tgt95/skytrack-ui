import { fireEvent, screen, within, waitFor, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { PATTERNS, PATTERN_PAGE_CONTENT, renderPatternDemo } from '@/workbench/pages/patterns/pattern-test-utils'

describe('Patterns page interaction flows', () => {
  it('renders the matching copy when Create and Edit examples change modes', async () => {
    const user = userEvent.setup()

    renderPatternDemo('community-create-flows')
    expect(screen.getByRole('heading', { name: 'Create a quick mission inline' })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Modal' }))
    expect(screen.getByRole('heading', { name: 'Create a mission in a focused dialog' })).toBeTruthy()
    cleanup()

    renderPatternDemo('community-edit')
    expect(screen.getByRole('heading', { name: 'Make a low-impact inline change' })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'High-impact · modal' }))
    expect(screen.getByRole('heading', { name: 'Review a higher-impact edit before saving' })).toBeTruthy()
  })

  it('keeps Edit results inside the surface where the change was made', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-edit')
    await user.click(screen.getByRole('button', { name: 'High-impact · modal' }))
    const modalExample = container.querySelector<HTMLElement>('[data-pattern-example-id="edit-high-impact-modal"]')

    await user.click(within(modalExample as HTMLElement).getByRole('button', { name: 'Edit mission details' }))
    await user.clear(screen.getByLabelText('Mission name'))
    await user.type(screen.getByLabelText('Mission name'), 'River mapping')
    await user.click(screen.getByRole('button', { name: 'Review change' }))
    const editConfirmation = screen.getByRole('alertdialog')
    expect(within(editConfirmation).getByText(/dispatchers use to identify it/)).toBeTruthy()
    expect(within(editConfirmation).getByText(/This sample has no undo/)).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Confirm edit' }))
    expect(within(modalExample as HTMLElement).getByRole('alert').textContent).toContain(
      'saved in this sample after confirmation'
    )

    const panelExample = container.querySelector<HTMLElement>('[data-pattern-example-id="edit-side-panel"]')
    await user.click(within(panelExample as HTMLElement).getByRole('button', { name: 'High impact' }))
    await user.click(within(panelExample as HTMLElement).getByRole('button', { name: 'Open mission edit panel' }))
    await user.clear(screen.getByLabelText('Mission name'))
    await user.type(screen.getByLabelText('Mission name'), 'Solar array scan')
    await user.click(screen.getByRole('button', { name: 'Review change' }))
    const panelReview = screen.getByText(/This changes how dispatchers identify the plan/)
    expect(panelReview.textContent).toContain('no Undo')
    await user.click(screen.getByRole('button', { name: 'Confirm and save' }))
    expect(within(panelExample as HTMLElement).getByRole('status').textContent).toContain(
      'saved in this side-panel example after review'
    )

    const pageExample = container.querySelector<HTMLElement>('[data-pattern-example-id="edit-full-page"]')
    await user.click(within(pageExample as HTMLElement).getByRole('button', { name: 'Preview full-page edit' }))
    await user.clear(within(pageExample as HTMLElement).getByLabelText('Mission name'))
    await user.type(within(pageExample as HTMLElement).getByLabelText('Mission name'), 'Runway inspection')
    await user.click(within(pageExample as HTMLElement).getByRole('button', { name: 'Save revision' }))
    const pageConfirmation = screen.getByRole('alertdialog')
    expect(within(pageConfirmation).getByText(/dispatchers identify the plan/)).toBeTruthy()
    await user.click(within(pageConfirmation).getByRole('button', { name: 'Confirm and save' }))
    expect(within(pageExample as HTMLElement).getByRole('status').textContent).toContain(
      'saved in this full-page example'
    )
  })

  it('shows Import outcomes in the use case that produced them', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-import')
    const mainExample = container.querySelector<HTMLElement>('[data-pattern-example-id="import-multiple-files-or-url"]')
    const modalExample = container.querySelector<HTMLElement>('[data-pattern-example-id="import-single-file-modal"]')
    const metadataExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="import-metadata-side-panel"]'
    )

    await user.click(within(modalExample as HTMLElement).getByRole('button', { name: 'Import one mission file' }))
    await user.click(await screen.findByRole('button', { name: 'URL' }))
    await user.type(screen.getByLabelText('Source URL'), 'https://example.com/mission.geojson')
    await user.click(screen.getByRole('button', { name: 'Add URL' }))
    await user.click(screen.getByRole('button', { name: 'Import file' }))
    expect(within(modalExample as HTMLElement).getByRole('status').textContent).toContain('No data was fetched')
    expect(within(mainExample as HTMLElement).queryByRole('status')).toBeNull()

    await user.click(within(mainExample as HTMLElement).getByRole('button', { name: 'Import from URL' }))
    await user.type(
      within(mainExample as HTMLElement).getByLabelText('Source URL'),
      'https://example.com/flight-plan.json'
    )
    const mainUrlActions = within(mainExample as HTMLElement).getAllByRole('button', { name: 'Import from URL' })
    await user.click(mainUrlActions[1])
    expect(within(mainExample as HTMLElement).getByRole('status').textContent).toContain(
      'URL accepted for this illustration'
    )
    expect(within(modalExample as HTMLElement).getByRole('status').textContent).toContain('No data was fetched')

    await user.click(within(metadataExample as HTMLElement).getByRole('button', { name: 'Review import details' }))
    await user.clear(screen.getByLabelText('Collection name'))
    await user.type(screen.getByLabelText('Collection name'), 'River surveys')
    await user.type(screen.getByLabelText('Import note'), 'Check shoreline coverage')
    await user.click(screen.getByRole('button', { name: 'Review import' }))
    expect(within(metadataExample as HTMLElement).getByRole('status').textContent).toContain('River surveys')
    expect(within(metadataExample as HTMLElement).getByRole('status').textContent).toContain('Reviewer note included')
    expect(within(metadataExample as HTMLElement).getByRole('status').textContent).toContain('No data was imported')
  })

  it('aligns Export configuration, failure, and completion dialogs with visible local outcomes', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-export')
    const configExample = container.querySelector<HTMLElement>('[data-pattern-example-id="export-customize"]')
    const progressExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="export-progress-and-error"]'
    )

    const downloadExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="export-intuitive-download"]'
    )
    await user.click(within(downloadExample as HTMLElement).getByRole('button', { name: 'Preview standard download' }))
    expect(within(downloadExample as HTMLElement).getByRole('status').textContent).toContain(
      'does not create or download a file'
    )

    expect(within(configExample as HTMLElement).getByText(/browser’s Save dialog/)).toBeTruthy()
    await user.click(within(configExample as HTMLElement).getByRole('button', { name: 'Configure export' }))
    const configuration = await screen.findByRole('dialog', { name: 'Export mission report' })
    await waitFor(() =>
      expect(document.activeElement).toBe(within(configuration).getByRole('button', { name: 'Prepare export' }))
    )
    await user.tab()
    expect(document.activeElement).toBe(within(configuration).getByRole('button', { name: 'Cancel' }))
    await user.tab()
    expect(document.activeElement).toBe(within(configuration).getByRole('textbox', { name: 'File name' }))
    expect(within(configuration).getByRole('radiogroup', { name: 'Export format' })).toBeTruthy()
    expect(within(configuration).getByText('Use for spreadsheet workflows.')).toBeTruthy()
    expect(within(configuration).getByText('Keep structured record fields.')).toBeTruthy()
    expect(within(configuration).getByText('Include geographic coordinates.')).toBeTruthy()
    expect(within(configuration).getByRole('radio', { name: /CSV/ }).getAttribute('aria-checked')).toBe('true')

    const fileName = within(configuration).getByRole('textbox', { name: 'File name' })
    await user.clear(fileName)
    await user.type(fileName, 'mission-report.json')
    await user.click(within(configuration).getByRole('button', { name: 'Prepare export' }))
    expect(within(configuration).getByText('Use the .csv extension for the selected format.')).toBeTruthy()
    expect(screen.getByRole('dialog', { name: 'Export mission report' })).toBeTruthy()
    const exportFormats = within(configuration).getByRole('radiogroup', { name: 'Export format' })
    await user.click(within(exportFormats).getAllByRole('radio')[1])
    await user.click(within(configuration).getByRole('button', { name: 'Prepare export' }))
    expect(screen.queryByRole('dialog', { name: 'Export mission report' })).toBeNull()
    expect(within(configExample as HTMLElement).getByRole('status').textContent).toContain(
      'mission-report.json is prepared as JSON'
    )
    expect(within(configExample as HTMLElement).getByRole('status').textContent).toContain('No file was created')

    await user.click(within(progressExample as HTMLElement).getByRole('button', { name: 'Start preparation' }))
    expect(within(progressExample as HTMLElement).getByRole('progressbar')).toBeTruthy()
    await user.click(within(progressExample as HTMLElement).getByRole('button', { name: 'Finish preparation' }))
    expect(within(progressExample as HTMLElement).getByRole('status').textContent).toContain('complete')
    expect(within(progressExample as HTMLElement).queryByRole('progressbar')).toBeNull()

    await user.click(within(progressExample as HTMLElement).getByRole('button', { name: 'Preview export failure' }))
    const failure = await screen.findByRole('dialog', { name: 'Export preparation failed' })
    await waitFor(() =>
      expect(document.activeElement).toBe(within(failure).getByRole('button', { name: 'Close error' }))
    )
    expect(within(failure).getByText('This is a local failure preview. No file was created.')).toBeTruthy()
    await user.click(within(failure).getByRole('button', { name: 'Retry preparation' }))
    expect(within(progressExample as HTMLElement).getByRole('progressbar')).toBeTruthy()
    expect(within(progressExample as HTMLElement).getByRole('status').textContent).toContain('Retrying export')

    const completionExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="export-confirm-completion"]'
    )
    await user.click(
      within(completionExample as HTMLElement).getByRole('button', { name: 'Preview completion dialog' })
    )
    const completion = await screen.findByRole('dialog', { name: 'Export prepared' })
    await waitFor(() =>
      expect(document.activeElement).toBe(within(completion).getByRole('button', { name: 'Close completion message' }))
    )
    expect(within(completion).getByText(/No file was created or saved/)).toBeTruthy()
    await user.click(within(completion).getByRole('button', { name: 'Close completion message' }))
    await user.click(
      within(completionExample as HTMLElement).getByRole('button', { name: 'Preview success notification' })
    )
    expect(await screen.findByText('Export ready')).toBeTruthy()
    expect(within(completionExample as HTMLElement).getByRole('status').textContent).toContain(
      'Success notification preview shown'
    )
  })

  it('adds an existing mission to the review collection without creating a new one', async () => {
    const user = userEvent.setup()
    renderPatternDemo('common-actions')

    const addAction = screen.getByRole('button', { name: 'Add mission' })
    expect(addAction.className).toContain('bg-primary')
    await user.click(screen.getByRole('button', { name: 'Secondary task' }))
    expect(screen.getByRole('button', { name: 'Secondary task' }).getAttribute('aria-pressed')).toBe('true')
    expect(addAction.className).toContain('border-input')
    expect(screen.getByText(/lower its visual emphasis/)).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Main task' }))
    expect(screen.getByRole('button', { name: 'Main task' }).getAttribute('aria-pressed')).toBe('true')

    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByRole('option', { name: 'Solar array scan' }))
    await user.click(screen.getByRole('button', { name: 'Add mission' }))

    const collection = screen.getByRole('region', { name: 'Team review collection' })
    expect(within(collection).getByText('Solar array scan')).toBeTruthy()
    expect(within(collection).getByText(/does not create a new one/)).toBeTruthy()
  })

  it('closes a non-blocking update from the alert surface corner', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('common-actions')
    const example = container.querySelector<HTMLElement>('[data-pattern-example-id="common-actions-close"]')!
    const alert = within(example).getByRole('alert')
    const close = within(alert).getByRole('button', { name: 'Close route review reminder' })

    expect(close.className).toContain('absolute right-2 top-2')
    await user.click(close)
    expect(within(example).getByRole('button', { name: 'Show update again' })).toBeTruthy()
  })

  it('cancels a route edit by closing the dialog and restoring the saved name', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('common-actions')
    const example = container.querySelector<HTMLElement>('[data-pattern-example-id="common-actions-cancel"]')!

    await user.click(within(example).getByRole('button', { name: 'Edit route name' }))
    const dialog = screen.getByRole('dialog', { name: 'Edit route name' })
    const routeName = within(dialog).getByLabelText('Route name')
    await user.clear(routeName)
    await user.type(routeName, 'River mapping')
    await user.click(within(dialog).getByRole('button', { name: 'Cancel edit' }))

    expect(screen.queryByRole('dialog', { name: 'Edit route name' })).toBeNull()
    expect(within(example).getByText('Saved route: North coast survey')).toBeTruthy()
    expect(within(example).getByRole('status').textContent).toContain('Edit canceled')
  })

  it('pairs Edit, Next, and Refresh labels with their expected action icons and results', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('common-actions')
    const edit = container.querySelector<HTMLElement>('[data-pattern-example-id="common-actions-edit"]')!
    const next = container.querySelector<HTMLElement>('[data-pattern-example-id="common-actions-next"]')!
    const refresh = container.querySelector<HTMLElement>('[data-pattern-example-id="common-actions-refresh"]')!

    expect(
      within(edit).getByRole('button', { name: 'Edit name' }).querySelector('svg[aria-hidden="true"]')
    ).toBeTruthy()
    expect(
      within(next).getByRole('button', { name: 'Next step' }).querySelector('svg[aria-hidden="true"]')
    ).toBeTruthy()
    expect(
      within(refresh).getByRole('button', { name: 'Refresh missions' }).querySelector('svg[aria-hidden="true"]')
    ).toBeTruthy()

    await user.click(within(next).getByRole('button', { name: 'Next step' }))
    expect(within(next).getByText('Step 2 of 3 · Flight area')).toBeTruthy()
    await user.click(within(refresh).getByRole('button', { name: 'Refresh missions' }))
    expect(within(refresh).getByRole('status').textContent).toContain('filters were kept')
  })

  it('requires the flight-plan name before confirming high-impact deletion', async () => {
    const user = userEvent.setup()
    renderPatternDemo('common-actions')
    await user.click(screen.getByRole('button', { name: 'Delete flight plan' }))
    const dialog = screen.getByRole('alertdialog')
    expect(within(dialog).getByText(/This cannot be undone/)).toBeTruthy()
    const confirm = within(dialog).getByRole('button', { name: 'Delete permanently' }) as HTMLButtonElement
    expect(confirm.disabled).toBe(true)
    await user.type(within(dialog).getByLabelText('Type North coast survey to confirm'), 'North coast')
    expect(confirm.disabled).toBe(true)
    await user.type(within(dialog).getByLabelText('Type North coast survey to confirm'), ' survey')
    expect(confirm.disabled).toBe(false)
    await user.click(confirm)
    expect(screen.getByText(/Flight plan permanently deleted in this sample/)).toBeTruthy()
  })

  it('copies the displayed mission ID and reports the actual outcome', async () => {
    const user = userEvent.setup()
    const clipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard')
    const writeText = vi.fn<(text: string) => Promise<void>>().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })

    try {
      renderPatternDemo('common-actions')
      await user.click(screen.getByRole('button', { name: 'Copy flight plan ID' }))

      expect(writeText).toHaveBeenCalledWith('mission-2048')
      expect(screen.getByText('Flight plan ID copied to the clipboard.')).toBeTruthy()
      expect(screen.getByText('Copied')).toBeTruthy()
    } finally {
      if (clipboardDescriptor) {
        Object.defineProperty(navigator, 'clipboard', clipboardDescriptor)
      } else {
        Reflect.deleteProperty(navigator, 'clipboard')
      }
    }
  })

  it('turns the failed refresh example into a visible recovered state after retry', async () => {
    const user = userEvent.setup()
    renderPatternDemo('common-actions')

    await user.click(screen.getByRole('button', { name: 'Retry' }))
    expect(screen.getByText('Flight plans refreshed')).toBeTruthy()
    expect(screen.queryByText('Could not refresh flight plans')).toBeNull()
  })

  it('keeps action outcomes beside their own Common Actions use case', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('common-actions')
    const cancelExample = container.querySelector<HTMLElement>('[data-pattern-example-id="common-actions-cancel"]')

    await user.click(within(cancelExample as HTMLElement).getByRole('button', { name: 'Edit route name' }))
    const dialog = screen.getByRole('dialog', { name: 'Edit route name' })
    await user.clear(within(dialog).getByLabelText('Route name'))
    await user.type(within(dialog).getByLabelText('Route name'), 'Temporary route')
    await user.click(within(dialog).getByRole('button', { name: 'Save route name' }))

    expect(within(cancelExample as HTMLElement).getByText('Saved route: Temporary route')).toBeTruthy()
    expect(within(cancelExample as HTMLElement).getByRole('status').textContent).toContain('saved in this sample')
  })

  it('keeps local outcomes inside the related Pattern examples', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('disclosures')
    const profileExample = container.querySelector<HTMLElement>('[data-pattern-example-id="disclosures-profile-menu"]')

    await user.click(within(profileExample as HTMLElement).getByRole('button', { name: 'Tuan Trinh · Account' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Profile settings' }))
    expect(within(profileExample as HTMLElement).getByRole('status').textContent).toContain('Profile settings opened')

    cleanup()
    const chatbotRender = renderPatternDemo('community-chatbots')
    const navigationExample = chatbotRender.container.querySelector<HTMLElement>(
      '[data-pattern-example-id="chatbots-standard-navigation"]'
    )
    await user.click(
      within(navigationExample as HTMLElement).getByRole('button', { name: 'Preview Missions workspace' })
    )
    expect(
      within(navigationExample as HTMLElement).getByRole('region', { name: 'Missions workspace preview' })
    ).toBeTruthy()
    expect(within(navigationExample as HTMLElement).queryByText('You: Open missions')).toBeNull()
  })

  it('keeps contact and validation outcomes inside their own Forms examples', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('forms')
    const validationExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="forms-validation-recovery"]'
    )
    const contactExample = container.querySelector<HTMLElement>('[data-pattern-example-id="forms-contact-details"]')

    await user.click(within(contactExample as HTMLElement).getByRole('button', { name: 'Save contact details' }))
    expect(within(contactExample as HTMLElement).getByText('Enter a contact name.')).toBeTruthy()
    expect(within(contactExample as HTMLElement).getByText('Enter a valid email address.')).toBeTruthy()

    await user.type(within(contactExample as HTMLElement).getByLabelText('Contact name'), 'Maya Chen')
    await user.type(within(contactExample as HTMLElement).getByLabelText('Email address'), 'maya@example.com')
    await user.click(within(contactExample as HTMLElement).getByRole('button', { name: 'Save contact details' }))
    expect(within(contactExample as HTMLElement).getByRole('status').textContent).toContain('Contact details are valid')
    expect(within(validationExample as HTMLElement).queryByRole('status')).toBeNull()

    const clearEmail = within(validationExample as HTMLElement).getByRole('button', { name: 'Clear email' })
    expect(clearEmail.hasAttribute('disabled')).toBe(true)
    await user.click(within(validationExample as HTMLElement).getByRole('button', { name: 'Validate email' }))
    expect(within(validationExample as HTMLElement).getByText('Enter an email address that includes @.')).toBeTruthy()
    expect(clearEmail.hasAttribute('disabled')).toBe(false)
    await user.click(clearEmail)
    expect(within(validationExample as HTMLElement).getByLabelText('Notification email')).toHaveProperty('value', '')
    expect(within(validationExample as HTMLElement).queryByText('Enter an email address that includes @.')).toBeNull()
    await user.type(within(validationExample as HTMLElement).getByLabelText('Notification email'), 'pilot@example.com')
    await user.click(within(validationExample as HTMLElement).getByRole('button', { name: 'Validate email' }))
    expect(within(validationExample as HTMLElement).getByRole('status').textContent).toContain('Email format is valid')
    expect(within(validationExample as HTMLElement).queryByText('Enter an email address that includes @.')).toBeNull()
    await user.click(
      within(validationExample as HTMLElement).getByRole('button', { name: 'Simulate server rejection' })
    )
    expect(within(validationExample as HTMLElement).getByRole('alert').textContent).toContain('Service could not save')
  })

  it('preserves entered values when moving between form stages', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('forms')
    const multiStepExample = container.querySelector<HTMLElement>('[data-pattern-example-id="forms-multistep-request"]')

    await user.type(within(multiStepExample as HTMLElement).getByLabelText('Purpose'), 'Coastal mapping')
    await user.click(within(multiStepExample as HTMLElement).getByRole('button', { name: 'Continue to safety' }))
    await user.type(within(multiStepExample as HTMLElement).getByLabelText('Aircraft'), 'Scout 04')
    await user.click(within(multiStepExample as HTMLElement).getByRole('button', { name: 'Previous stage' }))
    expect(within(multiStepExample as HTMLElement).getByLabelText('Purpose')).toHaveProperty('value', 'Coastal mapping')

    await user.click(within(multiStepExample as HTMLElement).getByRole('button', { name: 'Continue to safety' }))
    expect(within(multiStepExample as HTMLElement).getByLabelText('Aircraft')).toHaveProperty('value', 'Scout 04')
  })

  it('keeps separate deletion outcomes within their own impact examples', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-remove')
    const highDelete = container.querySelector<HTMLElement>('[data-pattern-example-id="remove-high-impact-delete"]')
    const mediumDelete = container.querySelector<HTMLElement>('[data-pattern-example-id="remove-medium-impact-delete"]')

    await user.click(within(highDelete as HTMLElement).getByRole('button', { name: 'Delete permanently' }))
    const dialog = await screen.findByRole('alertdialog')
    await user.type(within(dialog).getByLabelText('Resource name'), 'North coast survey')
    await user.click(within(dialog).getByRole('button', { name: 'Delete' }))

    expect(within(highDelete as HTMLElement).getByRole('status').textContent).toContain('North coast survey deleted')
    expect(within(mediumDelete as HTMLElement).getByRole('status').textContent).toBe(
      'No saved filter has been deleted.'
    )
  })

  it('explains what happens after a one-time key result is dismissed', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-api-key')
    const example = container.querySelector<HTMLElement>('[data-pattern-example-id="api-key-create-and-manage"]')!

    await user.click(within(example).getByRole('button', { name: 'Configure API key' }))
    const configuration = await screen.findByRole('dialog', { name: 'Configure API key' })
    expect(within(configuration).getByRole('radiogroup', { name: 'Access' })).toBeTruthy()
    expect(within(configuration).getByRole('radiogroup', { name: 'Key retrieval' })).toBeTruthy()
    await user.click(within(configuration).getByRole('button', { name: 'Generate key' }))
    const result = await screen.findByRole('dialog', { name: 'API key result preview' })
    expect(within(result).getByText(/no credential was created/i)).toBeTruthy()
    expect(within(result).getByRole('button', { name: 'Preview JSON download' })).toBeTruthy()
    await user.click(within(result).getByRole('button', { name: 'Preview JSON download' }))
    expect(within(example).getByRole('status').textContent).toContain('No file was downloaded')
    await user.click(within(result).getByRole('button', { name: 'Leave key result' }))

    const alertText = within(example)
      .getAllByRole('alert')
      .find((alert) => alert.textContent?.includes('One-time result closed'))?.textContent
    expect(alertText).toBeTruthy()
    expect(alertText).toContain('One-time result closed')
    expect(alertText).toContain('recovery would require a new key')
  })

  it('shows a local destination when a chatbot hands work back to standard navigation', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-chatbots')
    const example = container.querySelector<HTMLElement>('[data-pattern-example-id="chatbots-standard-navigation"]')

    await user.click(within(example as HTMLElement).getByRole('button', { name: 'Preview Missions workspace' }))
    const destination = within(example as HTMLElement).getByRole('region', { name: 'Missions workspace preview' })
    expect(destination.textContent).toContain('North coast survey')
    expect(destination.textContent).toContain('product navigation did not occur')
  })

  it('closes the route confirmation before showing success and hands long checks off to page progress', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('dialogs')
    const routeExample = container.querySelector<HTMLElement>('[data-pattern-example-id="dialogs-modal-confirm"]')!

    await user.click(within(routeExample).getByRole('button', { name: 'Review route change' }))
    const dialog = await screen.findByRole('dialog', { name: 'Confirm the route change' })
    const routeName = within(dialog).getByLabelText('New route name')
    fireEvent.blur(routeName)
    expect(within(dialog).getByText('Please enter a route name to continue.')).toBeTruthy()
    await user.click(routeName)
    await user.type(routeName, 'River mapping revision')
    expect(within(dialog).queryByText('Please enter a route name to continue.')).toBeNull()
    await user.click(within(dialog).getByRole('button', { name: 'Confirm route' }))
    expect(screen.queryByRole('dialog', { name: 'Confirm the route change' })).toBeNull()
    expect(within(routeExample).getByRole('status').textContent).toContain(
      'Route change confirmed locally: River mapping revision'
    )

    const progressExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="dialogs-long-task-progress"]'
    )!
    await user.click(within(progressExample).getByRole('button', { name: 'Review route check' }))
    await user.click(await screen.findByRole('button', { name: 'Start validation' }))
    expect(screen.queryByRole('dialog', { name: 'Validate route permissions?' })).toBeNull()
    expect(within(progressExample).getByText('Validating route permissions')).toBeTruthy()
    await user.click(within(progressExample).getByRole('button', { name: 'Complete validation' }))
    expect(within(progressExample).getByRole('alert').textContent).toContain('Validation finished')
  })

  it('gives every enabled control in every interactive use case a visible response', async () => {
    const controlSelector =
      'button:not([disabled]):not([aria-disabled="true"]), input:not([type="hidden"]):not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled]), [role="radio"], [role="checkbox"], [role="tab"], [role="combobox"], summary'

    for (const pattern of PATTERNS) {
      for (const demo of PATTERN_PAGE_CONTENT[pattern.id].demos.filter((item) => item.interactive)) {
        const prepare = async (container: HTMLElement, user: ReturnType<typeof userEvent.setup>) => {
          let example = container.querySelector<HTMLElement>(`[data-pattern-example-id="${demo.id}"]`)
          if (demo.id === 'create-flows-modal') {
            const inline = container.querySelector<HTMLElement>('[data-pattern-example-id="create-flows-inline"]')!
            await user.click(within(inline).getByRole('button', { name: 'Modal' }))
            example = container.querySelector<HTMLElement>(`[data-pattern-example-id="${demo.id}"]`)
          } else if (demo.id === 'edit-high-impact-modal') {
            await user.click(screen.getByRole('button', { name: 'High-impact · modal' }))
            example = container.querySelector<HTMLElement>(`[data-pattern-example-id="${demo.id}"]`)
          }
          expect(example, `${demo.id} is missing from ${pattern.id}`).toBeTruthy()
          if (demo.id === 'api-key-create-and-manage') {
            await user.click(within(example!).getByRole('button', { name: 'Configure API key' }))
          }
          const surface =
            demo.id === 'api-key-create-and-manage'
              ? await screen.findByRole('dialog', { name: 'Configure API key' })
              : example!
          const controls = Array.from(surface.querySelectorAll<HTMLElement>(controlSelector)).filter((control) => {
            if (control.getAttribute('aria-hidden') === 'true' || control.closest('[aria-hidden="true"]')) return false
            if (control.getAttribute('aria-pressed') === 'true') return false
            if (control.getAttribute('role') === 'radio' && control.getAttribute('aria-checked') === 'true')
              return false
            if (control.getAttribute('role') === 'tab' && control.getAttribute('aria-selected') === 'true') return false
            if (control instanceof HTMLInputElement && control.type === 'radio' && control.checked) return false
            return true
          })
          return { surface, controls }
        }

        const initial = renderPatternDemo(pattern.id)
        const initialSetup = await prepare(initial.container, userEvent.setup())
        const controlCount = initialSetup.controls.length
        expect(controlCount, `${demo.id} has no available control to audit`).toBeGreaterThan(0)
        initial.unmount()
        cleanup()

        for (let index = 0; index < controlCount; index += 1) {
          const { container, unmount } = renderPatternDemo(pattern.id)
          const user = userEvent.setup()
          const { controls } = await prepare(container, user)
          const control = controls[index]
          expect(control, `${pattern.id}/${demo.id} control ${index + 1} could not be located`).toBeTruthy()
          const before = `${document.body.innerHTML}\n${window.location.hash}`

          if (control instanceof HTMLInputElement && control.type === 'file') {
            await user.upload(control, new File(['sample'], 'sample.json', { type: 'application/json' }))
          } else if (
            control instanceof HTMLButtonElement &&
            control.textContent?.includes('Choose file') &&
            control.closest('[data-slot="dropzone"]')
          ) {
            const fileInput = control
              .closest('[data-slot="dropzone"]')
              ?.querySelector<HTMLInputElement>('input[type="file"]')
            expect(fileInput, `${pattern.id}/${demo.id} file picker has no file input`).toBeTruthy()
            await user.upload(fileInput!, new File(['sample'], 'sample.json', { type: 'application/json' }))
          } else if (
            control instanceof HTMLInputElement &&
            ['text', 'email', 'password', 'search', 'url'].includes(control.type)
          ) {
            await user.clear(control)
            await user.type(control, 'sample')
          } else if (control instanceof HTMLTextAreaElement) {
            await user.clear(control)
            await user.type(control, 'sample')
          } else if (control instanceof HTMLSelectElement) {
            const option = Array.from(control.options).find((item) => !item.selected && !item.disabled)
            if (option) await user.selectOptions(control, option.value)
            else await user.click(control)
          } else {
            await user.click(control)
          }

          await waitFor(() =>
            expect(
              `${document.body.innerHTML}\n${window.location.hash}`,
              `${pattern.id}/${demo.id} control ${index + 1} did not change visible or accessible state`
            ).not.toBe(before)
          )
          unmount()
          cleanup()
        }
      }
    }
  })
})
