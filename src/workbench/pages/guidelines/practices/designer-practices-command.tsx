import type { DesignerPracticeRegistry } from '@/workbench/pages/guidelines/practice-types'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'

export const designerPracticeRegistry: DesignerPracticeRegistry = {
  command: {
    Layout: [
      {
        recommended: (
          <Command className='w-full max-w-md rounded-(--radius) border border-border'>
            <CommandInput placeholder='Search commands' />
            <CommandList>
              <CommandEmpty>No commands found.</CommandEmpty>
              <CommandGroup heading='Quick actions'>
                <CommandItem value='review-project'>Review project</CommandItem>
              </CommandGroup>
              <CommandGroup heading='Navigation'>
                <CommandItem value='view-records'>View records</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        ),
        discouraged: (
          <Command className='w-full max-w-md rounded-(--radius) border border-border'>
            <CommandInput placeholder='Search commands' />
            <CommandList>
              <CommandEmpty>No commands found.</CommandEmpty>
              <CommandGroup>
                <CommandItem value='review-project'>Review project</CommandItem>
                <CommandItem value='view-records'>View records</CommandItem>
                <CommandItem value='update-preferences'>Update preferences</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        )
      }
    ]
  }
}
