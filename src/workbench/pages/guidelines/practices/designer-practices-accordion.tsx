import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  accordion: {
    Behavior: [
      {
        recommended: (
          <Accordion className='w-full max-w-md' multiple defaultValue={['activity', 'preferences']}>
            <AccordionItem value='activity'>
              <AccordionTrigger>Activity</AccordionTrigger>
              <AccordionContent className='text-muted-foreground pb-3'>Sync paused</AccordionContent>
            </AccordionItem>
            <AccordionItem value='preferences'>
              <AccordionTrigger>Settings</AccordionTrigger>
              <AccordionContent className='text-muted-foreground pb-3'>Settings updated</AccordionContent>
            </AccordionItem>
          </Accordion>
        ),
        discouraged: (
          <Accordion className='w-full max-w-md' defaultValue={['activity']}>
            <AccordionItem value='activity'>
              <AccordionTrigger>Activity</AccordionTrigger>
              <AccordionContent className='text-muted-foreground pb-3'>Sync paused</AccordionContent>
            </AccordionItem>
            <AccordionItem value='preferences'>
              <AccordionTrigger>Settings</AccordionTrigger>
              <AccordionContent className='text-muted-foreground pb-3'>Settings updated</AccordionContent>
            </AccordionItem>
          </Accordion>
        )
      }
    ]
  }
}
