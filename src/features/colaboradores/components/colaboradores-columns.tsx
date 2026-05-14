import { type ColumnDef } from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '@/components/data-table'
import { LongText } from '@/components/long-text'
import { gesColors, statusColors } from '../data/data'
import { type Colaborador } from '../data/schema'
import { DataTableRowActions } from './data-table-row-actions'

export const colaboradoresColumns: ColumnDef<Colaborador>[] = [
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
    accessorKey: 'nomeCompleto',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Nome Completo' />
    ),
    cell: ({ row }) => (
      <LongText className='max-w-48 ps-2'>{row.getValue('nomeCompleto')}</LongText>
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
    accessorKey: 'matricula',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Matrícula' />
    ),
    cell: ({ row }) => (
      <div className='font-mono text-sm'>{row.getValue('matricula')}</div>
    ),
  },
  {
    accessorKey: 'funcao',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Função' />
    ),
    cell: ({ row }) => (
      <LongText className='max-w-36'>{row.getValue('funcao')}</LongText>
    ),
  },
  {
    accessorKey: 'unidade',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Unidade' />
    ),
    cell: ({ row }) => (
      <LongText className='max-w-36'>{row.getValue('unidade')}</LongText>
    ),
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
    enableSorting: false,
  },
  {
    accessorKey: 'ges',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='GES' />
    ),
    cell: ({ row }) => {
      const ges = row.getValue('ges') as string
      const color = gesColors.get(ges as Parameters<typeof gesColors.get>[0])
      return (
        <Badge variant='outline' className={cn('text-xs', color)}>
          {ges}
        </Badge>
      )
    },
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
    enableSorting: false,
  },
  {
    accessorKey: 'dataAdmissao',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Admissão' />
    ),
    cell: ({ row }) => {
      const date = row.getValue('dataAdmissao') as Date
      return (
        <div className='text-sm text-nowrap'>
          {date.toLocaleDateString('pt-BR')}
        </div>
      )
    },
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
