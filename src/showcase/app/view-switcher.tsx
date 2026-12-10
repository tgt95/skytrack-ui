import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Toggle } from '@/components/ui/toggle'
import { TOP_LEVEL_VIEWS, VIEWS, type View } from './registry'

const VIEW_ITEMS = VIEWS.filter(([value]) => value !== 'sheet' && value !== 'showcase').map(([value, label]) => ({
  value,
  label
}))

const primaryViewFor = (view: View): View => (view === 'sheet' ? 'tools' : view === 'showcase' ? 'home' : view)

/**
 * Switches the showcase view. The view labels plus the search field and audience tabs do not fit
 * a 390 px header, so below `sm` the same options collapse into a select that always shows the
 * current view instead of a 72 px window onto the toggle row.
 */
export function ViewSwitcher({ view, onSelect }: { view: View; onSelect: (view: View) => void }) {
  return (
    <>
      <nav
        aria-label='Primary navigation'
        className='hidden min-w-0 shrink-0 items-center gap-1 sm:flex sm:w-full sm:flex-1'
      >
        {TOP_LEVEL_VIEWS.map(([id, label]) => (
          <Toggle key={id} size='default' pressed={view === id} onPressedChange={(pressed) => pressed && onSelect(id)}>
            {label}
          </Toggle>
        ))}
      </nav>
      <Select items={VIEW_ITEMS} value={primaryViewFor(view)} onValueChange={(next) => onSelect(next as View)}>
        <SelectTrigger size='default' className='w-auto shrink-0 sm:hidden' aria-label='Showcase view'>
          <SelectValue>
            {() => (
              <span>{VIEW_ITEMS.find((item) => item.value === primaryViewFor(view))?.label}</span>
            )}
          </SelectValue>
          <SelectIcon />
        </SelectTrigger>
        <SelectPortal>
          <SelectPositioner side='bottom' align='start' sideOffset={4} alignItemWithTrigger={false}>
            <SelectPopup>
              <SelectList>
                {VIEW_ITEMS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    <SelectItemIndicator />
                    <SelectItemText>{item.label}</SelectItemText>
                  </SelectItem>
                ))}
              </SelectList>
            </SelectPopup>
          </SelectPositioner>
        </SelectPortal>
      </Select>
    </>
  )
}
