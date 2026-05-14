import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { DatePicker } from '@/components/date-picker'
import { SelectDropdown } from '@/components/select-dropdown'
import { Button } from '@/components/ui/button'
import {
  Dialog,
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
import { Switch } from '@/components/ui/switch'
import {
  statusOptions,
  tipoOptions,
  unidadeMedidaOptions,
  vidaUtilUnidadeOptions,
} from '../data/data'
import { epis } from '../data/epis'
import {
  type Epi,
  type EpiForm,
  epiFormSchema,
} from '../data/schema'

type Props = {
  currentRow?: Epi
  open: boolean
  onOpenChange: (open: boolean) => void
}

const emptyValues: EpiForm = {
  nome: '',
  tipo: undefined as unknown as EpiForm['tipo'],
  ca: '',
  fabricante: '',
  validadeCa: undefined as unknown as Date,
  vidaUtilValor: undefined as unknown as number,
  vidaUtilUnidade: 'meses',
  unidadeMedida: 'un',
  necessitaTreinamento: false,
  status: 'ativo',
}

export function EpisActionDialog({ currentRow, open, onOpenChange }: Props) {
  const isEdit = !!currentRow

  const form = useForm<EpiForm>({
    resolver: zodResolver(epiFormSchema),
    defaultValues: emptyValues,
  })

  useEffect(() => {
    if (isEdit && currentRow) {
      form.reset({
        nome: currentRow.nome,
        tipo: currentRow.tipo,
        ca: currentRow.ca,
        fabricante: currentRow.fabricante,
        validadeCa: currentRow.validadeCa,
        vidaUtilValor: currentRow.vidaUtilValor,
        vidaUtilUnidade: currentRow.vidaUtilUnidade,
        unidadeMedida: currentRow.unidadeMedida,
        necessitaTreinamento: currentRow.necessitaTreinamento,
        status: currentRow.status,
      })
    } else {
      form.reset(emptyValues)
    }
  }, [isEdit, currentRow, form])

  const onSubmit = (values: EpiForm) => {
    if (isEdit && currentRow) {
      const idx = epis.findIndex((e) => e.id === currentRow.id)
      if (idx >= 0) {
        epis[idx] = {
          ...currentRow,
          ...values,
          status: values.status ?? currentRow.status,
          updatedAt: new Date(),
        }
      }
    } else {
      epis.unshift({
        id: crypto.randomUUID(),
        nome: values.nome,
        tipo: values.tipo,
        ca: values.ca,
        fabricante: values.fabricante,
        validadeCa: values.validadeCa,
        vidaUtilValor: values.vidaUtilValor,
        vidaUtilUnidade: values.vidaUtilUnidade,
        unidadeMedida: values.unidadeMedida,
        necessitaTreinamento: values.necessitaTreinamento,
        status: values.status ?? 'ativo',
        createdAt: new Date(),
        updatedAt: new Date(),
      })
    }

    form.reset()
    onOpenChange(false)
    toast.success(
      isEdit ? 'EPI atualizado com sucesso!' : 'EPI cadastrado com sucesso!'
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
          <DialogTitle>{isEdit ? 'Editar EPI' : 'Novo EPI'}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? 'Atualize os dados do EPI abaixo.'
              : 'Preencha os dados do novo EPI.'}
          </DialogDescription>
        </DialogHeader>

        <div className='max-h-[60vh] w-[calc(100%+0.75rem)] overflow-y-auto py-1 pe-3'>
          <Form {...form}>
            <form
              id='epi-form'
              onSubmit={form.handleSubmit(onSubmit)}
              className='space-y-4 px-0.5'
            >
              <FormField
                control={form.control}
                name='nome'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center gap-x-4 gap-y-1 space-y-0'>
                    <FormLabel className='col-span-2 text-end'>Nome</FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Ex: Capacete de Segurança Aba Frontal'
                        className='col-span-4'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='tipo'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center gap-x-4 gap-y-1 space-y-0'>
                    <FormLabel className='col-span-2 text-end'>Tipo</FormLabel>
                    <FormControl>
                      <SelectDropdown
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                        placeholder='Selecione o tipo'
                        className='col-span-4'
                        items={tipoOptions.map((t) => ({
                          label: t.label,
                          value: t.value,
                        }))}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='ca'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center gap-x-4 gap-y-1 space-y-0'>
                    <FormLabel className='col-span-2 text-end'>CA</FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Ex: 31469'
                        className='col-span-4'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='fabricante'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center gap-x-4 gap-y-1 space-y-0'>
                    <FormLabel className='col-span-2 text-end'>Fabricante</FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Ex: 3M do Brasil'
                        className='col-span-4'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='validadeCa'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center gap-x-4 gap-y-1 space-y-0'>
                    <FormLabel className='col-span-2 text-end'>Validade do CA</FormLabel>
                    <FormControl>
                      <div className='col-span-4'>
                        <DatePicker
                          selected={field.value}
                          onSelect={field.onChange}
                          placeholder='Selecione a data'
                        />
                      </div>
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />

              <FormItem className='grid grid-cols-6 items-center gap-x-4 gap-y-1 space-y-0'>
                <FormLabel className='col-span-2 text-end'>Vida útil</FormLabel>
                <FormField
                  control={form.control}
                  name='vidaUtilValor'
                  render={({ field }) => (
                    <FormControl>
                      <Input
                        type='number'
                        min={1}
                        placeholder='Ex: 12'
                        className='col-span-2'
                        autoComplete='off'
                        value={field.value ?? ''}
                        onChange={(e) =>
                          field.onChange(
                            e.target.value === '' ? undefined : Number(e.target.value)
                          )
                        }
                      />
                    </FormControl>
                  )}
                />
                <FormField
                  control={form.control}
                  name='vidaUtilUnidade'
                  render={({ field }) => (
                    <FormControl>
                      <SelectDropdown
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                        placeholder='Unidade'
                        className='col-span-2'
                        items={vidaUtilUnidadeOptions.map((u) => ({
                          label: u.label,
                          value: u.value,
                        }))}
                      />
                    </FormControl>
                  )}
                />
                <FormMessage className='col-span-4 col-start-3' />
              </FormItem>

              <FormField
                control={form.control}
                name='unidadeMedida'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center gap-x-4 gap-y-1 space-y-0'>
                    <FormLabel className='col-span-2 text-end'>Unidade de medida</FormLabel>
                    <FormControl>
                      <SelectDropdown
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                        placeholder='Selecione a unidade'
                        className='col-span-4'
                        items={unidadeMedidaOptions.map((u) => ({
                          label: u.label,
                          value: u.value,
                        }))}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='necessitaTreinamento'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center gap-x-4 gap-y-1 space-y-0'>
                    <FormLabel
                      className='col-span-2 text-end'
                      htmlFor='necessita-treinamento'
                    >
                      Necessita treinamento?
                    </FormLabel>
                    <FormControl>
                      <div className='col-span-4 flex items-center gap-2'>
                        <Switch
                          id='necessita-treinamento'
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                        <span className='text-sm text-muted-foreground'>
                          {field.value ? 'Sim' : 'Não'}
                        </span>
                      </div>
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />

              {isEdit && (
                <FormField
                  control={form.control}
                  name='status'
                  render={({ field }) => (
                    <FormItem className='grid grid-cols-6 items-center gap-x-4 gap-y-1 space-y-0'>
                      <FormLabel className='col-span-2 text-end'>Status</FormLabel>
                      <FormControl>
                        <SelectDropdown
                          defaultValue={field.value}
                          onValueChange={field.onChange}
                          placeholder='Selecione o status'
                          className='col-span-4'
                          items={statusOptions.map((s) => ({
                            label: s.label,
                            value: s.value,
                          }))}
                        />
                      </FormControl>
                      <FormMessage className='col-span-4 col-start-3' />
                    </FormItem>
                  )}
                />
              )}
            </form>
          </Form>
        </div>

        <DialogFooter>
          <Button type='submit' form='epi-form'>
            {isEdit ? 'Salvar alterações' : 'Cadastrar EPI'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
