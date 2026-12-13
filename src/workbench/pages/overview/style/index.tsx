import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardHeader, CardHeading, CardTitle } from '@/components/ui/card'

import {
  PreviewStyle0,
  PreviewStyle1,
  PreviewStyle2,
  PreviewStyle3
} from '@/workbench/pages/overview/style/previews'
import { TelemetrySection } from '@/workbench/pages/overview/style/telemetry'
import { ControlsSection } from '@/workbench/pages/overview/style/controls'
import { TablesSection } from '@/workbench/pages/overview/style/tables'
import { FormsSection } from '@/workbench/pages/overview/style/forms'
import { PatternsSection } from '@/workbench/pages/overview/style/patterns'

export function OverviewStyle({ className = '' }: { className?: string }) {
  return (
    <div className={`grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3 ${className}`}>
      <PreviewStyle0 />
      <PreviewStyle1 />
      <PreviewStyle2 />

      {/* Type rhythm */}
      <Card as='div' aria-labelledby='type-rhythm-title' className='relative h-full p-6 lg:col-span-1 lg:row-span-2'>
        <CardHeader>
          <p className='text-xs font-medium uppercase tracking-wide text-muted-foreground'>
            Host Grotesk - IBM Plex Sans / Mono
          </p>
          <CardHeading className='h-auto items-start'>
            <CardTitle size='h2' id='type-rhythm-title' className='line-clamp-none'>
              Designing <br /> with rhythm and hierarchy
            </CardTitle>
          </CardHeading>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <Separator className='my-3' />
          <div className='grid gap-3'>
            <h1 className='h1'>Heading 1</h1>
            <h2 className='h2'>Heading 2</h2>
            <h3 className='h3'>Heading 3</h3>
            <h4 className='h4'>Heading 4</h4>
            <h5 className='h5'>Heading 5</h5>
            <h6 className='h6'>Heading 6</h6>
          </div>
          <div className='flex flex-col gap-0.5'>
            <p className='text-sm leading-6 text-muted-foreground'>
              A strong body style keeps long-form content readable and balances the visual weight of headings.
            </p>
            <p className='text-sm leading-6 text-muted-foreground'>
              Thoughtful spacing and cadence help paragraphs scan quickly without feeling dense.
            </p>
          </div>
        </CardContent>
      </Card>

      <PreviewStyle3 />

      <TelemetrySection />
      <ControlsSection />
      <TablesSection />
      <FormsSection />
      <PatternsSection />
    </div>
  )
}
