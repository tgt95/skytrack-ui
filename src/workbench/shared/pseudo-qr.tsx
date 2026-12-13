export function PseudoQr({ size = 148 }: { size?: number }) {
  const cellCount = 21
  const cells: boolean[] = []
  let hash = 7
  for (let index = 0; index < cellCount * cellCount; index++) {
    hash = (hash * 31 + index * 17 + 11) % 997
    cells.push(hash % 3 !== 0)
  }

  const isOn = (row: number, column: number) => {
    const finderOrigins = [
      [0, 0],
      [0, cellCount - 7],
      [cellCount - 7, 0]
    ]
    for (const [originRow, originColumn] of finderOrigins) {
      const localRow = row - originRow
      const localColumn = column - originColumn
      if (localRow >= 0 && localRow < 7 && localColumn >= 0 && localColumn < 7) {
        const outer = localRow === 0 || localRow === 6 || localColumn === 0 || localColumn === 6
        const inner = localRow >= 2 && localRow <= 4 && localColumn >= 2 && localColumn <= 4
        return outer || inner
      }
    }
    return cells[row * cellCount + column]
  }

  return (
    <div className='border border-border bg-background p-3' style={{ width: size + 24 }} aria-hidden='true'>
      <div className='grid' style={{ gridTemplateColumns: `repeat(${cellCount}, 1fr)`, width: size, height: size }}>
        {Array.from({ length: cellCount * cellCount }, (_, index) => {
          const row = Math.floor(index / cellCount)
          const column = index % cellCount
          return <div key={index} className={isOn(row, column) ? 'bg-foreground' : 'bg-transparent'} />
        })}
      </div>
    </div>
  )
}
