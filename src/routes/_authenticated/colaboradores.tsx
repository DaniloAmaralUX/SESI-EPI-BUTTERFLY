import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { Colaboradores } from '@/features/colaboradores'

const searchSchema = z.object({
  nome: z.string().optional(),
  status: z.string().array().optional(),
  ges: z.string().array().optional(),
  unidade: z.string().array().optional(),
  page: z.coerce.number().optional(),
  pageSize: z.coerce.number().optional(),
})

export const Route = createFileRoute('/_authenticated/colaboradores')({
  validateSearch: searchSchema,
  component: RouteComponent,
})

function RouteComponent() {
  return <Colaboradores />
}
