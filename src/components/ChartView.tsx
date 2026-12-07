import { useState } from 'react'
import { Button } from '@noletorious/ui'

export interface TableData {
  columns: string[]
  rows: Array<Array<React.ReactNode>>
}

/**
 * A chart with a table of the same numbers. The table is not optional: some series colors
 * are faint in light mode, and color must never be the only way to read a value.
 */
export function ChartView({ children, table }: { children: React.ReactNode; table: TableData }) {
  const [showTable, setShowTable] = useState(false)
  return (
    <div>
      {showTable ? (
        <div className="h-[260px] overflow-auto" tabIndex={0}>
          <table className="w-full text-left text-sm tabular-nums">
            <thead className="sticky top-0 bg-card text-muted-foreground">
              <tr>
                {table.columns.map((column) => (
                  <th key={column} scope="col" className="border-b border-border py-1 pr-3 font-medium">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className="border-b border-border py-1 pr-3">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        children
      )}
      <Button variant="ghost" size="sm" className="mt-2" aria-pressed={showTable} onClick={() => setShowTable(!showTable)}>
        {showTable ? 'Show chart' : 'Show table'}
      </Button>
    </div>
  )
}
