import type { ReactNode } from 'react'

type PageHeaderProps = {
  title: ReactNode
  description?: ReactNode
  top?: ReactNode
  bottom?: ReactNode
  children?: ReactNode
}

/** Showcase-only page heading. `top` fits breadcrumbs; `bottom` fits page-level supporting content. */
export function PageHeader({ title, description, top, bottom, children }: PageHeaderProps) {
  return (
    <header className='border-b border-border bg-card'>
      <div
        className={`mx-auto w-full max-w-7xl space-y-4 px-6 pt-10 font-sans sm:px-8 sm:pt-14 ${
          children ? 'pb-0 sm:pb-0' : 'pb-10 sm:pb-14'
        }`}
      >
        {top}
        <h1 className='h1'>{title}</h1>
        {description != null && <p className='max-w-2xl text-base leading-6 text-muted-foreground'>{description}</p>}
        {bottom}
        {children}
      </div>
    </header>
  )
}
