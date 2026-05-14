import { Link } from '@tanstack/react-router'
import { UserRoundX } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { type RegistroWizardData } from '../types'

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

type Props = {
  collaborator: RegistroWizardData['collaborator']
  ges: string
  onClear: () => void
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className='space-y-1'>
      <dt className='text-xs text-muted-foreground'>{label}</dt>
      <dd className='font-medium text-foreground'>{value || '—'}</dd>
    </div>
  )
}

export function ColaboradorSummaryCard({
  collaborator,
  ges,
  onClear,
}: Props) {
  const setorLabel =
    collaborator.setor && ges
      ? `${collaborator.setor} · GES: ${ges}`
      : collaborator.setor || '—'

  return (
    <Card>
      <CardContent className='space-y-6 p-6'>
        <div className='flex flex-wrap items-center gap-4'>
          <Avatar className='size-12'>
            <AvatarFallback>
              {initialsOf(collaborator.name)}
            </AvatarFallback>
          </Avatar>
          <div className='flex min-w-0 flex-1 flex-col gap-1'>
            <h3 className='text-lg font-semibold leading-tight'>
              {collaborator.name}
            </h3>
            <Badge variant='secondary' className='w-fit font-mono'>
              Mat. {collaborator.registration}
            </Badge>
          </div>
          <Button
            variant='ghost'
            size='sm'
            onClick={onClear}
            aria-label='Trocar colaborador selecionado'
            className='gap-2'
          >
            <UserRoundX className='size-4' />
            Trocar colaborador
          </Button>
        </div>

        <dl className='grid grid-cols-2 gap-4 lg:grid-cols-3'>
          <InfoItem label='Função' value={collaborator.role} />
          <InfoItem label='Entidade' value={collaborator.entity} />
          <InfoItem label='Unidade' value={collaborator.unit} />
          <InfoItem label='Setor' value={setorLabel} />
          <InfoItem
            label='Data de admissão'
            value={collaborator.admissionDate}
          />
        </dl>

        <Separator />

        <div className='space-y-3'>
          <div className='flex items-baseline justify-between gap-2'>
            <h4 className='text-sm font-medium text-muted-foreground'>
              Tamanhos cadastrados
            </h4>
            <Link
              to='/colaboradores'
              className='text-xs text-muted-foreground hover:text-primary hover:underline'
            >
              Atualizar em Colaboradores →
            </Link>
          </div>
          <dl className='grid grid-cols-2 gap-4 sm:grid-cols-4'>
            <InfoItem label='Camiseta' value={collaborator.shirtSize} />
            <InfoItem label='Calça' value={collaborator.pantsSize} />
            <InfoItem label='Calçado' value={collaborator.shoesSize} />
            <InfoItem label='Luva' value={collaborator.gloveSize} />
          </dl>
        </div>
      </CardContent>
    </Card>
  )
}
