import { z } from 'zod'

export const movimentoTipoValues = [
  'ADMISSAO',
  'TRANSFERENCIA',
  'MUDANCA_FUNCAO',
  'DESLIGAMENTO',
] as const
export type MovimentoTipo = (typeof movimentoTipoValues)[number]

export const movimentoTipoLabels: Record<MovimentoTipo, string> = {
  ADMISSAO: 'Admissão',
  TRANSFERENCIA: 'Transferência',
  MUDANCA_FUNCAO: 'Mudança de função',
  DESLIGAMENTO: 'Desligamento',
}

export const colaboradorMovimentoSchema = z.object({
  id: z.string(),
  colaboradorId: z.string(),
  timestamp: z.coerce.date(),
  tipo: z.enum(movimentoTipoValues),
  unidadeAnterior: z.string().optional(),
  unidadeNova: z.string().optional(),
  setorAnterior: z.string().optional(),
  setorNovo: z.string().optional(),
  funcaoAnterior: z.string().optional(),
  funcaoNova: z.string().optional(),
  motivo: z.string().optional(),
})
export type ColaboradorMovimento = z.infer<typeof colaboradorMovimentoSchema>
