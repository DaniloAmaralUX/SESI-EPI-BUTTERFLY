import { z } from 'zod'

export const gesValues = [
  'Administrativo',
  'Operacional',
  'Laboratório',
  'Campo',
] as const
export type Ges = (typeof gesValues)[number]

export const colaboradorStatusValues = ['ativo', 'inativo'] as const
export type ColaboradorStatus = (typeof colaboradorStatusValues)[number]

export const tamanhosSchema = z.object({
  camiseta: z.string(),
  calca: z.string(),
  calcado: z.string(),
  luva: z.string(),
})
export type Tamanhos = z.infer<typeof tamanhosSchema>

export const colaboradorSchema = z.object({
  id: z.string(),
  nomeCompleto: z.string(),
  cpf: z.string(),
  matricula: z.string(),
  funcao: z.string(),
  setor: z.string(),
  unidade: z.string(),
  ges: z.enum(gesValues),
  dataAdmissao: z.coerce.date(),
  status: z.enum(colaboradorStatusValues),
  tokenEntrega: z.string(),
  tamanhos: tamanhosSchema,
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})
export type Colaborador = z.infer<typeof colaboradorSchema>

export const colaboradorListSchema = z.array(colaboradorSchema)

export const colaboradorFormSchema = z.object({
  nomeCompleto: z.string().min(1, 'Nome completo é obrigatório.'),
  cpf: z
    .string()
    .min(1, 'CPF é obrigatório.')
    .regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, 'CPF inválido. Use o formato 000.000.000-00.'),
  matricula: z.string().min(1, 'Matrícula é obrigatória.'),
  funcao: z.string().min(1, 'Função é obrigatória.'),
  setor: z.string().min(1, 'Setor é obrigatório.'),
  unidade: z.string().min(1, 'Unidade é obrigatória.'),
  ges: z.enum(gesValues, { error: () => ({ message: 'GES é obrigatório.' }) }),
  dataAdmissao: z.date({ error: () => ({ message: 'Data de admissão é obrigatória.' }) }),
  status: z.enum(colaboradorStatusValues).optional(),
})
export type ColaboradorForm = z.infer<typeof colaboradorFormSchema>

export const colaboradorImportRowSchema = z.object({
  nomeCompleto: z.string().min(1, 'Nome completo é obrigatório'),
  cpf: z.string().min(1, 'CPF é obrigatório'),
  matricula: z.string().min(1, 'Matrícula é obrigatória'),
  funcao: z.string().min(1, 'Função é obrigatória'),
  setor: z.string().min(1, 'Setor é obrigatório'),
  unidade: z.string().min(1, 'Unidade é obrigatória'),
  ges: z.enum(gesValues, {
    error: () => ({ message: `GES inválido. Use: ${gesValues.join(', ')}` }),
  }),
  dataAdmissao: z.string().min(1, 'Data de admissão é obrigatória'),
  status: z
    .union([z.enum(colaboradorStatusValues), z.literal('')])
    .optional()
    .transform((v) => (v ? v : 'ativo')),
})
export type ColaboradorImportRow = z.infer<typeof colaboradorImportRowSchema>
