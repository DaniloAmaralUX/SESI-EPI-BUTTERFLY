import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { EpiConfigUnidades } from '@/features/epi-config-unidades'

const searchSchema = z.object({
  nome: z.string().optional(),
  unidade: z.string().array().optional(),
  page: z.coerce.number().optional(),
  pageSize: z.coerce.number().optional(),
})

export const Route = createFileRoute('/_authenticated/epi-config-unidades')({
  validateSearch: searchSchema,
  component: RouteComponent,
})

function RouteComponent() {
  return <EpiConfigUnidades />
}
