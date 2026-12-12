import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList
} from '@/components/ui/autocomplete'
import { FieldRoot, FieldLabel } from '@/components/ui/field'

function AutocompleteLayoutExample({ grouped }: { grouped: boolean }) {
  const input = <AutocompleteInput aria-label='Search records' placeholder='Search records' />

  return (
    <FieldRoot className='w-full max-w-md'>
      <FieldLabel>Search records</FieldLabel>
      {grouped ? (
        <Autocomplete
          items={autocompleteResultGroups}
          itemToStringValue={(item: AutocompleteResult) => item.label}
          inline
          open
        >
          {input}
          <AutocompleteList>
            {(group: AutocompleteResultGroup) => (
              <AutocompleteGroup key={group.value} items={group.items}>
                <AutocompleteGroupLabel>{group.value}</AutocompleteGroupLabel>
                <AutocompleteCollection>
                  {(item: AutocompleteResult) => (
                    <AutocompleteItem key={item.id} value={item}>
                      {item.label}
                    </AutocompleteItem>
                  )}
                </AutocompleteCollection>
              </AutocompleteGroup>
            )}
          </AutocompleteList>
        </Autocomplete>
      ) : (
        <Autocomplete
          items={autocompleteFlatResults}
          itemToStringValue={(item: AutocompleteResult) => item.label}
          inline
          open
        >
          {input}
          <AutocompleteList>
            {(item: AutocompleteResult) => (
              <AutocompleteItem key={item.id} value={item}>
                {item.label}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </Autocomplete>
      )}
    </FieldRoot>
  )
}

interface AutocompleteResult {
  id: string
  label: string
}

interface AutocompleteResultGroup {
  [key: string]: unknown
  value: string
  items: AutocompleteResult[]
}

const autocompleteResultGroups: AutocompleteResultGroup[] = [
  {
    value: 'Assets',
    items: [
      { id: 'asset-01', label: 'Asset 01 · In progress' },
      { id: 'asset-02', label: 'Asset 02 · Ready' }
    ]
  },
  {
    value: 'Locations',
    items: [
      { id: 'location-01', label: 'Location 01' },
      { id: 'location-02', label: 'Location 02' }
    ]
  }
]

const autocompleteFlatResults = autocompleteResultGroups.flatMap((group) => group.items)

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  autocomplete: {
    Layout: [
      {
        recommended: <AutocompleteLayoutExample grouped />,
        discouraged: <AutocompleteLayoutExample grouped={false} />
      }
    ]
  }
}
