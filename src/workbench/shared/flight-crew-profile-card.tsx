import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { PseudoQr } from '@/workbench/shared/pseudo-qr'

export function FlightCrewProfileCard() {
  return (
    <Card
      as='div'
      aria-labelledby='flight-crew-title'
      data-callout-to='surface'
      className='relative h-full p-6 lg:col-span-2 xl:col-span-1'
    >
      <span
        aria-hidden='true'
        data-callout-marker='surface'
        className='pointer-events-none absolute right-[1%] bottom-[5%] size-px opacity-0'
      />
      <CardHeader className='flex flex-row justify-between gap-4 border-b border-border pb-3'>
        <span className='text-xs sub-heading'>Flight crew</span>
        <span className='text-xs sub-heading'>Profile 01</span>
      </CardHeader>
      <CardContent className='flex flex-col gap-4'>
        <div className='grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4'>
          <div className='space-y-3'>
            <Avatar
              data-callout-to='border'
              className='relative size-32 rounded-(--radius) border-border border bg-muted text-2xl [clip-path:polygon(0_0,100%_0,100%_calc(100%-16px),calc(100%-16px)_100%,0_100%)]'
            >
              <AvatarImage src={`${import.meta.env.BASE_URL}images/lineart-avatar-1.png`} />
              <span
                aria-hidden='true'
                data-callout-marker='border'
                className='pointer-events-none absolute left-0 top-[25%] size-px opacity-0'
              />
              <svg
                aria-hidden='true'
                className='pointer-events-none absolute bottom-0 right-0 z-10 overflow-visible'
                width='16'
                height='16'
                viewBox='0 0 16 16'
              >
                <path
                  d='M0 16 16 0'
                  fill='none'
                  stroke='var(--border)'
                  strokeWidth='1'
                  vectorEffect='non-scaling-stroke'
                />
              </svg>
            </Avatar>
            <div className='flex flex-col gap-2'>
              <div>
                <h2 id='flight-crew-title' data-callout-to='foreground' className='relative h2'>
                  Sky-001
                  <span
                    aria-hidden='true'
                    data-callout-marker='foreground'
                    className='pointer-events-none absolute left-0 top-1/2 size-px -translate-y-1/2 opacity-0'
                  />
                </h2>
                <p data-callout-to='secondary' className='relative mt-1 text-xs sub-heading'>
                  Robotic Flight System
                  <span
                    aria-hidden='true'
                    data-callout-marker='secondary'
                    className='pointer-events-none absolute left-0 top-1/2 size-px -translate-y-1/2 opacity-0'
                  />
                </p>
              </div>
              <p className='text-sm'>SkyTrack Research Labs, VN</p>
            </div>
          </div>
          <div className='flex h-full min-h-0 flex-col justify-between text-center'>
            <div data-callout-to='badge' className='relative ml-auto w-fit'>
              <Badge status='processing' count='Active now' className='w-fit shrink-0' />
              <span
                aria-hidden='true'
                data-callout-marker='badge'
                className='pointer-events-none absolute top-1/2 right-0 size-px translate-x-1/2 -translate-y-1/2 opacity-0'
              />
            </div>
            <div className='mt-auto flex w-full flex-col items-center text-center'>
              <span className='text-7xl heading'>04</span>
              <p className='text-sm text-muted-foreground'>Missions today</p>
            </div>
          </div>
        </div>
        <div className='relative'>
          <Separator />
        </div>
        <div className='space-y-2'>
          <p className='text-xs sub-heading'>About</p>
          <p className='max-w-72 text-sm leading-5'>
            Mapping coastlines and infrastructure with careful, repeatable flight plans.
          </p>
        </div>
        <div className='flex flex-wrap items-center gap-2'>
          <Badge variant='outline' count='Survey' />
          <Badge variant='outline' count='Mapping' />
          <Badge variant='outline' count='Inspection' />
        </div>
        <div
          data-callout-to='nested'
          className='relative -mx-2 flex items-center justify-between gap-4 bg-card-nested p-3 text-foreground'
        >
          <span
            aria-hidden='true'
            data-callout-marker='nested'
            className='pointer-events-none absolute right-[2%] top-1/2 size-px -translate-y-1/2 opacity-0'
          />
          <div className='space-y-2'>
            <div className='flex flex-col gap-1'>
              <p className='text-xs sub-heading'>Connect crew</p>
              <p className='text-sm text-foreground'>Scan to open Sky-001&apos;s field card.</p>
            </div>
            <Button variant='outline'>View profile</Button>
          </div>
          <PseudoQr size={76} />
        </div>
        <div className='grid grid-cols-2 divide-x divide-border pt-3'>
          <div className='pr-4'>
            <p className='text-xs sub-heading'>Flights</p>
            <p className='h2 mt-1 tabular-nums'>23</p>
          </div>
          <div className='pl-4'>
            <p className='text-xs sub-heading'>Missions</p>
            <p className='h2 mt-1 tabular-nums'>07</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
