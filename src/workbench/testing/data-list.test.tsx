import * as React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DataList, DataListItem, DataListLabel, DataListValue } from '@/components/ui/data-list'

describe('DataList', () => {
  it('renders a definition list with valid item grouping and native attributes', () => {
    const { container } = render(
      <DataList aria-label='Record metadata' id='metadata'>
        <DataListItem data-testid='item'>
          <DataListLabel>Name</DataListLabel>
          <DataListValue>Survey 12</DataListValue>
        </DataListItem>
      </DataList>
    )

    const list = container.querySelector('dl')
    if (!list) throw new Error('DataList root was not rendered')
    const item = screen.getByTestId('item')
    expect(list.tagName).toBe('DL')
    expect(list.getAttribute('id')).toBe('metadata')
    expect(item.tagName).toBe('DIV')
    expect(item.children[0]?.tagName).toBe('DT')
    expect(item.children[1]?.tagName).toBe('DD')
    expect(item.getAttribute('data-slot')).toBe('data-list-item')
    expect(item.children[0]?.getAttribute('data-slot')).toBe('data-list-label')
    expect(item.children[1]?.getAttribute('data-slot')).toBe('data-list-value')
  })

  it('forwards native element refs and preserves an empty value without child wrappers', () => {
    const listRef = React.createRef<HTMLDListElement>()
    const itemRef = React.createRef<HTMLDivElement>()
    const labelRef = React.createRef<HTMLElement>()
    const valueRef = React.createRef<HTMLElement>()
    const { container } = render(
      <DataList ref={listRef}>
        <DataListItem ref={itemRef}>
          <DataListLabel ref={labelRef}>Empty</DataListLabel>
          <DataListValue ref={valueRef} />
        </DataListItem>
      </DataList>
    )

    expect(listRef.current?.tagName).toBe('DL')
    expect(itemRef.current?.tagName).toBe('DIV')
    expect(labelRef.current?.tagName).toBe('DT')
    expect(valueRef.current?.tagName).toBe('DD')
    expect(container.querySelector('dd')).not.toBeNull()
    expect(container.querySelector('dd')?.childNodes).toHaveLength(0)
  })

  it('renders block main children directly when no leading or trailing slots are used', () => {
    const { container } = render(
      <DataList>
        <DataListItem>
          <DataListLabel>
            <p>Plain label main</p>
          </DataListLabel>
          <DataListValue>
            <div>Plain value main</div>
          </DataListValue>
        </DataListItem>
      </DataList>
    )

    const label = container.querySelector('dt')
    const value = container.querySelector('dd')
    expect(label?.firstElementChild?.tagName).toBe('P')
    expect(label?.firstElementChild?.hasAttribute('data-slot')).toBe(false)
    expect(value?.firstElementChild?.tagName).toBe('DIV')
    expect(value?.firstElementChild?.hasAttribute('data-slot')).toBe(false)
  })

  it('exposes the frozen visual axes as data attributes', () => {
    render(
      <DataList size='lg' orientation='vertical' labelWidth='12rem'>
        <DataListItem align='baseline'>
          <DataListLabel>Identifier</DataListLabel>
          <DataListValue>SK-012</DataListValue>
        </DataListItem>
      </DataList>
    )

    const list = screen.getByText('Identifier').closest('dl')
    expect(list?.getAttribute('data-size')).toBe('lg')
    expect(list?.getAttribute('data-orientation')).toBe('vertical')
    expect(screen.getByText('Identifier').closest('[data-slot="data-list-item"]')?.getAttribute('data-align')).toBe(
      'baseline'
    )
  })

  it('accepts block-flow JSX in all slots and main content with stable slot markers', () => {
    render(
      <DataList>
        <DataListItem>
          <DataListLabel leading={<div>label-leading</div>} trailing={<p>label-trailing</p>}>
            <section>label-main</section>
          </DataListLabel>
          <DataListValue
            leading={<div>value-leading</div>}
            trailing={<p>value-trailing</p>}
            description={<section>value-description</section>}
          >
            <article>value-main</article>
          </DataListValue>
        </DataListItem>
      </DataList>
    )

    const label = screen.getByText('label-main').closest('dt')
    const value = screen.getByText('value-main').closest('dd')
    expect(label?.textContent).toBe('label-leadinglabel-mainlabel-trailing')
    expect(value?.textContent).toBe('value-leadingvalue-mainvalue-trailingvalue-description')
    expect(label?.querySelector('[data-slot="data-list-leading"] > div')?.tagName).toBe('DIV')
    expect(label?.querySelector('[data-slot="data-list-main"] > section')?.tagName).toBe('SECTION')
    expect(label?.querySelector('[data-slot="data-list-trailing"] > p')?.tagName).toBe('P')
    expect(value?.querySelector('[data-slot="data-list-leading"] > div')?.tagName).toBe('DIV')
    expect(value?.querySelector('[data-slot="data-list-main"] > article')?.tagName).toBe('ARTICLE')
    expect(value?.querySelector('[data-slot="data-list-trailing"] > p')?.tagName).toBe('P')
    expect(value?.querySelector('[data-slot="data-list-description"] > section')?.tagName).toBe('SECTION')
    expect(value?.lastElementChild?.getAttribute('data-slot')).toBe('data-list-description')
    expect(value?.lastElementChild?.className).toContain('text-muted-foreground')
  })

  it('assigns the exact label and value typography matrix for size and orientation', () => {
    const cases = [
      ['sm', 'vertical', '12px', '14px'],
      ['default', 'vertical', '14px', '16px'],
      ['lg', 'vertical', '16px', '18px'],
      ['sm', 'horizontal', '14px', '14px'],
      ['default', 'horizontal', '16px', '16px'],
      ['lg', 'horizontal', '18px', '18px']
    ] as const

    for (const [size, orientation, labelSize, valueSize] of cases) {
      const { container, unmount } = render(
        <DataList size={size} orientation={orientation}>
          <DataListItem>
            <DataListLabel>Label</DataListLabel>
            <DataListValue>Value</DataListValue>
          </DataListItem>
        </DataList>
      )
      const root = container.querySelector('dl')
      expect(root?.style.getPropertyValue('--data-list-label-font-size')).toBe(labelSize)
      expect(root?.style.getPropertyValue('--data-list-value-font-size')).toBe(valueSize)
      unmount()
    }
  })
})
