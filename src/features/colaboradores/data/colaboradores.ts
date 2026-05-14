import { faker } from '@faker-js/faker'
import { setores as setoresEstruturados, unidades as unidadesEstruturadas } from './organizacao'
import { type Colaborador, type ColaboradorStatus } from './schema'

faker.seed(11111)

const funcoes = [
  'Operador de Máquinas',
  'Técnico de Segurança do Trabalho',
  'Auxiliar Administrativo',
  'Analista de Qualidade',
  'Engenheiro de Produção',
  'Técnico de Laboratório',
  'Supervisor de Campo',
  'Assistente de RH',
  'Operador de Empilhadeira',
  'Eletricista Industrial',
]

function formatCpf(cpf: string): string {
  const digits = cpf.replace(/\D/g, '').padStart(11, '0').slice(0, 11)
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`
}

function generateMatricula(): string {
  return String(faker.number.int({ min: 10000, max: 99999 }))
}

export const colaboradoresMock: Colaborador[] = Array.from({ length: 200 }, () => {
  const status: ColaboradorStatus = faker.helpers.weightedArrayElement([
    { weight: 80, value: 'ativo' as ColaboradorStatus },
    { weight: 20, value: 'inativo' as ColaboradorStatus },
  ])

  const unidade = faker.helpers.arrayElement(unidadesEstruturadas)
  const setoresDaUnidade = setoresEstruturados.filter((s) => s.unidadeId === unidade.id)
  const setor = faker.helpers.arrayElement(setoresDaUnidade)

  return {
    id: faker.string.uuid(),
    nomeCompleto: faker.person.fullName(),
    cpf: formatCpf(faker.string.numeric(11)),
    matricula: generateMatricula(),
    funcao: faker.helpers.arrayElement(funcoes),
    setor: setor.nome,
    unidade: unidade.nome,
    ges: setor.ges,
    dataAdmissao: faker.date.between({ from: '2010-01-01', to: '2024-12-31' }),
    status,
    tokenEntrega: faker.string.numeric(4),
    tamanhos: {
      camiseta: faker.helpers.arrayElement(['P', 'M', 'G', 'GG', 'XGG']),
      calca: String(faker.number.int({ min: 36, max: 48 })),
      calcado: String(faker.number.int({ min: 36, max: 46 })),
      luva: faker.helpers.arrayElement(['P', 'M', 'G']),
    },
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
  }
})

// Mutable array para simular persistência em memória
export const colaboradores = [...colaboradoresMock]
