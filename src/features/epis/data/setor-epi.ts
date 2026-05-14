import { faker } from '@faker-js/faker'
import {
  getSetorByUnidadeAndNome,
  setores,
} from '@/features/colaboradores/data/organizacao'
import { type Ges } from '@/features/colaboradores/data/schema'
import { episByGes } from '@/features/epi/data/mock'

faker.seed(55555)

export type SetorEpiMapping = {
  setorId: string
  episIds: string[]
}

type EpiTemplate = {
  id: string
  description: string
  ca: string
  quantity: number
  receivedAt: string
  expiresAt: string
}

function templateFromGes(ges: Ges): EpiTemplate[] {
  return [...(episByGes[ges as keyof typeof episByGes] ?? [])]
}

const setorEpiMap: Record<string, EpiTemplate[]> = Object.fromEntries(
  setores.map((s) => {
    const baseEpis = templateFromGes(s.ges)
    const extra: EpiTemplate[] = []
    if (s.nome === 'Manutenção') {
      const extras = templateFromGes('Operacional')
      extras.slice(0, 2).forEach((e) =>
        extra.push({
          ...e,
          id: `${e.id}-manut`,
          description: `${e.description} (manutenção)`,
        })
      )
    }
    if (s.nome === 'Laboratório') {
      const visual = templateFromGes('Operacional').find((e) =>
        e.description.toLowerCase().includes('óculos')
      )
      if (visual)
        extra.push({
          ...visual,
          id: `${visual.id}-lab`,
        })
    }
    return [s.id, [...baseEpis, ...extra]]
  })
)

export function getEpisDoSetor(
  unidadeNome: string,
  setorNome: string
): EpiTemplate[] {
  const setor = getSetorByUnidadeAndNome(unidadeNome, setorNome)
  if (!setor) return []
  return setorEpiMap[setor.id] ?? []
}

export function getEpisDoSetorPorGes(ges: Ges): EpiTemplate[] {
  return templateFromGes(ges)
}
