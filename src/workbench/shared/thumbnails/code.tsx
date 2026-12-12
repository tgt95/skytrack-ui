import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockLine,
  useHighlightedCode
} from '@/components/ui/code-block'

export type ThumbnailLanguage = { id: string; value: string }

export const thumbnailLanguages: ThumbnailLanguage[] = [
  { id: 'php', value: 'PHP' },
  { id: 'cs', value: 'C#' },
  { id: 'java', value: 'Java' },
  { id: 'typescript', value: 'TypeScript' }
]

const thumbnailCode = `export function routeDistance(points: Point[]) {
  return points.reduce((total, point) => total + point.distance, 0)
}`

export function CompactCodeBlockThumbnail() {
  const lines = useHighlightedCode(thumbnailCode, 'typescript')

  return (
    <CodeBlock className='w-full max-w-sm' size='sm'>
      <CodeBlockHeader className='py-1.5'>
        <CodeBlockTitle>route-distance.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={thumbnailCode} size='icon-xs' />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent wrap className='max-h-28 text-xs'>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}
