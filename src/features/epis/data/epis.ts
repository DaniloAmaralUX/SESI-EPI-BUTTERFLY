import { faker } from '@faker-js/faker'
import {
  type Epi,
  type EpiStatus,
  type EpiTipo,
  type UnidadeMedida,
  type VidaUtilUnidade,
  tipoValues,
  unidadeMedidaValues,
} from './schema'

faker.seed(22222)

const nomesPorTipo: Record<EpiTipo, string[]> = {
  'Proteção Respiratória': [
    'Respirador PFF2',
    'Máscara Semifacial',
    'Máscara Full Face',
    'Respirador Descartável PFF1',
  ],
  'Proteção Auditiva': [
    'Protetor Auricular Tipo Plug',
    'Protetor Auricular Tipo Concha',
    'Abafador de Ruído',
  ],
  'Proteção Visual': [
    'Óculos de Proteção Ampla Visão',
    'Óculos Incolor Antiembaçante',
    'Óculos de Solda',
    'Viseira Facial',
  ],
  'Proteção das Mãos': [
    'Luva de Raspa Cano Longo',
    'Luva de Vaqueta',
    'Luva Nitrílica',
    'Luva Anticorte Nível 5',
  ],
  'Proteção dos Pés': [
    'Botina de Segurança Bico de Aço',
    'Bota PVC Cano Alto',
    'Sapato de Segurança Antiderrapante',
  ],
  'Proteção da Cabeça': [
    'Capacete de Segurança Aba Frontal',
    'Capacete de Segurança Aba Total',
    'Touca Árabe',
  ],
  'Proteção do Tronco': [
    'Avental de Raspa',
    'Avental PVC',
    'Colete Refletivo',
    'Jaleco de Proteção',
  ],
  Outros: ['Cinto de Segurança Tipo Paraquedista', 'Trava-Quedas Retrátil'],
}

const fabricantes = [
  '3M do Brasil',
  'MSA Safety',
  'Marluvas',
  'Bracol',
  'Plastcor',
  'Dystray',
  'Volk do Brasil',
  'Steelflex',
  'Vonder',
  'Camper',
]

function pickTipo(): EpiTipo {
  return faker.helpers.arrayElement([...tipoValues])
}

function pickUnidadeMedida(tipo: EpiTipo): UnidadeMedida {
  if (tipo === 'Proteção das Mãos' || tipo === 'Proteção dos Pés') return 'par'
  return faker.helpers.arrayElement([...unidadeMedidaValues])
}

function pickVidaUtilUnidade(): VidaUtilUnidade {
  return faker.helpers.weightedArrayElement([
    { weight: 60, value: 'meses' as VidaUtilUnidade },
    { weight: 25, value: 'anos' as VidaUtilUnidade },
    { weight: 15, value: 'dias' as VidaUtilUnidade },
  ])
}

function pickVidaUtilValor(unidade: VidaUtilUnidade): number {
  if (unidade === 'dias') return faker.number.int({ min: 15, max: 90 })
  if (unidade === 'meses') return faker.number.int({ min: 3, max: 24 })
  return faker.number.int({ min: 1, max: 5 })
}

export const episMock: Epi[] = Array.from({ length: 80 }, () => {
  const tipo = pickTipo()
  const nome = faker.helpers.arrayElement(nomesPorTipo[tipo])
  const vidaUtilUnidade = pickVidaUtilUnidade()
  const status: EpiStatus = faker.helpers.weightedArrayElement([
    { weight: 85, value: 'ativo' as EpiStatus },
    { weight: 15, value: 'inativo' as EpiStatus },
  ])

  return {
    id: faker.string.uuid(),
    nome,
    tipo,
    ca: String(faker.number.int({ min: 10000, max: 99999 })),
    fabricante: faker.helpers.arrayElement(fabricantes),
    validadeCa: faker.date.between({ from: '2026-01-01', to: '2028-12-31' }),
    vidaUtilValor: pickVidaUtilValor(vidaUtilUnidade),
    vidaUtilUnidade,
    unidadeMedida: pickUnidadeMedida(tipo),
    necessitaTreinamento: faker.datatype.boolean({ probability: 0.4 }),
    status,
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
  }
})

// Mutable array para simular persistência em memória
export const epis = [...episMock]
