import { AlertTriangle } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type ErrorStateProps = {
  title?: string
  description?: string
  onRetry?: () => void
  className?: string
}

export function ErrorState({
  title = 'Algo deu errado',
  description = 'Não foi possível carregar os dados. Tente novamente.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <Alert variant='destructive' className={cn(className)}>
      <AlertTriangle aria-hidden='true' />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className='flex flex-col gap-3'>
        <span>{description}</span>
        {onRetry && (
          <Button
            variant='outline'
            size='sm'
            onClick={onRetry}
            className='w-fit'
          >
            Tentar novamente
          </Button>
        )}
      </AlertDescription>
    </Alert>
  )
}
