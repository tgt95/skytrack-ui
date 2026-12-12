import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import * as React from 'react'
import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxPositioner,
  ComboboxPortal,
  ComboboxValue
} from '@/components/ui/combobox'
import { FieldRoot, FieldLabel } from '@/components/ui/field'

function MultiSelectComboboxExample({ closeAfterSelection }: { closeAfterSelection: boolean }) {
  const [open, setOpen] = React.useState(!closeAfterSelection)
  const [selected, setSelected] = React.useState<string[]>(
    closeAfterSelection ? ['Member 01'] : ['Member 01', 'Member 02']
  )

  return (
    <FieldRoot className='w-full max-w-md'>
      <FieldLabel>Team members</FieldLabel>
      <Combobox<string, true>
        items={teamMemberItems}
        multiple
        value={selected}
        open={open}
        onOpenChange={setOpen}
        onValueChange={(nextValue) => {
          setSelected(nextValue)
          if (closeAfterSelection) setOpen(false)
        }}
      >
        <ComboboxInputGroup shape='chips'>
          <ComboboxValue>
            {(value: string[]) => (
              <ComboboxChips aria-label={value.length > 0 ? 'Selected team members' : undefined}>
                {value.map((member) => (
                  <ComboboxChip key={member} aria-label={member}>
                    {member}
                    <ComboboxChipRemove aria-label={`Remove ${member}`} />
                  </ComboboxChip>
                ))}
                <ComboboxInput placeholder={value.length > 0 ? 'Add another member' : 'Select members'} />
              </ComboboxChips>
            )}
          </ComboboxValue>
        </ComboboxInputGroup>
        <ComboboxPortal>
          <ComboboxPositioner side='bottom' align='start' sideOffset={4}>
            <ComboboxPopup>
              <ComboboxEmpty>No team members found.</ComboboxEmpty>
              <ComboboxList>
                {(member: string) => (
                  <ComboboxItem key={member} value={member}>
                    <ComboboxItemIndicator />
                    <span className='col-start-2'>{member}</span>
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxPopup>
          </ComboboxPositioner>
        </ComboboxPortal>
      </Combobox>
    </FieldRoot>
  )
}

const teamMemberItems = ['Member 01', 'Member 02', 'Member 03', 'Member 04']

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  combobox: {
    Behavior: [
      {
        recommended: <MultiSelectComboboxExample closeAfterSelection={false} />,
        discouraged: <MultiSelectComboboxExample closeAfterSelection />
      }
    ]
  }
}
