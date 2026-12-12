import { useState } from 'react'
import {
  ArrowsClockwiseIcon,
  CalendarBlankIcon,
  CaretRightIcon,
  CheckCircleIcon,
  DotsThreeIcon,
  GaugeIcon,
  MagnifyingGlassIcon,
  RepeatIcon
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardHeading, CardTitle } from '@/components/ui/card'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { Dropzone } from '@/components/ui/dropzone'
import { Skeleton } from '@/components/ui/skeleton'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { MiniSelect } from '@/workbench/pages/overview/style/primitives'

export function PatternsSection() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  return (
    <>
      {/* Skeleton loading */}
      <Card as='div' role='status' aria-label='Loading content' aria-busy='true' className='relative h-full p-6'>
        <CardContent className='flex flex-col gap-4'>
          <div className='flex flex-col gap-2'>
            <Skeleton className='h-5 w-32 rounded-none' />
            <Skeleton className='h-4 w-48 rounded-none' />
          </div>
          <Skeleton className='h-full min-h-0 w-full' />
          <div className='flex flex-col gap-2'>
            <Skeleton className='h-4 w-full rounded-none' />
            <Skeleton className='h-4 w-3/4 rounded-none' />
            <Skeleton className='h-4 w-1/2 rounded-none' />
          </div>
          <div className='flex gap-2'>
            <Skeleton className='h-9 flex-1' />
            <Skeleton className='h-9 flex-1' />
          </div>
        </CardContent>
      </Card>

      {/* Breadcrumb + settings list */}
      <Card as='div' className='relative h-full p-6'>
        <CardContent className='flex flex-col gap-4'>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href='#home'>Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <Button variant='ghost' size='icon-sm' aria-label='Account options'>
                  <DotsThreeIcon aria-hidden='true' />
                </Button>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Payments</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          {[
            { icon: GaugeIcon, t: 'Change transfer limit', d: 'Adjust how much you can send from your balance.' },
            { icon: CalendarBlankIcon, t: 'Scheduled transfers', d: 'Set up a transfer to send at a later date.' },
            { icon: RepeatIcon, t: 'Direct Debits', d: 'Set up and manage regular payments.' },
            { icon: ArrowsClockwiseIcon, t: 'Recurring card payments', d: 'Manage your repeated card transactions.' }
          ].map((r) => (
            <a
              key={r.t}
              href='#payments'
              className='flex items-start gap-3 border border-border p-3 text-sm hover:bg-accent rounded-(--radius)'
            >
              <span className='py-0.5'>
                <r.icon aria-hidden='true' className='size-4 shrink-0 text-muted-foreground' />
              </span>
              <div className='w-full flex flex-col gap-1'>
                <div className='block font-medium'>{r.t}</div>
                <div className='block text-muted-foreground'>{r.d}</div>
              </div>
              <span className='py-0.5'>
                <CaretRightIcon aria-hidden='true' className='ml-auto size-4 text-muted-foreground' />
              </span>
            </a>
          ))}
        </CardContent>
      </Card>

      {/* Share feedback dialog */}
      <Card as='div' aria-labelledby='feedback-card-title' className='relative h-full p-6'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='feedback-card-title' as='h5' className='h5 heading'>
              Designing with rhythm and hierarchy.
            </CardTitle>
          </CardHeading>
          <CardDescription>Open a real dialog built from the library — not a mock.</CardDescription>
        </CardHeader>
        <CardContent>
          <Dialog>
            <DialogTrigger className='w-auto' render={<Button variant='outline'>Share Feedback</Button>} />
            <DialogPortal>
              <DialogBackdrop />
              <DialogPopup>
                <DialogHeader>
                  <DialogTitle>Share feedback</DialogTitle>
                  <DialogDescription>Tell us what works and what doesn&apos;t in this style pass.</DialogDescription>
                </DialogHeader>
                <div className='flex flex-col gap-3'>
                  <MiniSelect
                    label='Topic'
                    defaultValue='dashboard'
                    items={[
                      { value: 'ai', label: 'AI' },
                      { value: 'billing', label: 'Billing' },
                      { value: 'dashboard', label: 'Dashboard Interface' },
                      { value: 'domains', label: 'Domains' }
                    ]}
                  />
                  <Textarea
                    aria-label='Feedback'
                    placeholder='Your feedback helps us improve…'
                    rows={3}
                    className='min-h-0 rounded-none'
                  />
                </div>
                <DialogFooter>
                  <DialogClose>Cancel</DialogClose>
                  <DialogClose>Submit</DialogClose>
                </DialogFooter>
              </DialogPopup>
            </DialogPortal>
          </Dialog>
        </CardContent>
      </Card>

      {/* Agent checklist */}
      <Card
        as='div'
        aria-labelledby='agent-checklist-title'
        className='relative h-full p-6 lg:col-span-1 lg:row-span-2'
      >
        <CardHeader>
          <CardHeading>
            <CardTitle id='agent-checklist-title' as='h5' className='h5 heading'>
              Ship faster &amp; safer with SkyTrack UI
            </CardTitle>
          </CardHeading>
          <CardDescription className='line-clamp-none'>
            Your use is subject to the{' '}
            <a href='#beta' className='underline underline-offset-4'>
              Public Beta Agreement
            </a>{' '}
            and{' '}
            <a href='#ai' className='underline underline-offset-4'>
              AI Product Terms
            </a>
            .
          </CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          {[
            ['Code reviews', 'with full codebase context to catch hard-to-find bugs.'],
            ['Code suggestions', 'validated in sandboxes before you merge.'],
            ['Root-cause analysis', 'for production issues with deployment context.']
          ].map(([strong, rest]) => (
            <div key={strong as string} className='flex items-start gap-2.5 text-sm'>
              <CheckCircleIcon aria-hidden='true' className='mt-0.5 size-5 shrink-0 text-primary' />
              <p className='text-muted-foreground'>
                <strong className='font-medium text-foreground'>{strong}</strong> {rest}
              </p>
            </div>
          ))}
          <div
            role='alert'
            className='border border-border bg-card-nested px-3 py-2 text-sm text-card-nested-foreground'
          >
            Pro teams get $100 in trial credit for 2 weeks after activation.
          </div>
          <div className='flex justify-end gap-2'>
            <Button variant='outline'>Cancel</Button>
            <Button>Enable with $100 credits</Button>
          </div>
        </CardContent>
      </Card>

      {/* File upload empty */}
      <Card as='div' aria-labelledby='file-upload-title' className='relative h-full p-6 lg:col-span-1 lg:row-span-2'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='file-upload-title' as='h5' className='h5 heading'>
              File Upload
            </CardTitle>
          </CardHeading>
          <CardDescription>Drag and drop or browse</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4 h-full'>
          <Dropzone
            accept='image/png,image/jpeg,application/pdf'
            multiple
            hint='PNG, JPG, or PDF'
            buttonLabel='Browse Files'
            onFilesSelected={setSelectedFiles}
            className='min-h-0 h-full rounded-none border-solid bg-transparent'
          />
          {selectedFiles.length > 0 && (
            <ul aria-live='polite' className='flex flex-col gap-1 text-sm text-muted-foreground'>
              {selectedFiles.map((file) => (
                <li key={`${file.name}-${file.lastModified}`}>{file.name}</li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* 404 empty */}
      <Card as='div' aria-labelledby='not-found-title' className='relative h-full p-6'>
        <CardHeader className='text-center'>
          <CardHeading className='h-auto justify-center'>
            <CardTitle id='not-found-title' as='h5' className='h5'>
              404 - Not Found
            </CardTitle>
          </CardHeading>
          <CardDescription className='line-clamp-none'>
            The page you&apos;re looking for doesn&apos;t exist. Try searching below.
          </CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col items-center gap-3 my-auto text-center'>
          <div className='w-3/4'>
            <Input placeholder='Try searching for pages…' startAdornment={<MagnifyingGlassIcon aria-hidden='true' />} />
          </div>
          <Button variant='link'>Go to homepage</Button>
        </CardContent>
      </Card>
    </>
  )
}
