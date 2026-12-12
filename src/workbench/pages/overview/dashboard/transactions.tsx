import { DotsThreeIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardHeading,
  CardTitle,
  CardToolbar
} from '@/components/ui/card'
import { TXNS } from '@/workbench/pages/overview/dashboard/primitives'

export function TransactionsSection() {
  return (
    <>
      <Card aria-labelledby='recent-transactions-title'>
        <CardHeader>
          <CardHeading>
            <CardTitle id='recent-transactions-title'>Recent Transactions</CardTitle>
            <CardToolbar aria-label='Transaction actions'>
              <Button variant='outline' size='sm'>
                View All
              </Button>
            </CardToolbar>
          </CardHeading>
          <CardDescription>Your latest account activity.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className='flex flex-col'>
            {TXNS.map((t) => (
              <li
                key={t.name}
                className='flex items-center gap-3 border-t border-border py-3 first:border-t-0 first:pt-0'
              >
                <span className='flex size-9 shrink-0 items-center justify-center rounded-(--radius) bg-muted'>
                  <t.icon aria-hidden='true' className='size-4' />
                </span>
                <span className='min-w-0 flex-1'>
                  <span className='block truncate text-sm font-medium'>{t.name}</span>
                  <span className='block text-xs text-muted-foreground'>{t.cat}</span>
                </span>
                <span className='hidden text-xs text-muted-foreground xl:block'>{t.when}</span>
                <span
                  className={`text-sm font-semibold tabular-nums ${
                    t.hot ? 'text-emerald-600 dark:text-emerald-400' : ''
                  }`}
                >
                  {t.amt}
                </span>
                <Button variant='ghost' size='icon-sm' aria-label={`More actions for ${t.name}`}>
                  <DotsThreeIcon aria-hidden='true' />
                </Button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </>
  )
}
