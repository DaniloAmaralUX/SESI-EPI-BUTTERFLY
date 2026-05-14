import { PackagePlus, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useEpis } from './epis-provider'

export function EpisPrimaryButtons() {
  const { setOpen } = useEpis()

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
        <PackagePlus size={16} />
        Novo EPI
      </Button>
    </div>
  )
}
