import { faker } from '@faker-js/faker'
import { colaboradoresMock } from './colaboradores'
import {
  type ColaboradorMovimento,
  type MovimentoTipo,
} from './historico-schema'
import { setores, unidades } from './organizacao'

faker.seed(33333)

const motivos = [
  'Realocação por demanda interna',
  'Promoção de cargo',
  'Necessidade operacional',
  'Pedido do colaborador',
  'Reorganização do setor',
  'Mudança de responsabilidades',
]

function gerarHistoricoPara(c: (typeof colaboradoresMock)[number]): ColaboradorMovimento[] {
  const eventos: ColaboradorMovimento[] = []

  eventos.push({
    id: faker.string.uuid(),
    colaboradorId: c.id,
    timestamp: c.dataAdmissao,
    tipo: 'ADMISSAO',
    unidadeNova: c.unidade,
    setorNovo: c.setor,
    funcaoNova: c.funcao,
  })

  const qtdMovimentos = faker.number.int({ min: 0, max: 2 })
  let unidadeAtual = c.unidade
  let setorAtual = c.setor
  let funcaoAtual = c.funcao

  for (let i = 0; i < qtdMovimentos; i++) {
    const tipo: MovimentoTipo = faker.helpers.arrayElement([
      'TRANSFERENCIA',
      'MUDANCA_FUNCAO',
    ])

    const data = faker.date.between({
      from: c.dataAdmissao,
      to: new Date(),
    })

    if (tipo === 'TRANSFERENCIA') {
      const novaUnidade = faker.helpers.arrayElement(
        unidades.filter((u) => u.nome !== unidadeAtual)
      )
      const novosSetoresDaUnidade = setores.filter(
        (s) => s.unidadeId === novaUnidade.id
      )
      const novoSetor = faker.helpers.arrayElement(novosSetoresDaUnidade)
      eventos.push({
        id: faker.string.uuid(),
        colaboradorId: c.id,
        timestamp: data,
        tipo: 'TRANSFERENCIA',
        unidadeAnterior: unidadeAtual,
        unidadeNova: novaUnidade.nome,
        setorAnterior: setorAtual,
        setorNovo: novoSetor.nome,
        motivo: faker.helpers.arrayElement(motivos),
      })
      unidadeAtual = novaUnidade.nome
      setorAtual = novoSetor.nome
    } else {
      const novasFuncoes = [
        'Operador Sênior',
        'Coordenador',
        'Supervisor',
        'Analista',
        'Encarregado',
      ]
      const novaFuncao = faker.helpers.arrayElement(novasFuncoes)
      eventos.push({
        id: faker.string.uuid(),
        colaboradorId: c.id,
        timestamp: data,
        tipo: 'MUDANCA_FUNCAO',
        funcaoAnterior: funcaoAtual,
        funcaoNova: novaFuncao,
        motivo: faker.helpers.arrayElement(motivos),
      })
      funcaoAtual = novaFuncao
    }
  }

  if (c.status === 'inativo') {
    eventos.push({
      id: faker.string.uuid(),
      colaboradorId: c.id,
      timestamp: faker.date.between({ from: c.dataAdmissao, to: new Date() }),
      tipo: 'DESLIGAMENTO',
      motivo: faker.helpers.arrayElement([
        'Encerramento de contrato',
        'Pedido de demissão',
        'Reestruturação',
      ]),
    })
  }

  return eventos.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())
}

const historicoSeed: Record<string, ColaboradorMovimento[]> = Object.fromEntries(
  colaboradoresMock.map((c) => [c.id, gerarHistoricoPara(c)])
)

const historicoSessao: Record<string, ColaboradorMovimento[]> = {}

export function getHistoricoColaborador(
  colaboradorId: string
): ColaboradorMovimento[] {
  const seed = historicoSeed[colaboradorId] ?? []
  const sessao = historicoSessao[colaboradorId] ?? []
  return [...seed, ...sessao].sort(
    (a, b) => a.timestamp.getTime() - b.timestamp.getTime()
  )
}

export function adicionarMovimento(movimento: ColaboradorMovimento) {
  if (!historicoSessao[movimento.colaboradorId]) {
    historicoSessao[movimento.colaboradorId] = []
  }
  historicoSessao[movimento.colaboradorId].push(movimento)
}
