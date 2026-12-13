import { PlusIcon } from '@phosphor-icons/react'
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

import { ContributionCard, PayoutCard, SavingsCard } from '@/workbench/pages/overview/dashboard/primitives'
import { TransactionsSection } from '@/workbench/pages/overview/dashboard/transactions'
import { ChartsSection } from '@/workbench/pages/overview/dashboard/charts'
import { AccountCardsSection } from '@/workbench/pages/overview/dashboard/account-cards'
import { SummaryCardsSection } from '@/workbench/pages/overview/dashboard/summary-cards'

export function OverviewDashboard() {
  return (
    <div className='grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3'>
      <ContributionCard />
      <PayoutCard />
      <div className='flex flex-col gap-4'>
        <SavingsCard />
      </div>
      <Card aria-labelledby='distribute-track-title'>
        <CardContent className='flex flex-col items-center gap-2 my-auto text-center'>
          <span className='flex size-10 items-center justify-center bg-muted text-lg rounded-(--radius)'>
            <PlusIcon aria-hidden='true' />
          </span>
          <h2 id='distribute-track-title' className='h6'>
            Distribute Track
          </h2>
          <p className='max-w-64 text-sm text-muted-foreground'>
            Upload your first master to start reaching listeners on Spotify, Apple Music, and more.
          </p>
        </CardContent>
      </Card>
      <Card aria-labelledby='claimable-balance-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle size='h2' id='claimable-balance-title' className='sub-heading'>
              Claimable Balance
            </CardTitle>
            <CardToolbar aria-label='Claimable balance status'>
              <Badge variant='outline' count='Pending Setup' />
            </CardToolbar>
          </CardHeading>
        </CardHeader>
        <CardContent className='flex flex-col gap-4'>
          <div className='flex flex-col gap-1'>
            <div className='flex items-baseline gap-1'>
              <div className='text-3xl sub-heading'>$</div>
              <div className='h1'>32.04</div>
            </div>
          </div>
          <div className='flex flex-col bg-card-nested px-4 py-3 text-sm text-card-nested-foreground'>
            <div className='flex items-center justify-between py-1'>
              <span className='text-muted-foreground'>Net Royalties</span>
              <span className='font-medium tabular-nums'>$0.00</span>
            </div>
            <div className='flex items-center justify-between py-1'>
              <span className='text-muted-foreground'>Processing Fee</span>
              <span className='font-medium tabular-nums'>-$0.00</span>
            </div>
            <Separator className='my-1' />
            <div className='flex items-center justify-between py-1'>
              <span className='text-muted-foreground'>Total Ready to Claim</span>
              <span className='font-semibold tabular-nums'>$0.00 USD</span>
            </div>
          </div>
          <CardDescription className='line-clamp-none'>
            Once your bank is connected, balances over $10.00 are automatically eligible for monthly distribution on the
            15th of each month.
          </CardDescription>
        </CardContent>
      </Card>
      <TransactionsSection />
      <ChartsSection />
      <AccountCardsSection />
      <SummaryCardsSection />
    </div>
  )
}
