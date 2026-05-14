import { ArrowRight, Building2, LogOut, UserPlus, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { getHistoricoColaborador } from '../data/historico-mock'
import {
  type MovimentoTipo,
  movimentoTipoLabels,
} from '../data/historico-schema'
import { type Colaborador } from '../data/schema'

type Props = {
  currentRow: Colaborador
  open: boolean
  onOpenChange: (open: boolean) => void
}

const tipoMeta: Record<
  MovimentoTipo,
  { icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  ADMISSAO: { icon: UserPlus, color: 'text-teal-600 bg-teal-100 dark:bg-teal-900/30' },
  TRANSFERENCIA: {
    icon: Building2,
    color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30',
  },
  MUDANCA_FUNCAO: {
    icon: Wrench,
    color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30',
  },
  DESLIGAMENTO: {
    icon: LogOut,
    color: 'text-neutral-600 bg-neutral-200 dark:bg-neutral-800',
  },
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

export function ColaboradoresHistoricoDialog({
  currentRow,
  open,
  onOpenChange,
}: Props) {
  const historico = getHistoricoColaborador(currentRow.id)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-2xl'>
        <DialogHeader className='text-start'>
          <DialogTitle className='text-balance'>
            Histórico de movimentação
          </DialogTitle>
          <DialogDescription>
            Linha do tempo de admissão, transferências, mudanças de função e
            desligamento de{' '}
            <span className='font-medium text-foreground'>
              {currentRow.nomeCompleto}
            </span>
            .
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className='max-h-[calc(100dvh-14rem)] pe-2'>
          <div>
          {historico.length === 0 ? (
            <p className='rounded-md border border-dashed bg-muted/30 p-6 text-center text-sm text-muted-foreground'>
              Nenhuma movimentação registrada.
            </p>
          ) : (
            <ol className='relative space-y-6 border-s ps-6'>
              {historico.map((m) => {
                const meta = tipoMeta[m.tipo]
                const Icon = meta.icon
                return (
                  <li key={m.id} className='relative'>
                    <span
                      className={cn(
                        'absolute -start-9 flex h-7 w-7 items-center justify-center rounded-full ring-4 ring-background',
                        meta.color
                      )}
                    >
                      <Icon className='h-3.5 w-3.5' />
                    </span>
                    <div className='flex flex-col gap-1'>
                      <div className='flex flex-wrap items-baseline gap-x-2'>
                        <h4 className='font-semibold'>
                          {movimentoTipoLabels[m.tipo]}
                        </h4>
                        <span className='text-xs text-muted-foreground'>
                          {formatDate(m.timestamp)}
                        </span>
                      </div>
                      <div className='space-y-1 text-sm text-muted-foreground'>
                        {m.tipo === 'ADMISSAO' && (
                          <p>
                            Entrada na unidade{' '}
                            <span className='font-medium text-foreground'>
                              {m.unidadeNova}
                            </span>{' '}
                            como{' '}
                            <span className='font-medium text-foreground'>
                              {m.funcaoNova}
                            </span>{' '}
                            no setor{' '}
                            <span className='font-medium text-foreground'>
                              {m.setorNovo}
                            </span>
                            .
                          </p>
                        )}
                        {m.tipo === 'TRANSFERENCIA' && (
                          <p className='flex flex-wrap items-center gap-2'>
                            <span>
                              <span className='font-medium text-foreground'>
                                {m.unidadeAnterior}
                              </span>
                              {m.setorAnterior && (
                                <span className='text-xs'>
                                  {' '}
                                  · {m.setorAnterior}
                                </span>
                              )}
                            </span>
                            <ArrowRight className='h-3 w-3' />
                            <span>
                              <span className='font-medium text-foreground'>
                                {m.unidadeNova}
                              </span>
                              {m.setorNovo && (
                                <span className='text-xs'>
                                  {' '}
                                  · {m.setorNovo}
                                </span>
                              )}
                            </span>
                          </p>
                        )}
                        {m.tipo === 'MUDANCA_FUNCAO' && (
                          <p className='flex flex-wrap items-center gap-2'>
                            <span className='font-medium text-foreground'>
                              {m.funcaoAnterior}
                            </span>
                            <ArrowRight className='h-3 w-3' />
                            <span className='font-medium text-foreground'>
                              {m.funcaoNova}
                            </span>
                          </p>
                        )}
                        {m.tipo === 'DESLIGAMENTO' && (
                          <p>Encerramento do vínculo do colaborador.</p>
                        )}
                        {m.motivo && (
                          <p className='text-xs italic'>Motivo: {m.motivo}</p>
                        )}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>
          )}
          </div>
        </ScrollArea>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant='outline'>Fechar</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
