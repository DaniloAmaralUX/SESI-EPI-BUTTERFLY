import type { LucideIcon } from 'lucide-react'
import { Inbox } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type EmptyStateProps = {
  icon?: LucideIcon
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
  /** Quando true, renderiza sem Card (para uso dentro de TableCell, etc.) */
  inline?: boolean
}

function Body({
  Icon,
  title,
  description,
  action,
}: {
  Icon: LucideIcon
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div
      role='status'
      className='flex flex-col items-center justify-center gap-3 px-6 py-12 text-center'
    >
      <div className='rounded-full bg-muted p-3'>
        <Icon className='size-6 text-muted-foreground' aria-hidden='true' />
      </div>
      <div className='space-y-1'>
        <h3 className='text-sm font-medium'>{title}</h3>
        {description && (
          <p className='max-w-md text-sm text-muted-foreground'>{description}</p>
        )}
      </div>
      {action}
    </div>
  )
}

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
  inline = false,
}: EmptyStateProps) {
  const body = (
    <Body Icon={Icon} title={title} description={description} action={action} />
  )

  if (inline) {
    return <div className={cn(className)}>{body}</div>
  }

  return (
    <Card className={cn('border-dashed', className)}>
      <CardContent className='p-0'>{body}</CardContent>
    </Card>
  )
}
