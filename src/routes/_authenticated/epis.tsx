import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { Epis } from '@/features/epis'

const searchSchema = z.object({
  nome: z.string().optional(),
  tipo: z.string().array().optional(),
  unidadeMedida: z.string().array().optional(),
  necessitaTreinamento: z.string().array().optional(),
  status: z.string().array().optional(),
  page: z.coerce.number().optional(),
  pageSize: z.coerce.number().optional(),
})

export const Route = createFileRoute('/_authenticated/epis')({
  validateSearch: searchSchema,
  component: RouteComponent,
})

function RouteComponent() {
  return <Epis />
}
