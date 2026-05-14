import { faker } from '@faker-js/faker'
import { unidades } from '@/features/colaboradores/data/organizacao'
import { epis } from './epis'
import { type VidaUtilUnidade } from './schema'

faker.seed(44444)

export type EpiUnidadeConfig = {
  epiId: string
  unidadeId: string
  vidaUtilValor: number
  vidaUtilUnidade: VidaUtilUnidade
}

function buildSeed(): EpiUnidadeConfig[] {
  const result: EpiUnidadeConfig[] = []
  for (const epi of epis.slice(0, 25)) {
    for (const u of unidades) {
      const variar = faker.datatype.boolean({ probability: 0.45 })
      if (!variar) continue
      result.push({
        epiId: epi.id,
        unidadeId: u.id,
        vidaUtilValor: faker.number.int({
          min: Math.max(1, Math.floor(epi.vidaUtilValor * 0.5)),
          max: Math.ceil(epi.vidaUtilValor * 1.5),
        }),
        vidaUtilUnidade: epi.vidaUtilUnidade,
      })
    }
  }
  return result
}

export const epiUnidadeConfigs: EpiUnidadeConfig[] = buildSeed()

export function getConfigPorEpiUnidade(
  epiId: string,
  unidadeId: string
): EpiUnidadeConfig | undefined {
  return epiUnidadeConfigs.find(
    (c) => c.epiId === epiId && c.unidadeId === unidadeId
  )
}

export function getVidaUtilEfetiva(
  epiId: string,
  unidadeNome: string,
  fallback: { vidaUtilValor: number; vidaUtilUnidade: VidaUtilUnidade }
): { vidaUtilValor: number; vidaUtilUnidade: VidaUtilUnidade; isCustom: boolean } {
  const u = unidades.find((x) => x.nome === unidadeNome)
  if (!u) return { ...fallback, isCustom: false }
  const config = getConfigPorEpiUnidade(epiId, u.id)
  if (!config) return { ...fallback, isCustom: false }
  return {
    vidaUtilValor: config.vidaUtilValor,
    vidaUtilUnidade: config.vidaUtilUnidade,
    isCustom: true,
  }
}

export function upsertConfig(config: EpiUnidadeConfig) {
  const idx = epiUnidadeConfigs.findIndex(
    (c) => c.epiId === config.epiId && c.unidadeId === config.unidadeId
  )
  if (idx >= 0) {
    epiUnidadeConfigs[idx] = config
  } else {
    epiUnidadeConfigs.push(config)
  }
}

export function removerConfig(epiId: string, unidadeId: string) {
  const idx = epiUnidadeConfigs.findIndex(
    (c) => c.epiId === epiId && c.unidadeId === unidadeId
  )
  if (idx >= 0) epiUnidadeConfigs.splice(idx, 1)
}
