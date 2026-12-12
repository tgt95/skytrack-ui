import { Fragment } from 'react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'

export type PageBreadcrumbItem = {
  label: string
  href?: string
  onClick?: () => void
}

export function PageBreadcrumbs({ items }: { items: PageBreadcrumbItem[] }) {
  if (items.length < 2) return null

  return (
    <Breadcrumb className='mb-2'>
      <BreadcrumbList>
        {items.slice(0, -1).map((item) => (
          <Fragment key={`${item.label}-${item.href}`}>
            <BreadcrumbItem>
              <BreadcrumbLink
                href={item.href ?? '#'}
                onClick={(event) => {
                  if (!item.onClick) return
                  event.preventDefault()
                  item.onClick()
                }}
              >
                {item.label}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </Fragment>
        ))}
        <BreadcrumbItem>
          <BreadcrumbPage>{items.at(-1)?.label}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
