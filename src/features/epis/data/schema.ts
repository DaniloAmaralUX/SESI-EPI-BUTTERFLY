import { z } from 'zod'

export const tipoValues = [
  'Proteção Respiratória',
  'Proteção Auditiva',
  'Proteção Visual',
  'Proteção das Mãos',
  'Proteção dos Pés',
  'Proteção da Cabeça',
  'Proteção do Tronco',
  'Outros',
] as const
export type EpiTipo = (typeof tipoValues)[number]

export const unidadeMedidaValues = ['un', 'par', 'kit', 'caixa', 'metro'] as const
export type UnidadeMedida = (typeof unidadeMedidaValues)[number]

export const vidaUtilUnidadeValues = ['dias', 'meses', 'anos'] as const
export type VidaUtilUnidade = (typeof vidaUtilUnidadeValues)[number]

export const epiStatusValues = ['ativo', 'inativo'] as const
export type EpiStatus = (typeof epiStatusValues)[number]

export const epiSchema = z.object({
  id: z.string(),
  nome: z.string(),
  tipo: z.enum(tipoValues),
  ca: z.string(),
  fabricante: z.string(),
  validadeCa: z.coerce.date(),
  vidaUtilValor: z.coerce.number().positive(),
  vidaUtilUnidade: z.enum(vidaUtilUnidadeValues),
  unidadeMedida: z.enum(unidadeMedidaValues),
  necessitaTreinamento: z.boolean(),
  status: z.enum(epiStatusValues),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})
export type Epi = z.infer<typeof epiSchema>

export const epiListSchema = z.array(epiSchema)

export const epiFormSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório.'),
  tipo: z.enum(tipoValues, {
    error: () => ({ message: 'Tipo é obrigatório.' }),
  }),
  ca: z.string().min(1, 'CA é obrigatório.'),
  fabricante: z.string().min(1, 'Fabricante é obrigatório.'),
  validadeCa: z.date({
    error: () => ({ message: 'Validade do CA é obrigatória.' }),
  }),
  vidaUtilValor: z
    .number({ error: () => ({ message: 'Informe um valor numérico.' }) })
    .positive('Informe um valor maior que zero.'),
  vidaUtilUnidade: z.enum(vidaUtilUnidadeValues, {
    error: () => ({ message: 'Selecione a unidade da vida útil.' }),
  }),
  unidadeMedida: z.enum(unidadeMedidaValues, {
    error: () => ({ message: 'Selecione a unidade de medida.' }),
  }),
  necessitaTreinamento: z.boolean(),
  status: z.enum(epiStatusValues).optional(),
})
export type EpiForm = z.infer<typeof epiFormSchema>

export const epiImportRowSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  tipo: z.enum(tipoValues, {
    error: () => ({ message: `Tipo inválido. Use: ${tipoValues.join(', ')}` }),
  }),
  ca: z.string().min(1, 'CA é obrigatório'),
  fabricante: z.string().min(1, 'Fabricante é obrigatório'),
  validadeCa: z.string().min(1, 'Validade do CA é obrigatória'),
  vidaUtilValor: z.string().min(1, 'Vida útil é obrigatória'),
  vidaUtilUnidade: z.enum(vidaUtilUnidadeValues, {
    error: () => ({
      message: `Unidade de vida útil inválida. Use: ${vidaUtilUnidadeValues.join(', ')}`,
    }),
  }),
  unidadeMedida: z.enum(unidadeMedidaValues, {
    error: () => ({
      message: `Unidade de medida inválida. Use: ${unidadeMedidaValues.join(', ')}`,
    }),
  }),
  necessitaTreinamento: z.string().min(1, 'Treinamento é obrigatório'),
})
export type EpiImportRow = z.infer<typeof epiImportRowSchema>
