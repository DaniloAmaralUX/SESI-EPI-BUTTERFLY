import { useEffect, useMemo, useState } from 'react'
import { getRouteApi } from '@tanstack/react-router'
import {
  type SortingState,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { Pencil, SlidersHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTableUrlState } from '@/hooks/use-table-url-state'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DataTablePagination, DataTableToolbar } from '@/components/data-table'
import { EmptyState } from '@/components/empty-state'
import { unidades } from '@/features/colaboradores/data/organizacao'
import { getConfigPorEpiUnidade } from '@/features/epis/data/epi-unidade-config'
import { epis } from '@/features/epis/data/epis'
import { EditarConfigDialog } from './components/editar-config-dialog'
import { epiConfigColumns as columns } from './components/epi-config-columns'

const route = getRouteApi('/_authenticated/epi-config-unidades')

const unidadeOptions = unidades.map((u) => ({ label: u.nome, value: u.id }))

export function EpiConfigUnidades() {
  const search = route.useSearch()
  const navigate = route.useNavigate()

  const [editing, setEditing] = useState<{
    epiId: string
    unidadeId: string
  } | null>(null)
  const [configsVersion, setConfigsVersion] = useState(0)
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    unidade: false,
  })

  const {
    columnFilters,
    onColumnFiltersChange,
    pagination,
    onPaginationChange,
    ensurePageInRange,
  } = useTableUrlState({
    search,
    navigate,
    pagination: { defaultPage: 1, defaultPageSize: 10 },
    globalFilter: { enabled: false },
    columnFilters: [
      { columnId: 'nome', searchKey: 'nome', type: 'string' },
      { columnId: 'unidade', searchKey: 'unidade', type: 'array' },
    ],
  })

  const table = useReactTable({
    data: epis,
    columns,
    state: { sorting, pagination, columnFilters, columnVisibility },
    enableRowSelection: false,
    onSortingChange: setSorting,
    onColumnFiltersChange,
    onPaginationChange,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  })

  useEffect(() => {
    ensurePageInRange(table.getPageCount())
  }, [table, ensurePageInRange])

  const unidadeFilter = table.getColumn('unidade')?.getFilterValue() as
    | string[]
    | undefined

  const unidadesSelecionadas = useMemo(() => {
    if (!unidadeFilter || unidadeFilter.length === 0) return unidades
    return unidades.filter((u) => unidadeFilter.includes(u.id))
  }, [unidadeFilter])

  return (
    <>
      <Header fixed>
        <Search />
        <div className='ms-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main className='flex flex-1 flex-col gap-4 sm:gap-6'>
        <div className='flex flex-wrap items-end justify-between gap-2'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight text-balance'>
              Vida útil de EPIs por unidade
            </h2>
            <p className='text-muted-foreground'>
              Personalize o tempo de troca de cada EPI conforme a unidade. O
              valor padrão do EPI é usado quando não há configuração específica.
            </p>
          </div>
        </div>

        <div
          className={cn(
            'max-sm:has-[div[role="toolbar"]]:mb-16',
            'flex flex-1 flex-col gap-4'
          )}
        >
          <DataTableToolbar
            table={table}
            searchPlaceholder='Buscar EPI por nome...'
            searchKey='nome'
            filters={[
              {
                columnId: 'unidade',
                title: 'Unidade',
                options: unidadeOptions,
              },
            ]}
          />

          <div className='overflow-hidden rounded-md border'>
            <div className='overflow-x-auto'>
              <Table aria-label='Vida útil de EPIs por unidade'>
                <TableHeader>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id} className='group/row'>
                      {headerGroup.headers.map((header) => (
                        <TableHead
                          key={header.id}
                          colSpan={header.colSpan}
                          className={cn(
                            'bg-background group-hover/row:bg-muted group-data-[state=selected]/row:bg-muted',
                            header.column.columnDef.meta?.className
                          )}
                        >
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      ))}
                      {unidadesSelecionadas.map((u) => (
                        <TableHead
                          key={u.id}
                          scope='col'
                          className='min-w-32 bg-background text-center group-hover/row:bg-muted'
                        >
                          {u.nome}
                        </TableHead>
                      ))}
                    </TableRow>
                  ))}
                </TableHeader>
                <TableBody>
                  {table.getRowModel().rows?.length ? (
                    table.getRowModel().rows.map((row) => (
                      <TableRow key={row.id} className='group/row'>
                        {row.getVisibleCells().map((cell) => (
                          <TableCell
                            key={cell.id}
                            className={cn(
                              'bg-background group-hover/row:bg-muted group-data-[state=selected]/row:bg-muted',
                              cell.column.columnDef.meta?.className
                            )}
                          >
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </TableCell>
                        ))}
                        {unidadesSelecionadas.map((u) => {
                          void configsVersion
                          const cfg = getConfigPorEpiUnidade(
                            row.original.id,
                            u.id
                          )
                          return (
                            <TableCell
                              key={u.id}
                              className='bg-background text-center group-hover/row:bg-muted'
                            >
                              {cfg ? (
                                <Button
                                  variant='outline'
                                  size='sm'
                                  onClick={() =>
                                    setEditing({
                                      epiId: row.original.id,
                                      unidadeId: u.id,
                                    })
                                  }
                                  className='h-7 gap-1.5 border-primary/30 bg-primary/5 text-xs text-primary tabular-nums hover:bg-primary/10 hover:text-primary'
                                >
                                  <Pencil size={11} />
                                  {cfg.vidaUtilValor} {cfg.vidaUtilUnidade}
                                </Button>
                              ) : (
                                <Button
                                  variant='ghost'
                                  size='sm'
                                  onClick={() =>
                                    setEditing({
                                      epiId: row.original.id,
                                      unidadeId: u.id,
                                    })
                                  }
                                  className='h-7 text-xs text-muted-foreground hover:text-primary'
                                >
                                  usar padrão
                                </Button>
                              )}
                            </TableCell>
                          )
                        })}
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={2 + unidadesSelecionadas.length}
                        className='p-0'
                      >
                        <EmptyState
                          inline
                          icon={SlidersHorizontal}
                          title='Nenhum EPI encontrado'
                          description='Ajuste os filtros para localizar um EPI.'
                        />
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          <DataTablePagination table={table} className='mt-auto' />

          <div className='flex items-center gap-2 text-xs text-muted-foreground'>
            <Badge
              variant='outline'
              className='border-primary/30 bg-primary/5 text-primary'
            >
              valor personalizado
            </Badge>
            <span>· clique em uma célula para editar.</span>
          </div>
        </div>
      </Main>

      {editing && (
        <EditarConfigDialog
          epiId={editing.epiId}
          unidadeId={editing.unidadeId}
          onClose={() => {
            setEditing(null)
            setConfigsVersion((v) => v + 1)
          }}
        />
      )}
    </>
  )
}
