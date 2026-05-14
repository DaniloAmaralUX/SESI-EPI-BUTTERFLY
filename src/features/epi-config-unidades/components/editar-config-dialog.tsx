import { useId, useState } from 'react'
import { RotateCcw, Save } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { unidades } from '@/features/colaboradores/data/organizacao'
import {
  getConfigPorEpiUnidade,
  removerConfig,
  upsertConfig,
} from '@/features/epis/data/epi-unidade-config'
import { epis } from '@/features/epis/data/epis'
import { vidaUtilUnidadeValues } from '@/features/epis/data/schema'

type EditarConfigDialogProps = {
  epiId: string
  unidadeId: string
  onClose: () => void
}

export function EditarConfigDialog({
  epiId,
  unidadeId,
  onClose,
}: EditarConfigDialogProps) {
  const valorId = useId()
  const unidadeMedidaId = useId()

  const epi = epis.find((e) => e.id === epiId)
  const unidade = unidades.find((u) => u.id === unidadeId)
  const existente = getConfigPorEpiUnidade(epiId, unidadeId)

  const [valor, setValor] = useState<number>(
    existente?.vidaUtilValor ?? epi?.vidaUtilValor ?? 1
  )
  const [unidadeMed, setUnidadeMed] = useState<string>(
    existente?.vidaUtilUnidade ?? epi?.vidaUtilUnidade ?? 'meses'
  )

  if (!epi || !unidade) return null

  const handleSave = () => {
    upsertConfig({
      epiId,
      unidadeId,
      vidaUtilValor: Math.max(1, Math.floor(valor || 1)),
      vidaUtilUnidade: unidadeMed as (typeof vidaUtilUnidadeValues)[number],
    })
    toast.success(`Vida útil ajustada para ${epi.nome} em ${unidade.nome}.`)
    onClose()
  }

  const handleReset = () => {
    removerConfig(epiId, unidadeId)
    toast.success(`Configuração removida — usa o padrão do EPI.`)
    onClose()
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className='sm:max-w-md'>
        <DialogHeader className='text-start'>
          <DialogTitle>Vida útil personalizada</DialogTitle>
          <DialogDescription>
            <span className='font-medium text-foreground'>{epi.nome}</span> em{' '}
            <span className='font-medium text-foreground'>{unidade.nome}</span>.
            Padrão do EPI:{' '}
            <span className='font-mono'>
              {epi.vidaUtilValor} {epi.vidaUtilUnidade}
            </span>
            .
          </DialogDescription>
        </DialogHeader>

        <div className='grid grid-cols-2 gap-3 py-2'>
          <div className='grid gap-1.5'>
            <Label htmlFor={valorId} className='text-xs text-muted-foreground'>
              Valor
            </Label>
            <Input
              id={valorId}
              type='number'
              min={1}
              value={String(valor)}
              onChange={(e) => setValor(Number(e.target.value))}
            />
          </div>
          <div className='grid gap-1.5'>
            <Label
              htmlFor={unidadeMedidaId}
              className='text-xs text-muted-foreground'
            >
              Unidade
            </Label>
            <Select value={unidadeMed} onValueChange={setUnidadeMed}>
              <SelectTrigger id={unidadeMedidaId}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {vidaUtilUnidadeValues.map((v) => (
                  <SelectItem key={v} value={v}>
                    {v}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter className='gap-2 sm:justify-between'>
          {existente && (
            <Button
              variant='ghost'
              size='sm'
              onClick={handleReset}
              className='gap-2 text-muted-foreground'
            >
              <RotateCcw size={14} />
              Voltar ao padrão
            </Button>
          )}
          <div className='flex gap-2'>
            <Button variant='outline' onClick={onClose}>
              Cancelar
            </Button>
            <Button onClick={handleSave} className='gap-2'>
              <Save size={14} />
              Salvar
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
