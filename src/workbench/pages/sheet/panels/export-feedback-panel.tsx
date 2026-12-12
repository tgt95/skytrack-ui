import { useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { CodeIcon, DownloadSimpleIcon, LinkSimpleIcon } from '@phosphor-icons/react'
import { ResetDefaultButton } from '@/workbench/pages/sheet/panels/row-support'

export function CopyAction({ label, value, icon }: { label: string; value: string; icon: ReactNode }) {
  const [feedback, setFeedback] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setFeedback('Copied')
    } catch {
      setFeedback('Copy unavailable')
    }
    window.setTimeout(() => setFeedback(''), 1800)
  }

  return (
    <span className='inline-flex items-center gap-1'>
      <Button type='button' size='sm' variant='ghost' onClick={copy} aria-label={label}>
        {icon}
        <span>{label}</span>
      </Button>
      {feedback && (
        <span role='status' className='text-xs text-muted-foreground'>
          {feedback}
        </span>
      )}
    </span>
  )
}

export function RowExportActions({
  title,
  isExporting,
  onExport,
  onReset,
  link,
  snippet,
  hasAxes,
  showExport = false
}: {
  title: string
  isExporting: boolean
  onExport: () => void
  onReset: () => void
  link?: string
  snippet?: string
  hasAxes: boolean
  showExport?: boolean
}) {
  return (
    <div className='flex flex-wrap items-center gap-1' data-sheet-export-exclude>
      {hasAxes ? (
        <>
          <CopyAction label='Copy link' value={link ?? ''} icon={<LinkSimpleIcon aria-hidden='true' />} />
          <CopyAction label='Copy JSX' value={snippet ?? ''} icon={<CodeIcon aria-hidden='true' />} />
        </>
      ) : null}
      {hasAxes || showExport ? (
        <Button
          type='button'
          size='sm'
          variant='outline'
          disabled={isExporting}
          onClick={onExport}
          aria-label={'Export ' + title + ' row as PNG'}
        >
          <DownloadSimpleIcon aria-hidden='true' />
          {isExporting ? 'Exporting…' : 'Export PNG'}
        </Button>
      ) : null}
      <ResetDefaultButton onClick={onReset} />
    </div>
  )
}

export function ExportFeedbackPanel({ status }: { status: string }) {
  return status ? (
    <p role='status' aria-live='polite' className='text-xs text-muted-foreground' data-sheet-export-exclude>
      {status}
    </p>
  ) : null
}
