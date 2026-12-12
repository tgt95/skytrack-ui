import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@/components/ui/collapsible'
import { MarkdownRenderer } from '@/workbench/shared/guidelines/markdown-renderer'
import { designerGuidelinesBySlug } from '@/workbench/shared/guidelines'
import { getSheetGuidance } from './sheet-guidance'
import { sheetAnatomyByComponent } from './sheet-anatomy'

export function SheetDesignReview({ componentId }: { componentId: string }) {
  const guidance = getSheetGuidance(designerGuidelinesBySlug[componentId])
  const anatomy = sheetAnatomyByComponent[componentId] ?? []

  if (!guidance && anatomy.length === 0) return null

  return (
    <section aria-label='Design review details' className='flex min-w-0 flex-col gap-2'>
      {guidance ? (
        <Collapsible className='w-full'>
          <CollapsibleTrigger className='flex min-h-10 w-full items-center justify-between rounded-(--radius) border border-border bg-background px-3 text-left text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'>
            Designer guidance
          </CollapsibleTrigger>
          <CollapsiblePanel className='w-full'>
            <div className='space-y-4 border-x border-b border-border p-3'>
              {guidance.usage.length > 0 ? (
                <div>
                  <h4 className='h4 mb-2'>When to use</h4>
                  <MarkdownRenderer blocks={guidance.usage} />
                </div>
              ) : null}
              {guidance.practices.map((table, index) => (
                <div key={`practice-${index}`}>
                  <h4 className='h4 mb-2'>Do and Don’t</h4>
                  <MarkdownRenderer blocks={[table]} />
                </div>
              ))}
            </div>
          </CollapsiblePanel>
        </Collapsible>
      ) : null}

      {anatomy.length > 0 ? (
        <Collapsible className='w-full'>
          <CollapsibleTrigger className='flex min-h-10 w-full items-center justify-between rounded-(--radius) border border-border bg-background px-3 text-left text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'>
            Component anatomy
          </CollapsibleTrigger>
          <CollapsiblePanel className='w-full'>
            <div className='overflow-x-auto rounded-(--radius) border border-border'>
              <table className='w-full border-collapse text-left text-sm'>
                <thead className='border-b border-border bg-muted/60'>
                  <tr>
                    <th scope='col' className='p-2.5 font-medium text-foreground'>
                      Fact
                    </th>
                    <th scope='col' className='p-2.5 font-medium text-foreground'>
                      Source classes
                    </th>
                    <th scope='col' className='p-2.5 font-medium text-foreground'>
                      Source
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {anatomy.map((fact) => (
                    <tr key={fact.label} className='border-b border-border/40 last:border-b-0'>
                      <th scope='row' className='p-2.5 align-top font-medium text-foreground'>
                        {fact.label}
                      </th>
                      <td className='p-2.5 align-top text-muted-foreground'>
                        <code>{fact.value}</code>
                      </td>
                      <td className='p-2.5 align-top text-muted-foreground'>
                        {fact.source.map((source) => (
                          <code key={source} className='block whitespace-nowrap text-xs'>
                            {source}
                          </code>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsiblePanel>
        </Collapsible>
      ) : null}
    </section>
  )
}
