import type {
  EpiStatus,
  EpiTipo,
  UnidadeMedida,
  VidaUtilUnidade,
} from './schema'

export const statusColors = new Map<EpiStatus, string>([
  ['ativo', 'bg-teal-100/30 text-teal-900 dark:text-teal-200 border-teal-200'],
  [
    'inativo',
    'bg-neutral-300/40 border-neutral-300 text-neutral-600 dark:text-neutral-400',
  ],
])

export const statusOptions: { label: string; value: EpiStatus }[] = [
  { label: 'Ativo', value: 'ativo' },
  { label: 'Inativo', value: 'inativo' },
]

export const tipoColors = new Map<EpiTipo, string>([
  [
    'Proteção Respiratória',
    'bg-blue-100/40 text-blue-900 dark:text-blue-200 border-blue-200',
  ],
  [
    'Proteção Auditiva',
    'bg-purple-100/40 text-purple-900 dark:text-purple-200 border-purple-200',
  ],
  [
    'Proteção Visual',
    'bg-cyan-100/40 text-cyan-900 dark:text-cyan-200 border-cyan-200',
  ],
  [
    'Proteção das Mãos',
    'bg-orange-100/40 text-orange-900 dark:text-orange-200 border-orange-200',
  ],
  [
    'Proteção dos Pés',
    'bg-amber-100/40 text-amber-900 dark:text-amber-200 border-amber-200',
  ],
  [
    'Proteção da Cabeça',
    'bg-yellow-100/40 text-yellow-900 dark:text-yellow-200 border-yellow-200',
  ],
  [
    'Proteção do Tronco',
    'bg-green-100/40 text-green-900 dark:text-green-200 border-green-200',
  ],
  [
    'Outros',
    'bg-neutral-200/40 text-neutral-900 dark:text-neutral-200 border-neutral-300',
  ],
])

export const tipoOptions: { label: string; value: EpiTipo }[] = [
  { label: 'Proteção Respiratória', value: 'Proteção Respiratória' },
  { label: 'Proteção Auditiva', value: 'Proteção Auditiva' },
  { label: 'Proteção Visual', value: 'Proteção Visual' },
  { label: 'Proteção das Mãos', value: 'Proteção das Mãos' },
  { label: 'Proteção dos Pés', value: 'Proteção dos Pés' },
  { label: 'Proteção da Cabeça', value: 'Proteção da Cabeça' },
  { label: 'Proteção do Tronco', value: 'Proteção do Tronco' },
  { label: 'Outros', value: 'Outros' },
]

export const unidadeMedidaOptions: { label: string; value: UnidadeMedida }[] = [
  { label: 'Unidade', value: 'un' },
  { label: 'Par', value: 'par' },
  { label: 'Kit', value: 'kit' },
  { label: 'Caixa', value: 'caixa' },
  { label: 'Metro', value: 'metro' },
]

export const vidaUtilUnidadeOptions: { label: string; value: VidaUtilUnidade }[] = [
  { label: 'Dias', value: 'dias' },
  { label: 'Meses', value: 'meses' },
  { label: 'Anos', value: 'anos' },
]

export const treinamentoOptions: { label: string; value: string }[] = [
  { label: 'Sim', value: 'sim' },
  { label: 'Não', value: 'nao' },
]
