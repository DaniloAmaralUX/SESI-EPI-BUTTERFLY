import { useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { toast } from 'sonner'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { epis } from '../data/epis'
import { type Epi } from '../data/schema'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRow: Epi
}

export function EpisDeleteDialog({ open, onOpenChange, currentRow }: Props) {
  const [value, setValue] = useState('')

  const handleDelete = () => {
    if (value.trim() !== currentRow.ca) return

    const idx = epis.findIndex((e) => e.id === currentRow.id)
    if (idx >= 0) epis.splice(idx, 1)

    onOpenChange(false)
    setValue('')
    toast.success(`EPI "${currentRow.nome}" excluído com sucesso.`)
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={(state) => {
        setValue('')
        onOpenChange(state)
      }}
      handleConfirm={handleDelete}
      disabled={value.trim() !== currentRow.ca}
      title={
        <span className='text-destructive'>
          <AlertTriangle
            className='me-1 inline-block stroke-destructive'
            size={18}
          />{' '}
          Excluir EPI
        </span>
      }
      desc={
        <div className='space-y-4'>
          <p>
            Tem certeza que deseja excluir{' '}
            <span className='font-bold'>{currentRow.nome}</span>?
            <br />
            Esta ação é irreversível.
          </p>

          <Label className='my-2 flex flex-col gap-1.5'>
            <span>
              Digite o CA{' '}
              <span className='font-mono font-bold'>{currentRow.ca}</span> para
              confirmar:
            </span>
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder='Digite o CA para confirmar'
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
