import { unidades } from './organizacao'
import { type ColaboradorStatus, type Ges } from './schema'

export const statusColors = new Map<ColaboradorStatus, string>([
  ['ativo', 'bg-teal-100/30 text-teal-900 dark:text-teal-200 border-teal-200'],
  [
    'inativo',
    'bg-neutral-300/40 border-neutral-300 text-neutral-600 dark:text-neutral-400',
  ],
])

export const statusOptions: { label: string; value: ColaboradorStatus }[] = [
  { label: 'Ativo', value: 'ativo' },
  { label: 'Inativo', value: 'inativo' },
]

export const gesColors = new Map<Ges, string>([
  ['Administrativo', 'bg-blue-100/40 text-blue-900 dark:text-blue-200 border-blue-200'],
  ['Operacional', 'bg-orange-100/40 text-orange-900 dark:text-orange-200 border-orange-200'],
  ['Laboratório', 'bg-purple-100/40 text-purple-900 dark:text-purple-200 border-purple-200'],
  ['Campo', 'bg-green-100/40 text-green-900 dark:text-green-200 border-green-200'],
])

export const gesOptions: { label: string; value: Ges }[] = [
  { label: 'Administrativo', value: 'Administrativo' },
  { label: 'Operacional', value: 'Operacional' },
  { label: 'Laboratório', value: 'Laboratório' },
  { label: 'Campo', value: 'Campo' },
]

export const unidadeOptions: { label: string; value: string }[] = unidades.map(
  (u) => ({ label: u.nome, value: u.nome })
)
