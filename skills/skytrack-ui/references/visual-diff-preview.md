# Visual Side-by-Side Diff Preview (`Before | After` + `<PreviewCard>`)

Use this presentation pattern whenever auditing tokens, surfaces, states, or component styling and presenting proposed UI changes for Owner review **before** patching canonical component files.

## Structure

1. **Isolated route / preview entry**
   - Mount behind a temporary query route (e.g. `?preview=audit`) or dedicated review page so normal navigation and tests remain untouched.
   - Include a sticky header with:
     - Back navigation
     - Group filter tabs (`Tabs variant="filled" size="sm"`) when reviewing multiple categories
     - Direct **Light / Dark** toggle synced with `.dark` on `document.documentElement`

2. **Progress banner (on multi-round reviews)**
   - Show one concise `bg-success-subtle` summary strip listing already-approved/patched IDs so the reviewer focuses only on remaining open items.

3. **2-column `CompareCard` per item**
   - Header (`bg-card-nested`): item ID badge, short title, exact `file:line` badge, and 1-line summary of the delta.
   - Body (`grid-cols-1 lg:grid-cols-2 divide-border`):
     - **Left (`BEFORE`)**: Render the exact current component/styling. Wrap each defective region or element in an `<ErrorSpot>` hotspot built from `skytrack-ui`'s `PreviewCard` (`PreviewCardTrigger render={<div ... />}`, `PreviewCardPortal`, `PreviewCardPositioner`, `PreviewCardPopup`, `PreviewCardArrow`).
       - Style the trigger wrapper with a dashed error ring (`ring-1 ring-dashed ring-destructive/60 ring-offset-2 ring-offset-card hover:ring-2 hover:ring-destructive cursor-help`) so inspectable hotspots are obvious without cluttering the control.
       - Inside `PreviewCardPopup`: show the defect label (`Badge status="error" variant="subtle"`), `file:line`, root cause, and exact token/class fix.
     - **Right (`AFTER`)**: Render the live component with the proposed override classes or alternative treatment so pixels can be compared 1:1 in both Light and Dark modes.

## Cleanup

Remove the temporary preview route and file once all approved fixes are patched into `src/components/ui/` (unless explicitly kept as permanent documentation).
