import { Tabs, TabsList, TabsTab, TabsPanel } from '@/components/ui/tabs'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  tabs: {
    Layout: [
      {
        recommended: (
          <Tabs defaultValue='details' className='w-full max-w-md'>
            <TabsList variant='line'>
              <TabsTab value='details'>Locations</TabsTab>
              <TabsTab value='activity'>Activity</TabsTab>
            </TabsList>
            <TabsPanel value='details' className='pt-3 text-muted-foreground'>
              12 items shown.
            </TabsPanel>
            <TabsPanel value='activity' className='pt-3 text-muted-foreground'>
              Recent activity logged.
            </TabsPanel>
          </Tabs>
        ),
        discouraged: (
          <Tabs defaultValue='activity' className='w-full max-w-md'>
            <TabsList variant='line'>
              <TabsTab value='activity'>Activity</TabsTab>
              <TabsTab value='files'>Files</TabsTab>
            </TabsList>
            <TabsPanel value='activity' className='pt-3'>
              <Tabs defaultValue='recent'>
                <TabsList variant='line'>
                  <TabsTab value='recent'>Recent</TabsTab>
                  <TabsTab value='archived'>Archived</TabsTab>
                </TabsList>
                <TabsPanel value='recent' className='pt-2 text-muted-foreground'>
                  Recent activity
                </TabsPanel>
              </Tabs>
            </TabsPanel>
          </Tabs>
        )
      }
    ]
  }
}
