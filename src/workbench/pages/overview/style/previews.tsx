import { ArrowRightIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
  CardToolbar
} from '@/components/ui/card'
import { PseudoQr, BarcodeMark, miniProA8mini, publicAssetUrl } from '@/workbench/pages/overview/style/primitives'

export function PreviewStyle0() {
  return (
    <Card as='div' aria-labelledby='flight-crew-title' className='relative h-full p-6 lg:col-span-2 xl:col-span-1'>
      <CardHeader className='border-b border-border pb-3'>
        <CardHeading>
          <CardTitle id='flight-crew-title' as='h5' className='text-xs sub-heading text-foreground'>
            FLIGHT CREW
          </CardTitle>
          <CardToolbar aria-label='Crew profile'>
            <span className='text-xs sub-heading'>PROFILE 01</span>
          </CardToolbar>
        </CardHeading>
      </CardHeader>
      <CardContent className='flex flex-col gap-4'>
        <div className='grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4'>
          <div className='space-y-3'>
            <Avatar className='size-32 rounded-(--radius) border-border border bg-muted text-2xl [clip-path:polygon(0_0,100%_0,100%_calc(100%-16px),calc(100%-16px)_100%,0_100%)]'>
              <AvatarImage src={publicAssetUrl('images/lineart-avatar-1.png')} />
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
                <h2 className='h2'>Sky-001</h2>
                <p className='text-xs sub-heading mt-1'>Robotic Flight System</p>
              </div>
              <p className='text-sm'>SkyTrack Research Labs, VN</p>
            </div>
          </div>
          <div className='flex flex-col justify-between min-h-0 h-full text-center'>
            <Badge status='processing' count='ACTIVE NOW' />
            <div className='mt-auto'>
              <div className='text-7xl heading'>04</div>
              <p className='mt-2 text-xs text-muted-foreground'>Missions today</p>
            </div>
          </div>
        </div>
        <Separator />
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
        <div className='flex items-center justify-between gap-4 p-3 -mx-2 bg-card-nested text-card-nested-foreground'>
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

export function PreviewStyle2() {
  return (
    <Card as='div' aria-labelledby='boarding-pass-title' className='relative h-full p-6 lg:col-span-2'>
      <CardHeader className='border-b border-border pb-4'>
        <CardHeading>
          <CardTitle id='boarding-pass-title' as='h5' className='h5 heading'>
            Mission boarding pass
          </CardTitle>
          <CardToolbar aria-label='Mission status'>
            <Badge status='success' count='READY' />
          </CardToolbar>
        </CardHeading>
        <CardDescription>United Flight · UAV-048</CardDescription>
      </CardHeader>
      <CardContent>
        <div className='grid gap-5 md:grid-cols-[minmax(0,1fr)_12rem]'>
          <div className='space-y-5'>
            <div className='grid grid-cols-[1fr_auto_1fr] items-center gap-4'>
              <div>
                <p className='text-xs sub-heading'>Launch</p>
                <p className='h2 mt-2'>H01</p>
                <p className='text-sm'>Hangar 01</p>
              </div>
              <ArrowRightIcon aria-hidden='true' className='size-5 text-muted-foreground' />
              <div className='text-right'>
                <p className='text-xs sub-heading'>Survey zone</p>
                <p className='h2 mt-2'>Z08</p>
                <p className='text-sm'>Coastal sector</p>
              </div>
            </div>
            <Separator />
            <div className='grid grid-cols-3 gap-3'>
              <div>
                <p className='text-xs sub-heading'>Takeoff</p>
                <p className='mt-1 h6 tabular-nums'>04:20 PM</p>
              </div>
              <div>
                <p className='text-xs sub-heading'>Return</p>
                <p className='mt-1 h6 tabular-nums'>06:30 PM</p>
              </div>
              <div>
                <p className='text-xs sub-heading'>Waypoints</p>
                <p className='mt-1 h6 tabular-nums'>48</p>
              </div>
            </div>
          </div>
          <aside className='flex flex-col justify-between gap-5 border-t border-border pt-4 md:border-t-0 md:border-l border-dashed md:pt-0 md:pl-5'>
            <div className='flex justify-between'>
              <div>
                <p className='text-xs sub-heading'>Drone</p>
                <p className='h6 heading'>MiniPro V6</p>
              </div>
              <div className='text-right'>
                <p className='text-xs sub-heading'>Slot</p>
                <p className='h5 tabular-nums'>10C</p>
              </div>
            </div>
            <div className='space-y-2'>
              <BarcodeMark />
              <p className='text-center font-mono text-xs font-medium tracking-widest text-muted-foreground'>
                UF048 · H01 · Z08
              </p>
            </div>
          </aside>
        </div>
      </CardContent>
    </Card>
  )
}

export function PreviewStyle1() {
  return (
    <Card
      as='div'
      aria-labelledby='vehicle-feature-title'
      className='relative h-full lg:col-span-2 xl:col-span-2 gap-0 p-0'
    >
      <CardHeader className='border-b border-border p-6 pb-3'>
        <CardHeading>
          <CardTitle id='vehicle-feature-title' as='h5' className='text-xs sub-heading text-foreground'>
            Unmanned Aerial Vehicle
          </CardTitle>
          <CardToolbar aria-label='Publication date'>
            <span className='text-xs sub-heading'>Oct 25, 2026</span>
          </CardToolbar>
        </CardHeading>
      </CardHeader>
      <CardContent className='h-full p-0!'>
        <div className='grid gap-0 sm:grid-cols-[minmax(0,1fr)_12rem] min-h-0 h-full'>
          <div className='flex flex-col justify-between border-r border-border'>
            <div className='relative p-6 min-h-0 h-full'>
              <h2 className='text-5xl lg:text-7xl heading mb-4'>
                Autonomy for <br className='hidden lg:block' /> Every Drone
              </h2>
              <p className='text-xs sub-heading'>SkyTrack OS · v1.1.2</p>
              <div
                className='hidden lg:block absolute z-1 -bottom-5 -right-19 [&_svg]:block [&_svg]:h-auto [&_svg]:w-xl'
                role='img'
                aria-label='SkyTrack'
                dangerouslySetInnerHTML={{ __html: miniProA8mini }}
              />
            </div>
            <div className='relative z-1 flex flex-wrap items-end justify-between gap-4 border-t border-border p-6 bg-card'>
              <div>
                <p className='text-xs sub-heading'>Our goal</p>
                <p className='h4 mt-1'>An operating system for autonomous missions </p>
              </div>
            </div>
          </div>
          <div className='relative z-0 flex flex-col min-h-0 h-full'>
            <div className='flex w-full flex-col justify-between bg-primary p-4 py-6 text-center text-primary-foreground'>
              <p className='text-xs sub-heading text-primary-foreground'>Mini Pro</p>
              <p className='text-8xl heading tabular-nums pb-2'>A8</p>
              <div className='flex items-center justify-between border-t border-primary-foreground/30 pt-2 text-sm'>
                <span className='w-full text-center'>Quadcopter</span>
                {/* <Badge status='default' count='Verified' /> */}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function PreviewStyle3() {
  return (
    <Card as='div' aria-labelledby='design-principles-title' className='relative h-full p-6 lg:col-span-2 p-0! gap-0!'>
      <CardHeader className='p-6'>
        <p className='text-xs sub-heading'>Mission studio</p>
        <CardHeading>
          <CardTitle id='design-principles-title' as='h2' className='h1 line-clamp-none'>
            Plan with clarity
          </CardTitle>
          <CardToolbar aria-label='Design principle'>
            <Badge status='processing' count='DESIGN PRINCIPLE' />
          </CardToolbar>
        </CardHeading>
      </CardHeader>
      <CardContent className='p-0!'>
        <div className='grid grid-cols-1 sm:grid-cols-3'>
          <div className='flex flex-col gap-8 justify-between bg-primary p-6 text-primary-foreground [clip-path:polygon(0_0,100%_0,100%_calc(100%-8px),calc(100%-8px)_100%,0_100%)]'>
            <div className='flex flex-col gap-4'>
              <span className='text-xs sub-heading text-primary-foreground'>01. Grid</span>
              <p className='text-7xl heading tabular-nums'>03</p>
            </div>
            <span className='text-sm mt-auto'>
              A clear route, <br /> at a glance.
            </span>
          </div>
          <div className='relative flex flex-col gap-8 justify-between border-border sm:border-t p-6'>
            {/* <span
            aria-hidden='true'
            className='absolute -left-0.5 top-0 size-4 bg-primary [clip-path:polygon(0_0,100%_0,0_100%)]'
          /> */}
            <div className='flex flex-col gap-4'>
              <span className='text-xs sub-heading text-muted-foreground'>02. Type</span>
              <p className='h3'>Form follows function.</p>
            </div>
            <p className='text-sm text-muted-foreground  mt-auto'>
              Every label <br /> gives the crew one useful signal.
            </p>
          </div>
          <div className='flex flex-col gap-8 justify-between border-border p-6 sm:border-l sm:border-t'>
            <div className='flex flex-col gap-4'>
              <span className='text-xs sub-heading text-muted-foreground'>03. Accuracy</span>
              <div className='grid w-fit grid-cols-7 gap-2' aria-hidden='true'>
                {Array.from({ length: 49 }, (_, index) => (
                  <span key={index} className={index % 4 === 0 ? 'size-1.5 bg-primary' : 'size-1.5 bg-border'} />
                ))}
              </div>
            </div>
            <p className='text-sm text-muted-foreground  mt-auto'>
              A precise grid <br /> keeps decisions legible.
            </p>
          </div>
        </div>
        {/* <footer className='flex flex-wrap items-center justify-between gap-3'>
        <p className='max-w-lg text-sm text-muted-foreground'>
          Mission details stay structured, so operators can focus on the airspace.
        </p>
        <Button variant='outline' size='sm'>
          View mission guide
        </Button>
      </footer> */}
      </CardContent>
    </Card>
  )
}
