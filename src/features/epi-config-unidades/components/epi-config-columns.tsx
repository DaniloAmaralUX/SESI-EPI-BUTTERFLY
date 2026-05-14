import { type ColumnDef } from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import { DataTableColumnHeader } from '@/components/data-table'
import { type Epi } from '@/features/epis/data/schema'

export const epiConfigColumns: ColumnDef<Epi>[] = [
  {
    accessorKey: 'nome',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='EPI' />
    ),
    cell: ({ row }) => (
      <div>
        <div className='font-medium'>{row.original.nome}</div>
        <div className='text-xs text-muted-foreground'>CA {row.original.ca}</div>
      </div>
    ),
    meta: {
      className: cn('sticky left-0 z-10 min-w-56'),
    },
    filterFn: (row, _id, value) => {
      const nome = row.original.nome.toLowerCase()
      return nome.includes(String(value).toLowerCase())
    },
    enableHiding: false,
  },
  {
    id: 'padrao',
    header: 'Padrão',
    cell: ({ row }) => (
      <span className='text-sm text-muted-foreground tabular-nums'>
        {row.original.vidaUtilValor} {row.original.vidaUtilUnidade}
      </span>
    ),
    meta: { className: 'min-w-32' },
    enableSorting: false,
    enableHiding: false,
  },
  {
    id: 'unidade',
    accessorFn: () => '',
    filterFn: () => true,
    enableHiding: true,
    enableSorting: false,
  },
]
