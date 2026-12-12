import { LockKeyIcon } from '@phosphor-icons/react'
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
import { TrafficChart, publicAssetUrl } from '@/workbench/pages/overview/style/primitives'
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from '@/components/ui/slider'

export function TelemetrySection () {
  return (
    <>
      {/* Traffic */}
      <Card as='div' aria-labelledby='traffic-channels-title' className='relative h-full p-6'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='traffic-channels-title' as='h5' className='h5 heading'>
              Traffic channels
            </CardTitle>
          </CardHeading>
          <CardDescription className='line-clamp-none'>
            Monthly desktop and mobile traffic for the last six months—compare volume and mix across platforms…
          </CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <TrafficChart />
          <div className='grid grid-cols-3 gap-2 border-t border-border pt-4 text-center'>
            <div>
              <div className='text-xs sub-heading'>Desktop</div>
              <div className='h5'>1,224</div>
            </div>
            <div>
              <div className='text-xs sub-heading'>Mobile</div>
              <div className='h5'>860</div>
            </div>
            <div>
              <div className='text-xs sub-heading'>Mix delta</div>
              <div className='h5'>+42%</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live */}
      <Card as='div' aria-labelledby='drone-telemetry-title' className='relative h-full p-6 lg:col-span-2'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='drone-telemetry-title' as='h5' className='h5 heading'>
              Drone Telemetry
            </CardTitle>
            <CardToolbar aria-label='Telemetry status'>
              <span className='flex items-center gap-1.5 text-sm text-muted-foreground'>
                Locked <LockKeyIcon aria-hidden='true' className='size-4' />
              </span>
            </CardToolbar>
          </CardHeading>
          <CardDescription>Reconnaissance Flight</CardDescription>
        </CardHeader>
        <CardContent className='min-h-0 h-full'>
          <div className='relative flex min-h-0 h-full items-center justify-center overflow-hidden rounded-(--radius) bg-muted bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,var(--border)_10px,var(--border)_11px)]'>
            <video
              className='absolute inset-0 min-h-0 h-full min-w-0 w-full object-cover'
              loop={true}
              autoPlay={true}
              muted
            >
              <source src={publicAssetUrl('video/139646-773417963_tiny.mp4')} type='video/mp4' />
            </video>
            <div className='absolute inset-0 bg-black/20' />
            <div className='flex absolute top-1 right-1'>
              <Badge status='error' count='Live' />
            </div>
            <div className='absolute inset-0 flex justify-center items-center gap-4'>
              <div className='w-16 border-b-[0.5px] border-white' />
              <div className='flex flex-col justify-center items-center gap-4'>
                <div className='h-6 border-r-[0.5px] border-white' />
                <svg
                  width='120'
                  height='120'
                  viewBox='0 0 120 120'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                  className='rounded-full shadow-2xl'
                >
                  <rect x='0.5' y='0.5' width='119' height='119' rx='59.5' stroke='white' stroke-opacity='0.8' />
                  <rect x='24' y='60' width='13' height='1' fill='white' />
                  <rect x='82' y='60' width='13' height='1' fill='white' />
                  <rect x='59' y='24' width='1' height='13' fill='white' />
                  <rect x='59' y='82' width='1' height='13' fill='white' />
                  <rect x='23.5' y='23.5' width='72' height='72' rx='36' stroke='white' stroke-opacity='0.8' />
                  <g filter='url(#filter0_d_15644_201301)'>
                    <rect x='56' y='56' width='7' height='7' rx='3.5' fill='white' />
                  </g>
                  <rect x='50' y='48' width='19' height='1' fill='white' />
                  <rect x='50' y='70' width='19' height='1' fill='white' />
                  <defs>
                    <filter
                      id='filter0_d_15644_201301'
                      x='46'
                      y='46'
                      width='27'
                      height='27'
                      filterUnits='userSpaceOnUse'
                      color-interpolation-filters='sRGB'
                    >
                      <feFlood flood-opacity='0' result='BackgroundImageFix' />
                      <feColorMatrix
                        in='SourceAlpha'
                        type='matrix'
                        values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
                        result='hardAlpha'
                      />
                      <feOffset />
                      <feGaussianBlur stdDeviation='5' />
                      <feComposite in2='hardAlpha' operator='out' />
                      <feColorMatrix type='matrix' values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0' />
                      <feBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow_15644_201301' />
                      <feBlend mode='normal' in='SourceGraphic' in2='effect1_dropShadow_15644_201301' result='shape' />
                    </filter>
                  </defs>
                </svg>
                <div className='h-6 border-r-[0.5px] border-white' />
              </div>
              <div className='w-16 border-b-[0.5px] border-white' />
            </div>
            {/* Simple UI Compass (Lineart) */}
            <div className='absolute bottom-1 left-1 flex items-start gap-2 rounded-(--radius) border border-border px-3 py-2 bg-background/75 dark:bg-background/70 backdrop-blur-xs'>
              {/* Main telemetry row: ROLL/PITCH/YAW/ALT/SPEED + Battery */}
              <div className='flex items-center gap-3 text-xs text-muted-foreground'>
                <Slider defaultValue={62} className='w-30'>
                  <SliderControl>
                    <SliderTrack>
                      <SliderIndicator />
                      <SliderThumb aria-label='Sample value' />
                    </SliderTrack>
                  </SliderControl>
                </Slider>
                <span className='flex items-center gap-1'>
                  <span className='sub-heading'>ROLL</span>
                  <span className='text-foreground'>0.0°</span>
                </span>
                <span className='flex items-center gap-1'>
                  <span className='sub-heading'>PITCH</span>
                  <span className='text-foreground'>0.1°</span>
                </span>
                <span className='flex items-center gap-1'>
                  <span className='sub-heading'>YAW</span>
                  <span className='text-foreground'>88.3°</span>
                </span>
                <span className='flex items-center gap-1'>
                  <span className='sub-heading'>ALT</span>
                  <span className='text-foreground'>332m</span>
                </span>
                <span className='flex items-center gap-1'>
                  <span className='sub-heading'>SPD</span>
                  <span className='text-foreground'>14 m/s</span>
                </span>
                <span className='flex items-center gap-1'>
                  <span className='sub-heading'>BAT</span>
                  <span className='text-success'>98%</span>
                </span>
              </div>
            </div>
            <div className='absolute top-1 left-1 flex items-start gap-2 rounded-(--radius) border border-border px-3 py-2 bg-background/75 dark:bg-background/70 backdrop-blur-sm'>
              {/* Secondary telemetry row: Connection + GPS + UI Compass info */}
              <div className='flex items-center gap-4 text-xs text-muted-foreground'>
                <span className='flex items-center gap-1'>
                  <span className='sub-heading'>CONN</span>
                  <span className='text-success'>●</span> FULL
                </span>
                <span className='flex items-center gap-1'>
                  <span className='sub-heading'>GPS</span>
                  <span className='text-foreground'>10</span>
                </span>
                <span className='flex items-center gap-1'>
                  <span className='sub-heading'>RTF</span>
                  <span className='text-foreground'>0.7</span>
                </span>
                <span className='flex items-center gap-1'>
                  <span className='sub-heading'>WIND</span>
                  <span className='text-foreground'>3 m/s</span>
                </span>
                <span className='flex items-center gap-1'>
                  <span className='sub-heading'>HOME</span>
                  <span className='text-foreground'>23 m</span>
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
