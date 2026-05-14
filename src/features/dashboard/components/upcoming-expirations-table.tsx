import { CalendarClock } from 'lucide-react'
import { upcomingExpirations } from '@/features/epi/data/mock'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { EmptyState } from '@/components/empty-state'

const urgencyVariant = {
  high: 'danger',
  medium: 'warning',
  low: 'neutral',
} as const

type Expiration = (typeof upcomingExpirations)[number]

function ExpirationRow({ item }: { item: Expiration }) {
  return (
    <TableRow>
      <TableCell>{item.registration}</TableCell>
      <TableCell className='font-medium'>{item.name}</TableCell>
      <TableCell>{item.epi}</TableCell>
      <TableCell>{item.expirationDate}</TableCell>
      <TableCell>
        <Badge variant={urgencyVariant[item.urgency]}>{item.status}</Badge>
      </TableCell>
    </TableRow>
  )
}

export function UpcomingExpirationsTable() {
  const items: readonly Expiration[] = upcomingExpirations
  if (items.length === 0) {
    return (
      <EmptyState
        icon={CalendarClock}
        title='Nenhum vencimento próximo'
        description='Não há EPIs com vencimento nos próximos 30 dias.'
      />
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Matrícula</TableHead>
          <TableHead>Nome</TableHead>
          <TableHead>EPI</TableHead>
          <TableHead>Data de Vencimento</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <ExpirationRow key={`${item.registration}-${item.epi}`} item={item} />
        ))}
      </TableBody>
    </Table>
  )
}
