import { cleanup, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { PatternsPage, renderPatternDemo, renderWithSidebar } from '@/workbench/pages/patterns/pattern-test-utils'

describe('Patterns page interaction controls', () => {
  it('shows both source groups and exposes shared-search recovery', async () => {
    const user = userEvent.setup()
    let clearSearchCount = 0
    const clearSearch = () => {
      clearSearchCount += 1
    }
    const view = renderWithSidebar(<PatternsPage query='' audience='designer' onClearSearch={clearSearch} />)
    expect(screen.queryByRole('tablist', { name: 'Filter patterns by source group' })).toBeNull()
    let navigation = screen.getByRole('navigation', { name: 'Pattern catalog navigation' })
    expect(within(navigation).getByText('Core patterns')).toBeTruthy()
    expect(within(navigation).getByText('Community patterns')).toBeTruthy()

    view.rerender(<PatternsPage query='API key' audience='designer' onClearSearch={clearSearch} />)
    expect(screen.getByText(/matching patterns/)).toBeTruthy()
    navigation = screen.getByRole('navigation', { name: 'Pattern catalog navigation' })
    expect(within(navigation).getByRole('button', { name: /Generate an API key/i })).toBeTruthy()

    view.rerender(<PatternsPage query='unmatched catalog phrase' audience='designer' onClearSearch={clearSearch} />)
    expect(screen.getByRole('heading', { name: 'No patterns match' })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(clearSearchCount).toBe(1)

    view.rerender(<PatternsPage query='' audience='designer' onClearSearch={clearSearch} />)
  })

  it('resets pending filters to the latest applied checkpoint instead of factory defaults', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('common-actions')
    const example = container.querySelector<HTMLElement>('[data-pattern-example-id="common-actions-reset"]')!
    const statusFilters = within(example).getByRole('group', { name: 'Mission status filters · pending' })

    await user.click(within(example).getByRole('button', { name: 'Reset to last applied' }))
    expect(within(statusFilters).getByRole('checkbox', { name: 'Ready' }).getAttribute('aria-checked')).toBe('true')
    expect(within(statusFilters).getByRole('checkbox', { name: 'In review' }).getAttribute('aria-checked')).toBe(
      'false'
    )
    expect(within(example).getByRole('status').textContent).toContain('last applied selection is restored')

    await user.click(within(statusFilters).getByRole('checkbox', { name: 'In review' }))
    await user.click(within(example).getByRole('button', { name: 'Apply filters' }))
    expect(within(example).getByText('ready, review · Coast')).toBeTruthy()

    await user.click(within(statusFilters).getByRole('checkbox', { name: 'Complete' }))
    await user.click(within(example).getByRole('button', { name: 'Reset to last applied' }))
    expect(within(statusFilters).getByRole('checkbox', { name: 'In review' }).getAttribute('aria-checked')).toBe('true')
    expect(within(statusFilters).getByRole('checkbox', { name: 'Complete' }).getAttribute('aria-checked')).toBe('false')
    expect(within(example).getByText('ready, review · Coast')).toBeTruthy()
  })

  it('keeps Search results local and supports type-ahead keyboard selection and dismissal', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('search')
    const findExample = container.querySelector<HTMLElement>('[data-pattern-example-id="search-find-and-narrow"]')
    const recoveryExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="search-result-count-recovery"]'
    )
    const previewExample = container.querySelector<HTMLElement>('[data-pattern-example-id="search-preview-type-ahead"]')

    await user.type(within(findExample as HTMLElement).getByLabelText('Search missions'), 'North coast')
    expect(within(findExample as HTMLElement).getByText('1 mission match')).toBeTruthy()
    expect(within(findExample as HTMLElement).getByText('North coast survey')).toBeTruthy()
    expect(within(recoveryExample as HTMLElement).getByText('4 missions found in this example.')).toBeTruthy()

    await user.type(within(recoveryExample as HTMLElement).getByLabelText('Search the sample catalog'), 'moon')
    expect(within(recoveryExample as HTMLElement).getByRole('status').textContent).toContain('No missions found')
    await user.click(within(recoveryExample as HTMLElement).getByRole('button', { name: 'Clear search' }))
    expect(within(recoveryExample as HTMLElement).getByText('4 missions found in this example.')).toBeTruthy()

    const previewInput = within(previewExample as HTMLElement).getByLabelText('Find a mission preview')
    await user.type(previewInput, 'Run')
    expect(within(previewExample as HTMLElement).getByRole('listbox', { name: 'Mission suggestions' })).toBeTruthy()
    await user.keyboard('{ArrowDown}{Enter}')
    expect(previewInput).toHaveProperty('value', 'Runway inspection')
    expect(within(previewExample as HTMLElement).queryByRole('listbox')).toBeNull()

    await user.clear(previewInput)
    await user.type(previewInput, 'Coast')
    expect(within(previewExample as HTMLElement).getByRole('listbox')).toBeTruthy()
    await user.keyboard('{Escape}')
    expect(within(previewExample as HTMLElement).queryByRole('listbox')).toBeNull()
  })

  it('keeps Global Header destinations local and type-ahead focus on visible suggestions', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('global-header')
    const headerExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="global-header-with-local-nav"]'
    )

    expect(within(headerExample as HTMLElement).getByRole('link', { name: 'Skip to main content' })).toHaveProperty(
      'hash',
      '#global-header-main-content'
    )
    await user.click(within(headerExample as HTMLElement).getByRole('button', { name: 'Utilities' }))
    expect(await screen.findByRole('menuitem', { name: 'Notifications · 2' })).toBeTruthy()
    expect(screen.getByRole('menuitem', { name: 'System settings' })).toBeTruthy()
    expect(screen.queryByRole('menuitem', { name: 'Switch product' })).toBeNull()
    await user.click(within(headerExample as HTMLElement).getByRole('button', { name: 'Switch product' }))
    expect(within(headerExample as HTMLElement).getByText(/Product switcher opened/)).toBeTruthy()

    const schemeExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="global-header-organize-destinations"]'
    )!
    for (const name of ['Most recent', 'Customized', 'Audience', 'Alphabetical', 'Product domains']) {
      expect(within(schemeExample).getByRole('button', { name })).toBeTruthy()
    }
    await user.click(within(schemeExample).getByRole('button', { name: 'Audience' }))
    expect(within(schemeExample).getByRole('navigation', { name: 'Audience navigation preview' })).toBeTruthy()
    expect(within(schemeExample).getByText(/growing user-created mission lists in a drill-down view/)).toBeTruthy()
    await user.click(within(schemeExample).getByRole('button', { name: 'Dispatcher tools' }))
    expect(within(schemeExample).getByRole('status').textContent).toContain(
      'Opened Dispatcher tools in the audience preview'
    )

    const currentHash = window.location.hash
    await user.click(within(headerExample as HTMLElement).getByRole('link', { name: 'Workspace' }))
    expect(window.location.hash).toBe(currentHash)
    expect(within(headerExample as HTMLElement).getByText(/Opened the local workspace overview preview/)).toBeTruthy()

    cleanup()
    const { container: searchContainer } = renderPatternDemo('search')
    const previewExample = searchContainer.querySelector<HTMLElement>(
      '[data-pattern-example-id="search-preview-type-ahead"]'
    )
    const previewInput = within(previewExample as HTMLElement).getByLabelText('Find a mission preview')
    await user.type(previewInput, 'a')
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}')
    const activeOptionId = previewInput.getAttribute('aria-activedescendant')
    expect(activeOptionId).toBeTruthy()
    expect(previewExample?.querySelector(`#${activeOptionId}`)).toBeTruthy()
  })

  it('keeps Text Toolbar actions and find results inside their own examples', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('text-toolbars')
    const formatExample = container.querySelector<HTMLElement>('[data-pattern-example-id="text-toolbars-format-draft"]')
    const findExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="text-toolbars-find-in-context"]'
    )

    await user.click(within(formatExample as HTMLElement).getByRole('button', { name: 'Text style' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Heading' }))
    expect(
      within(formatExample as HTMLElement).getByRole('region', { name: 'Formatted draft preview' }).className
    ).toContain('text-xl')
    expect(within(findExample as HTMLElement).getByRole('alert').textContent).toContain('Experimental example')

    await user.type(within(findExample as HTMLElement).getByLabelText('Find text in draft'), 'survey')
    const preview = within(findExample as HTMLElement).getByRole('region', { name: 'Edited draft preview' })
    expect(within(findExample as HTMLElement).getByRole('status').textContent).toContain('1 match in this draft')
    expect(within(preview).getByText('survey').tagName).toBe('MARK')
    await user.click(within(findExample as HTMLElement).getByRole('button', { name: 'Clear find text' }))
    expect(preview.querySelector('mark')).toBeNull()
  })

  it('keeps Filtering outputs local and distinguishes pending, applied, and reset states', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('filtering')
    const singleExample = container.querySelector<HTMLElement>('[data-pattern-example-id="filtering-single-status"]')
    const multiExample = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="filtering-combine-categories"]'
    )

    expect(
      within(multiExample as HTMLElement)
        .getByRole('button', { name: 'Clear selections' })
        .hasAttribute('disabled')
    ).toBe(true)
    expect(
      within(multiExample as HTMLElement)
        .getByRole('button', { name: 'Reset all filters' })
        .hasAttribute('disabled')
    ).toBe(true)

    await user.click(within(singleExample as HTMLElement).getByRole('radio', { name: 'Ready' }))
    expect(within(singleExample as HTMLElement).getByRole('status').textContent).toContain('2 missions shown for ready')
    expect(within(multiExample as HTMLElement).getByRole('status').textContent).toContain('4 missions shown')

    await user.click(within(multiExample as HTMLElement).getByRole('button', { name: 'Batch' }))
    await user.click(within(multiExample as HTMLElement).getByRole('checkbox', { name: 'Planning' }))
    expect(
      within(multiExample as HTMLElement)
        .getByRole('button', { name: 'Clear selections' })
        .hasAttribute('disabled')
    ).toBe(false)
    expect(within(multiExample as HTMLElement).getByRole('status').textContent).toContain('4 missions shown')
    expect(within(multiExample as HTMLElement).getByRole('status').textContent).toContain('1 pending selection')
    await user.click(within(multiExample as HTMLElement).getByRole('button', { name: 'Apply filters' }))
    expect(within(multiExample as HTMLElement).getByRole('status').textContent).toContain('2 missions shown')
    expect(within(multiExample as HTMLElement).getByText('North coast survey')).toBeTruthy()
    expect(within(multiExample as HTMLElement).queryByText('Runway inspection')).toBeNull()
    expect(within(singleExample as HTMLElement).getByText('River mapping')).toBeTruthy()
    expect(within(singleExample as HTMLElement).queryByText('Runway inspection')).toBeNull()

    await user.click(within(multiExample as HTMLElement).getByRole('button', { name: 'Clear selections' }))
    expect(within(multiExample as HTMLElement).getByRole('status').textContent).toContain('2 missions shown')
    expect(within(multiExample as HTMLElement).getByRole('status').textContent).toContain('0 pending selection')
    await user.click(within(multiExample as HTMLElement).getByRole('button', { name: 'Reset all filters' }))
    expect(within(multiExample as HTMLElement).getByRole('status').textContent).toContain('4 missions shown')
  })

  it('clears a defaulted single-choice filter back to its defined value', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('common-actions')
    const example = container.querySelector<HTMLElement>('[data-pattern-example-id="common-actions-clear"]')!
    const status = within(example).getByRole('status')
    const clearToDefault = within(example).getByRole('button', { name: 'Clear to default' })
    expect(clearToDefault.hasAttribute('disabled')).toBe(true)

    const statusChoices = within(example).getAllByRole('radio')
    await user.click(statusChoices[2])
    expect(status.textContent).toBe('Status filter: Complete.')
    expect(clearToDefault.hasAttribute('disabled')).toBe(false)
    await user.click(clearToDefault)
    expect(status.textContent).toBe('Status filter: Ready.')
  })

  it('stages disclosure filter choices until Apply and shows the updated list in that example', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('disclosures')
    const example = container.querySelector<HTMLElement>(
      '[data-pattern-example-id="disclosures-settings-filter-menu"]'
    ) as HTMLElement

    expect(within(example).getByRole('status').textContent).toContain('2 missions match: Planning')
    expect(within(example).getByRole('list', { name: 'Filtered sample missions' }).textContent).toContain(
      'North coast survey'
    )
    await user.click(within(example).getByRole('button', { name: /Mission filters/ }))
    await user.click(await screen.findByRole('checkbox', { name: 'Review' }))
    expect(within(example).getByRole('status').textContent).toContain('2 missions match: Planning')
    await user.click(screen.getByRole('button', { name: 'Apply filters' }))
    expect(within(example).getByRole('status').textContent).toContain('3 missions match: Planning, Review')
    expect(within(example).getByRole('list', { name: 'Filtered sample missions' }).textContent).toContain(
      'Runway inspection'
    )

    await user.click(await screen.findByRole('button', { name: 'Reset' }))
    expect(within(example).getByRole('status').textContent).toContain('Showing all 4 sample missions')
    expect(within(example).getByRole('list', { name: 'Filtered sample missions' }).textContent).toContain(
      'Solar array scan'
    )
  })

  it('carries selected API-key access and retrieval choices into the result', async () => {
    const user = userEvent.setup()
    const { container } = renderPatternDemo('community-api-key')
    const example = container.querySelector<HTMLElement>('[data-pattern-example-id="api-key-create-and-manage"]')!

    await user.click(within(example).getByRole('button', { name: 'Configure API key' }))
    const configuration = await screen.findByRole('dialog', { name: 'Configure API key' })
    const restricted = within(configuration).getByRole('radio', { name: /Restricted access/ })
    await user.click(restricted)
    expect(restricted.getAttribute('aria-checked')).toBe('true')

    const availableInProduct = within(configuration).getByRole('radio', { name: 'Available again in this product' })
    const availableOnAnotherPlatform = within(configuration).getByRole('radio', {
      name: 'Available from another platform'
    })
    await user.click(availableOnAnotherPlatform)
    expect(availableOnAnotherPlatform.getAttribute('aria-checked')).toBe('true')
    expect(
      within(configuration).getByText('Link to instructions for retrieving the key on the separate platform.')
    ).toBeTruthy()

    await user.click(availableInProduct)
    expect(availableInProduct.getAttribute('aria-checked')).toBe('true')
    expect(
      within(configuration).getByText('Tell users where to return in the product to retrieve this key.')
    ).toBeTruthy()
    expect(within(configuration).queryByRole('alert')).toBeNull()

    await user.click(within(configuration).getByRole('button', { name: 'Generate key' }))
    const result = await screen.findByRole('dialog', { name: 'API key result preview' })
    expect(within(result).getByText(/Restricted · Missions read-only/)).toBeTruthy()
    expect(within(result).queryByRole('button', { name: 'Preview JSON download' })).toBeNull()

    const keyValue = within(result).getByText('sk_demo_7f3a••••••••••••9b2c')
    await user.click(within(result).getByRole('button', { name: 'Reveal key' }))
    expect(within(result).getByText('sk_demo_7f3a9d41b820c67f9b2c')).toBeTruthy()
    await user.click(within(result).getByRole('button', { name: 'Hide key' }))
    expect(keyValue).toBeTruthy()
  })
})
