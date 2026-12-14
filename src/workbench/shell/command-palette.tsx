import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem
} from '@/components/ui/command'
import { demos, GROUP_ORDER, type FoundationTokensTab, type ToolsPanel } from '@/workbench/shell/registry'

type AppCommandPaletteProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  query: string
  onQueryChange: (query: string) => void
  onClearComponentFilter: () => void
  onNavigateToComponent: (id: string | null) => void
  onNavigateToTool: (panel: ToolsPanel) => void
  onNavigateToFoundationTokensTab: (tab: FoundationTokensTab) => void
}

export function AppCommandPalette({
  open,
  onOpenChange,
  query,
  onQueryChange,
  onClearComponentFilter,
  onNavigateToComponent,
  onNavigateToTool,
  onNavigateToFoundationTokensTab
}: AppCommandPaletteProps) {
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput value={query} onValueChange={onQueryChange} placeholder='Search components...' />
      <CommandList>
        <CommandEmpty>No components found.</CommandEmpty>
        {('token picker surface color border'.includes(query.trim().toLowerCase()) ||
          'token browser design token aliases'.includes(query.trim().toLowerCase()) ||
          'token guide shadcn custom semantic'.includes(query.trim().toLowerCase())) && (
          <CommandGroup heading='Tools'>
            {'token browser design token aliases'.includes(query.trim().toLowerCase()) && (
              <CommandItem
                value='Token browser'
                onSelect={() => {
                  onOpenChange(false)
                  onClearComponentFilter()
                  onNavigateToFoundationTokensTab('all-tokens')
                }}
              >
                Token browser
              </CommandItem>
            )}
            {'token picker surface color border'.includes(query.trim().toLowerCase()) && (
              <CommandItem
                value='Token picker'
                onSelect={() => {
                  onOpenChange(false)
                  onClearComponentFilter()
                  onNavigateToTool('token-picker')
                }}
              >
                Token picker
              </CommandItem>
            )}
            {'token guide shadcn custom semantic'.includes(query.trim().toLowerCase()) && (
              <CommandItem
                value='Token guide'
                onSelect={() => {
                  onOpenChange(false)
                  onClearComponentFilter()
                  onNavigateToTool('token-guide')
                }}
              >
                Token guide
              </CommandItem>
            )}
            {'contrast checker wcag a11y accessibility neutral'.includes(query.trim().toLowerCase()) && (
              <CommandItem
                value='Contrast checker'
                onSelect={() => {
                  onOpenChange(false)
                  onClearComponentFilter()
                  onNavigateToTool('contrast-checker')
                }}
              >
                Contrast checker
              </CommandItem>
            )}
          </CommandGroup>
        )}
        {GROUP_ORDER.map((group) => {
          const items = demos.filter(
            (demo) =>
              demo.group === group &&
              `${demo.title} ${demo.id} ${demo.description}`.toLowerCase().includes(query.toLowerCase())
          )
          if (!items.length) return null
          return (
            <CommandGroup key={group} heading={group}>
              {items.map((demo) => (
                <CommandItem
                  key={demo.id}
                  value={`${demo.title} ${demo.id}`}
                  onSelect={() => {
                    onQueryChange('')
                    onClearComponentFilter()
                    onOpenChange(false)
                    onNavigateToComponent(demo.id)
                  }}
                >
                  {demo.title}
                </CommandItem>
              ))}
            </CommandGroup>
          )
        })}
      </CommandList>
    </CommandDialog>
  )
}
