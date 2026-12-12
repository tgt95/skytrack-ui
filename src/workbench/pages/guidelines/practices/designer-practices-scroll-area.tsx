import {
  ScrollArea,
  ScrollAreaViewport,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb
} from '@/components/ui/scroll-area'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

function ScrollAreaPractice({ showScrollbar }: { showScrollbar: boolean }) {
  return (
    <ScrollArea className='h-24 w-full max-w-md rounded-(--radius) border border-border'>
      <ScrollAreaViewport className='h-full'>
        <ScrollAreaContent className='space-y-2 p-3 text-base leading-normal'>
          <p>Record R-1042 · Status changed</p>
          <p>Record R-1048 · Assignment updated</p>
          <p>Record R-1051 · Review completed</p>
          <p>Record R-1056 · Owner changed</p>
        </ScrollAreaContent>
      </ScrollAreaViewport>
      {showScrollbar ? (
        <ScrollAreaScrollbar orientation='vertical'>
          <ScrollAreaThumb />
        </ScrollAreaScrollbar>
      ) : null}
    </ScrollArea>
  )
}

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'scroll-area': {
    Layout: [
      {
        recommended: <ScrollAreaPractice showScrollbar />,
        discouraged: <ScrollAreaPractice showScrollbar={false} />
      }
    ]
  }
}
