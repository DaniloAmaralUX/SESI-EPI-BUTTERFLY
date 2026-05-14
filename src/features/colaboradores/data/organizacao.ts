import { type Ges } from './schema'

export type Unidade = {
  id: string
  nome: string
}

export type Setor = {
  id: string
  nome: string
  unidadeId: string
  ges: Ges
}

export const unidades: Unidade[] = [
  { id: 'u-caruaru', nome: 'SENAI CARUARU' },
  { id: 'u-paulista', nome: 'SESI PAULISTA' },
  { id: 'u-areias', nome: 'SENAI AREIAS' },
  { id: 'u-recife', nome: 'IEL RECIFE' },
  { id: 'u-casa', nome: 'CASA DA INDÚSTRIA' },
  { id: 'u-cabo', nome: 'SENAI CABO' },
  { id: 'u-camacari', nome: 'SESI CAMAÇARI' },
  { id: 'u-goiana', nome: 'IEL GOIANA' },
  { id: 'u-escada', nome: 'SENAI ESCADA' },
  { id: 'u-moreno', nome: 'SESI MORENO' },
]

const setoresBase: { nome: string; ges: Ges }[] = [
  { nome: 'Produção', ges: 'Operacional' },
  { nome: 'Manutenção', ges: 'Operacional' },
  { nome: 'Logística', ges: 'Operacional' },
  { nome: 'Administração', ges: 'Administrativo' },
  { nome: 'Recursos Humanos', ges: 'Administrativo' },
  { nome: 'Financeiro', ges: 'Administrativo' },
  { nome: 'Qualidade', ges: 'Administrativo' },
  { nome: 'Laboratório', ges: 'Laboratório' },
  { nome: 'Segurança do Trabalho', ges: 'Campo' },
  { nome: 'Campo', ges: 'Campo' },
]

export const setores: Setor[] = unidades.flatMap((u) =>
  setoresBase.map((s) => ({
    id: `${u.id}-${s.nome.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    nome: s.nome,
    unidadeId: u.id,
    ges: s.ges,
  }))
)

export function getUnidadeByNome(nome: string): Unidade | undefined {
  return unidades.find((u) => u.nome === nome)
}

export function getSetoresByUnidade(unidadeNome: string): Setor[] {
  const unidade = getUnidadeByNome(unidadeNome)
  if (!unidade) return []
  return setores.filter((s) => s.unidadeId === unidade.id)
}

export function getSetorByUnidadeAndNome(
  unidadeNome: string,
  setorNome: string
): Setor | undefined {
  const unidade = getUnidadeByNome(unidadeNome)
  if (!unidade) return undefined
  return setores.find((s) => s.unidadeId === unidade.id && s.nome === setorNome)
}

export function getGesPorSetor(unidadeNome: string, setorNome: string): Ges | undefined {
  return getSetorByUnidadeAndNome(unidadeNome, setorNome)?.ges
}
