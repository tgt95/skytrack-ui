import { FlowArrowIcon } from '@phosphor-icons/react'
export function ShellDemoBrand({ name }: { name: string }) {
  return (
    <div className='flex items-center gap-2'>
      <span className='flex size-8 items-center justify-center rounded-[12px] bg-info/10 text-info'>
        <FlowArrowIcon className='size-4' weight='duotone' />
      </span>
      <span className='h4'>{name}</span>
    </div>
  )
}
