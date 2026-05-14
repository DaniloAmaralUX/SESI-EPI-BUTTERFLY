import { type Table } from '@tanstack/react-table'
import { Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { epis } from '../data/epis'
import { type Epi } from '../data/schema'

type Props = { table: Table<Epi> }

export function DataTableBulkActions({ table }: Props) {
  const selectedRows = table.getFilteredSelectedRowModel().rows

  if (selectedRows.length === 0) return null

  const handleBulkDelete = () => {
    const ids = new Set(selectedRows.map((r) => r.original.id))
    for (let i = epis.length - 1; i >= 0; i--) {
      if (ids.has(epis[i].id)) epis.splice(i, 1)
    }
    table.resetRowSelection()
    toast.success(`${ids.size} EPI(s) excluído(s) com sucesso.`)
  }

  return (
    <div className='fixed bottom-4 start-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-lg border bg-background px-4 py-3 shadow-lg'>
      <span className='text-sm text-muted-foreground'>
        {selectedRows.length} EPI(s) selecionado(s)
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
