import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'

export const ACCORDION_API_ITEMS = [
  {
    value: 'single-expansion',
    title: 'Single expansion',
    answer: 'By default, opening an item closes any other open item.'
  },
  {
    value: 'multiple-expansion',
    title: 'Multiple expansion',
    answer: 'Set multiple to true to keep more than one item open.'
  },
  {
    value: 'disabled',
    title: 'Disabled',
    answer: 'Set disabled to prevent interaction with the accordion.'
  }
]

export function AccordionApiExample() {
  return (
    <Accordion className='w-full' defaultValue={['single-expansion']}>
      {ACCORDION_API_ITEMS.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.title}</AccordionTrigger>
          <AccordionContent>
            <div className='pb-4'>{item.answer}</div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
