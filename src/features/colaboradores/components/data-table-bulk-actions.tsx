import { type Table } from '@tanstack/react-table'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { type Colaborador } from '../data/schema'

type Props = { table: Table<Colaborador> }

export function DataTableBulkActions({ table }: Props) {
  const selectedRows = table.getFilteredSelectedRowModel().rows

  if (selectedRows.length === 0) return null

  const handleBulkDelete = () => {
    // Simula exclusão em massa — no MVP seria uma chamada API
    table.resetRowSelection()
  }

  return (
    <div className='fixed bottom-4 start-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-lg border bg-background px-4 py-3 shadow-lg'>
      <span className='text-sm text-muted-foreground'>
        {selectedRows.length} colaborador(es) selecionado(s)
      </span>
      <Button
        variant='destructive'
        size='sm'
        className='gap-2'
        onClick={handleBulkDelete}
      >
        <Trash2 size={14} />
        Excluir selecionados
      </Button>
    </div>
  )
}
