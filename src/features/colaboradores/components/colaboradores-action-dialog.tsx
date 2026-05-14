import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { HardHat } from 'lucide-react'
import { toast } from 'sonner'
import { getEpisDoSetor } from '@/features/epis/data/setor-epi'
import { DatePicker } from '@/components/date-picker'
import { SelectDropdown } from '@/components/select-dropdown'
import { Badge } from '@/components/ui/badge'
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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { statusOptions, unidadeOptions } from '../data/data'
import { adicionarMovimento } from '../data/historico-mock'
import {
  type MovimentoTipo,
} from '../data/historico-schema'
import {
  getGesPorSetor,
  getSetoresByUnidade,
} from '../data/organizacao'
import {
  type Colaborador,
  type ColaboradorForm,
  colaboradorFormSchema,
} from '../data/schema'

type Props = {
  currentRow?: Colaborador
  open: boolean
  onOpenChange: (open: boolean) => void
}

function formatCpfInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (digits.length <= 3) return digits
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`
  if (digits.length <= 9)
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`
}

export function ColaboradoresActionDialog({ currentRow, open, onOpenChange }: Props) {
  const isEdit = !!currentRow

  const form = useForm<ColaboradorForm>({
    resolver: zodResolver(colaboradorFormSchema),
    defaultValues: {
      nomeCompleto: '',
      cpf: '',
      matricula: '',
      funcao: '',
      setor: '',
      unidade: '',
      ges: undefined,
      dataAdmissao: undefined,
      status: 'ativo',
    },
  })

  const unidadeAtual = form.watch('unidade')
  const setorAtual = form.watch('setor')
  const setoresDisponiveis = unidadeAtual ? getSetoresByUnidade(unidadeAtual) : []
  const episDoSetor =
    unidadeAtual && setorAtual ? getEpisDoSetor(unidadeAtual, setorAtual) : []

  useEffect(() => {
    if (isEdit && currentRow) {
      form.reset({
        nomeCompleto: currentRow.nomeCompleto,
        cpf: currentRow.cpf,
        matricula: currentRow.matricula,
        funcao: currentRow.funcao,
        setor: currentRow.setor,
        unidade: currentRow.unidade,
        ges: currentRow.ges,
        dataAdmissao: currentRow.dataAdmissao,
        status: currentRow.status,
      })
    } else {
      form.reset({
        nomeCompleto: '',
        cpf: '',
        matricula: '',
        funcao: '',
        setor: '',
        unidade: '',
        ges: undefined,
        dataAdmissao: undefined,
        status: 'ativo',
      })
    }
  }, [isEdit, currentRow, form])

  const onSubmit = (values: ColaboradorForm) => {
    if (isEdit && currentRow) {
      const novosEventos: MovimentoTipo[] = []
      if (values.unidade !== currentRow.unidade || values.setor !== currentRow.setor) {
        novosEventos.push('TRANSFERENCIA')
      }
      if (values.funcao !== currentRow.funcao) {
        novosEventos.push('MUDANCA_FUNCAO')
      }
      if (values.status === 'inativo' && currentRow.status !== 'inativo') {
        novosEventos.push('DESLIGAMENTO')
      }
      const agora = new Date()
      novosEventos.forEach((tipo, idx) => {
        adicionarMovimento({
          id: `sess-${currentRow.id}-${agora.getTime()}-${idx}`,
          colaboradorId: currentRow.id,
          timestamp: agora,
          tipo,
          unidadeAnterior:
            tipo === 'TRANSFERENCIA' ? currentRow.unidade : undefined,
          unidadeNova: tipo === 'TRANSFERENCIA' ? values.unidade : undefined,
          setorAnterior:
            tipo === 'TRANSFERENCIA' ? currentRow.setor : undefined,
          setorNovo: tipo === 'TRANSFERENCIA' ? values.setor : undefined,
          funcaoAnterior:
            tipo === 'MUDANCA_FUNCAO' ? currentRow.funcao : undefined,
          funcaoNova: tipo === 'MUDANCA_FUNCAO' ? values.funcao : undefined,
          motivo: 'Registro feito pelo usuário durante a sessão',
        })
      })
    }
    form.reset()
    onOpenChange(false)
    toast.success(
      isEdit ? 'Colaborador atualizado com sucesso!' : 'Colaborador cadastrado com sucesso!'
    )
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        form.reset()
        onOpenChange(state)
      }}
    >
      <DialogContent className='sm:max-w-lg'>
        <DialogHeader className='text-start'>
          <DialogTitle className='text-balance'>
            {isEdit ? 'Editar Colaborador' : 'Novo Colaborador'}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? 'Atualize os dados do colaborador abaixo.'
              : 'Preencha os dados do novo colaborador.'}
          </DialogDescription>
        </DialogHeader>

        <div className='max-h-[calc(100dvh-14rem)] overflow-y-auto px-1'>
          <Form {...form}>
            <form
              id='colaborador-form'
              onSubmit={form.handleSubmit(onSubmit)}
              className='space-y-4'
            >
              <FormField
                control={form.control}
                name='nomeCompleto'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome completo</FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Ex: João da Silva'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='cpf'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CPF</FormLabel>
                    <FormControl>
                      <Input
                        placeholder='000.000.000-00'
                        autoComplete='off'
                        className='tabular-nums'
                        value={field.value}
                        onChange={(e) =>
                          field.onChange(formatCpfInput(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='matricula'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Matrícula</FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Ex: 00472'
                        autoComplete='off'
                        className='tabular-nums'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='funcao'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Função</FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Ex: Operador de Máquinas'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='unidade'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unidade</FormLabel>
                    <FormControl>
                      <SelectDropdown
                        defaultValue={field.value}
                        onValueChange={(value) => {
                          field.onChange(value)
                          form.setValue('setor', '')
                          form.setValue('ges', undefined as unknown as never)
                        }}
                        placeholder='Selecione a unidade'
                        items={unidadeOptions.map((u) => ({
                          label: u.label,
                          value: u.value,
                        }))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='setor'
                key={`setor-${unidadeAtual}`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Setor</FormLabel>
                    <FormControl>
                      <SelectDropdown
                        defaultValue={field.value}
                        onValueChange={(value) => {
                          field.onChange(value)
                          const gesDoSetor = getGesPorSetor(unidadeAtual, value)
                          if (gesDoSetor) form.setValue('ges', gesDoSetor)
                        }}
                        placeholder={
                          unidadeAtual
                            ? 'Selecione o setor'
                            : 'Escolha a unidade primeiro'
                        }
                        disabled={!unidadeAtual}
                        items={setoresDisponiveis.map((s) => ({
                          label: s.nome,
                          value: s.nome,
                        }))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='ges'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Grupo de exposição</FormLabel>
                    <FormControl>
                      <Input
                        className='bg-muted/50'
                        placeholder='Definido automaticamente pelo setor'
                        value={field.value ?? ''}
                        readOnly
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='dataAdmissao'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Data de admissão</FormLabel>
                    <FormControl>
                      <DatePicker
                        selected={field.value}
                        onSelect={field.onChange}
                        placeholder='Selecione a data'
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {episDoSetor.length > 0 && (
                <div className='rounded-md border border-dashed bg-muted/30 px-4 py-3'>
                  <div className='flex items-center gap-2 text-xs font-medium text-muted-foreground'>
                    <HardHat size={14} />
                    EPIs pré-vinculados a este setor ({episDoSetor.length})
                  </div>
                  <div className='mt-2 flex flex-wrap gap-1.5'>
                    {episDoSetor.slice(0, 8).map((e) => (
                      <Badge
                        key={e.id}
                        variant='outline'
                        className='text-xs font-normal'
                      >
                        {e.description}
                      </Badge>
                    ))}
                    {episDoSetor.length > 8 && (
                      <Badge variant='outline' className='text-xs font-normal'>
                        +{episDoSetor.length - 8}
                      </Badge>
                    )}
                  </div>
                  <p className='mt-2 text-[11px] text-muted-foreground'>
                    Esses EPIs aparecerão automaticamente no fluxo de registro
                    de entrega.
                  </p>
                </div>
              )}

              {isEdit && (
                <FormField
                  control={form.control}
                  name='status'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <FormControl>
                        <SelectDropdown
                          defaultValue={field.value}
                          onValueChange={field.onChange}
                          placeholder='Selecione o status'
                          items={statusOptions.map((s) => ({
                            label: s.label,
                            value: s.value,
                          }))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </form>
          </Form>
        </div>

        <DialogFooter className='gap-2'>
          <DialogClose asChild>
            <Button variant='outline'>Cancelar</Button>
          </DialogClose>
          <Button type='submit' form='colaborador-form'>
            {isEdit ? 'Salvar alterações' : 'Cadastrar colaborador'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
