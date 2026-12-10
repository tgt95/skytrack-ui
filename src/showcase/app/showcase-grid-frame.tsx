import type { ReactNode } from 'react'

export function ShowcaseGridFrame({ children }: { children: ReactNode }) {
  return (
    <div className='flex min-h-0 min-w-0 flex-1'>
      <div
        className='showcase-grid-pattern hidden min-w-0 flex-1 border-r border-border opacity-75 lg:block'
        aria-hidden='true'
      />
      <div className='flex w-full min-h-0 min-w-0 flex-none lg:max-w-7xl'>{children}</div>
      <div
        className='showcase-grid-pattern hidden min-w-0 flex-1 border-l border-border opacity-75 lg:block'
        aria-hidden='true'
      />
    </div>
  )
}
