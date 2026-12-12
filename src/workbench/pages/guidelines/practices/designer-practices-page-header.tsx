import { PageHeader } from '@/components/ui/page-header'
import { Button } from '@/components/ui/button'
import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  'page-header': {
    Layout: [
      {
        recommended: (
          <div className='w-full overflow-hidden rounded-(--radius) border border-border bg-card'>
            <PageHeader
              title='Project overview'
              breadcrumbs={
                <nav aria-label='Breadcrumb' className='flex gap-1 text-muted-foreground'>
                  <a href='#'>Projects</a>
                  <span aria-hidden='true'>/</span>
                  <span aria-current='page'>Project overview</span>
                </nav>
              }
              toolbar={
                <div className='flex gap-1.5'>
                  <Button variant='outline' size='default'>
                    Edit route
                  </Button>
                  <Button variant='default' size='default'>
                    Open project
                  </Button>
                </div>
              }
            />
          </div>
        ),
        discouraged: (
          <div className='w-full overflow-hidden rounded-(--radius) border border-border bg-card'>
            <PageHeader
              title='Project overview'
              toolbar={
                <div className='flex gap-1.5'>
                  <Button variant='default' size='default'>
                    Edit
                  </Button>
                  <Button variant='default' size='default'>
                    Delete
                  </Button>
                  <Button variant='default' size='default'>
                    Launch
                  </Button>
                </div>
              }
            />
          </div>
        )
      }
    ]
  }
}
