import { useState } from 'react'
import { CheckIcon, CopyIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { focusRing } from '@/lib/focus-ring'

export function CopyTokenPill({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type='button'
      onClick={handleCopy}
      aria-label={`Copy ${label}: ${value}`}
      className={cn(
        'inline-flex cursor-pointer items-center gap-1.5 rounded-(--radius) border border-border bg-card-nested px-2 py-1 font-mono text-xs text-foreground transition-colors',
        'hover:bg-accent',
        focusRing
      )}
    >
      <span className='text-muted-foreground'>{label}:</span>
      <span>{value}</span>
      {copied ? (
        <CheckIcon aria-hidden='true' className='size-3.5 text-success' />
      ) : (
        <CopyIcon aria-hidden='true' className='size-3.5 text-muted-foreground' />
      )}
    </button>
  )
}

export function ThemeSwatchPair({ swatchClass }: { swatchClass: string }) {
  return (
    <div className='grid grid-cols-2 gap-2'>
      {(['light', 'dark'] as const).map((theme) => (
        <div
          key={theme}
          className={cn(
            theme === 'dark' && 'dark',
            'flex items-center gap-2 rounded-(--radius) border border-border bg-card px-2.5 py-2 text-card-foreground'
          )}
        >
          <span
            aria-hidden='true'
            className={cn('size-5 shrink-0 rounded-(--radius) border border-border', swatchClass)}
          />
          <span className='text-xs capitalize text-muted-foreground'>{theme}</span>
        </div>
      ))}
    </div>
  )
}
