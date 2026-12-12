import { Button } from '@/components/ui/button'
import { FieldRoot } from '@/components/ui/field'
import {
  Select,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectTrigger,
  SelectValue,
  SelectIcon
} from '@/components/ui/select'
import { UseCaseSection } from '@/workbench/pages/patterns/demos/shared'
import type { CommonActionsDemoProps } from '@/workbench/pages/patterns/demos/common-actions/types'

type Props = Pick<
  CommonActionsDemoProps,
  | 'availablePlans'
  | 'items'
  | 'setItems'
  | 'selectedPlanToAdd'
  | 'setSelectedPlanToAdd'
  | 'addImportance'
  | 'setAddImportance'
>

export function CommonActionsAdd({
  availablePlans,
  items,
  setItems,
  selectedPlanToAdd,
  setSelectedPlanToAdd,
  addImportance,
  setAddImportance
}: Props) {
  return (
    <>
      <UseCaseSection
        title='Add'
        scenario='A coordinator adds an existing mission to a shared review collection; the mission itself is unchanged.'
      >
        <div className='grid w-full gap-4 sm:grid-cols-2'>
          <section className='flex min-w-0 flex-wrap items-end gap-2' aria-labelledby='available-missions-title'>
            <div className='w-full space-y-2'>
              <p className='text-sm font-medium'>How important is Add on this page?</p>
              <div className='flex flex-wrap gap-2' role='group' aria-label='Add action importance'>
                <Button
                  size='sm'
                  variant={addImportance === 'primary' ? 'secondary' : 'outline'}
                  aria-pressed={addImportance === 'primary'}
                  onClick={() => setAddImportance('primary')}
                >
                  Main task
                </Button>
                <Button
                  size='sm'
                  variant={addImportance === 'secondary' ? 'secondary' : 'outline'}
                  aria-pressed={addImportance === 'secondary'}
                  onClick={() => setAddImportance('secondary')}
                >
                  Secondary task
                </Button>
              </div>
              <p className='text-sm text-muted-foreground'>
                {addImportance === 'primary'
                  ? 'When adding is the main page task, give it the single primary button; keep other actions secondary.'
                  : 'When adding is secondary here, lower its emphasis so the page’s main action stays clearest.'}
              </p>
            </div>
            <FieldRoot className='min-w-48 flex-1'>
              <h5 id='available-missions-title' className='text-sm font-medium'>
                Add an existing mission
              </h5>
              <Select<string>
                items={availablePlans}
                value={selectedPlanToAdd}
                onValueChange={(value) => value && setSelectedPlanToAdd(value)}
              >
                <SelectLabel>Choose a mission</SelectLabel>
                <SelectTrigger className='w-full'>
                  <SelectValue />
                  <SelectIcon />
                </SelectTrigger>
                <SelectPortal>
                  <SelectPositioner side='bottom' align='start' sideOffset={4}>
                    <SelectPopup>
                      <SelectList>
                        {availablePlans.map((plan) => (
                          <SelectItem key={plan.value} value={plan.value}>
                            <SelectItemIndicator />
                            <SelectItemText>{plan.label}</SelectItemText>
                          </SelectItem>
                        ))}
                      </SelectList>
                    </SelectPopup>
                  </SelectPositioner>
                </SelectPortal>
              </Select>
            </FieldRoot>
            <Button
              variant={addImportance === 'primary' ? 'default' : 'outline'}
              disabled={items.includes(selectedPlanToAdd)}
              onClick={() => setItems((current) => [...current, selectedPlanToAdd])}
            >
              {items.includes(selectedPlanToAdd) ? 'Already added' : 'Add mission'}
            </Button>
          </section>
          <section className='space-y-2' aria-labelledby='review-collection-title'>
            <h5 id='review-collection-title' className='font-medium'>
              Team review collection
            </h5>
            <ul className='list-disc ps-5 text-muted-foreground'>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className='text-sm text-muted-foreground'>
              Adding links an existing mission here; it does not create a new one.
            </p>
          </section>
        </div>
      </UseCaseSection>
    </>
  )
}
