import { useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { toast } from 'sonner'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { type Colaborador } from '../data/schema'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRow: Colaborador
}

export function ColaboradoresDeleteDialog({ open, onOpenChange, currentRow }: Props) {
  const [value, setValue] = useState('')

  const handleDelete = () => {
    if (value.trim() !== currentRow.matricula) return

    onOpenChange(false)
    setValue('')
    toast.success(`Colaborador "${currentRow.nomeCompleto}" excluído com sucesso.`)
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={(state) => {
        setValue('')
        onOpenChange(state)
      }}
      handleConfirm={handleDelete}
      disabled={value.trim() !== currentRow.matricula}
      title={
        <span className='text-destructive'>
          <AlertTriangle
            className='me-1 inline-block stroke-destructive'
            size={18}
          />{' '}
          Excluir Colaborador
        </span>
      }
      desc={
        <div className='space-y-4'>
          <p>
            Tem certeza que deseja excluir{' '}
            <span className='font-bold'>{currentRow.nomeCompleto}</span>?
            <br />
            Esta ação é irreversível.
          </p>

          <Label className='my-2 flex flex-col gap-1.5'>
            <span>
              Digite a matrícula{' '}
              <span className='font-mono font-bold'>{currentRow.matricula}</span>{' '}
              para confirmar:
            </span>
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder='Digite a matrícula para confirmar'
              autoComplete='off'
            />
          </Label>

          <Alert variant='destructive'>
            <AlertTitle>Atenção!</AlertTitle>
            <AlertDescription>
              Esta operação não poderá ser desfeita.
            </AlertDescription>
          </Alert>
        </div>
      }
      confirmText='Excluir'
      destructive
    />
  )
}
