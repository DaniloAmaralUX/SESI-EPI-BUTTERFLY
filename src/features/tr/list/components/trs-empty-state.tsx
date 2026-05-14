import { Link } from '@tanstack/react-router'
import { FileSearch } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/empty-state'

type TRsEmptyStateProps = {
  filtered?: boolean
}

export function TRsEmptyState({ filtered = false }: TRsEmptyStateProps) {
  return (
    <EmptyState
      icon={FileSearch}
      title={filtered ? 'Nenhum TR encontrado' : 'Nenhum TR cadastrado'}
      description={
        filtered
          ? 'Ajuste os filtros ou a busca para encontrar um documento existente.'
          : 'Comece criando o primeiro Termo de Referência para testar o fluxo do produto.'
      }
      action={
        !filtered && (
          <Button asChild>
            <Link to='/novo-tr'>Criar novo TR</Link>
          </Button>
        )
      }
    />
  )
}
