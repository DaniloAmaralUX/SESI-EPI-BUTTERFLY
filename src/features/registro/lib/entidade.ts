export function deriveEntidadeFromUnidade(unidade: string): string {
  const normalized = unidade.replace(/^\d+\s*-\s*/, '').trim().toUpperCase()
  if (normalized.startsWith('SENAI')) return 'SENAI/PE'
  if (normalized.startsWith('SESI')) return 'SESI/PE'
  if (normalized.startsWith('IEL')) return 'IEL/PE'
  return 'SISTEMA FIEPE'
}
