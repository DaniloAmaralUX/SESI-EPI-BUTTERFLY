import { Upload, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useColaboradores } from './colaboradores-provider'

export function ColaboradoresPrimaryButtons() {
  const { setOpen } = useColaboradores()

  return (
    <div className='flex gap-2'>
      <Button
        variant='outline'
        className='gap-2'
        onClick={() => setOpen('import')}
      >
        <Upload size={16} />
        Importar
      </Button>
      <Button size='lg' className='gap-2' onClick={() => setOpen('add')}>
        <UserPlus size={16} />
        Novo colaborador
      </Button>
    </div>
  )
}
