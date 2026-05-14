import { type ColumnDef } from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '@/components/data-table'
import { LongText } from '@/components/long-text'
import { statusColors, tipoColors } from '../data/data'
import { type Epi } from '../data/schema'
import { DataTableRowActions } from './data-table-row-actions'

export const episColumns: ColumnDef<Epi>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label='Selecionar tudo'
        className='translate-y-[2px]'
      />
    ),
    meta: {
      className: cn('max-md:sticky start-0 z-10 rounded-tl-[inherit]'),
    },
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label='Selecionar linha'
        className='translate-y-[2px]'
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'nome',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Nome' />
    ),
    cell: ({ row }) => (
      <LongText className='max-w-56 ps-2 font-medium'>
        {row.getValue('nome')}
      </LongText>
    ),
    meta: {
      className: cn(
        'drop-shadow-[0_1px_2px_rgb(0_0_0_/_0.1)] dark:drop-shadow-[0_1px_2px_rgb(255_255_255_/_0.1)]',
        'ps-0.5 max-md:sticky start-6 @4xl/content:table-cell @4xl/content:drop-shadow-none'
      ),
    },
    enableHiding: false,
  },
  {
    accessorKey: 'tipo',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Tipo' />
    ),
    cell: ({ row }) => {
      const tipo = row.getValue('tipo') as Epi['tipo']
      const color = tipoColors.get(tipo)
      return (
        <Badge variant='outline' className={cn('text-xs', color)}>
          {tipo}
        </Badge>
      )
    },
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
    enableSorting: false,
  },
  {
    accessorKey: 'ca',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='CA' />
    ),
    cell: ({ row }) => (
      <div className='font-mono text-sm'>{row.getValue('ca')}</div>
    ),
  },
  {
    accessorKey: 'fabricante',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Fabricante' />
    ),
    cell: ({ row }) => (
      <LongText className='max-w-40'>{row.getValue('fabricante')}</LongText>
    ),
  },
  {
    accessorKey: 'validadeCa',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Validade CA' />
    ),
    cell: ({ row }) => {
      const date = row.getValue('validadeCa') as Date
      return (
        <div className='text-sm text-nowrap'>
          {date.toLocaleDateString('pt-BR')}
        </div>
      )
    },
  },
  {
    id: 'vidaUtil',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Vida útil' />
    ),
    accessorFn: (row) => `${row.vidaUtilValor} ${row.vidaUtilUnidade}`,
    cell: ({ row }) => (
      <div className='text-sm text-nowrap'>
        {row.original.vidaUtilValor} {row.original.vidaUtilUnidade}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'unidadeMedida',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Un. medida' />
    ),
    cell: ({ row }) => (
      <Badge variant='outline' className='text-xs'>
        {row.getValue('unidadeMedida')}
      </Badge>
    ),
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
    enableSorting: false,
  },
  {
    accessorKey: 'necessitaTreinamento',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Treinamento' />
    ),
    cell: ({ row }) => {
      const v = row.getValue('necessitaTreinamento') as boolean
      return (
        <Badge variant={v ? 'warning' : 'neutral'} className='text-xs'>
          {v ? 'Sim' : 'Não'}
        </Badge>
      )
    },
    filterFn: (row, id, value) => {
      const v = row.getValue(id) as boolean
      const key = v ? 'sim' : 'nao'
      return (value as string[]).includes(key)
    },
    enableSorting: false,
  },
  {
    accessorKey: 'status',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Status' />
    ),
    cell: ({ row }) => {
      const status = row.getValue('status') as Parameters<typeof statusColors.get>[0]
      const badgeColor = statusColors.get(status)
      return (
        <Badge variant='outline' className={cn('capitalize', badgeColor)}>
          {status}
        </Badge>
      )
    },
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
    enableHiding: false,
    enableSorting: false,
  },
  {
    id: 'actions',
    cell: DataTableRowActions,
  },
]
