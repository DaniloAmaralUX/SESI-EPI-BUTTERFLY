import { create } from 'zustand'
import { colaboradoresMock } from '@/features/colaboradores/data/colaboradores'
import { type Colaborador } from '@/features/colaboradores/data/schema'
import { episByGes } from '@/features/epi/data/mock'
import { getEpisDoSetor } from '@/features/epis/data/setor-epi'
import { deriveEntidadeFromUnidade } from '../lib/entidade'
import { type RegistroWizardData } from '../types'

type RegistroWizardState = RegistroWizardData & {
  nextStep: () => void
  prevStep: () => void
  goToStep: (step: number) => void
  startSubmission: () => void
  completeSubmission: () => void
  selectCollaboratorById: (id: string) => void
  clearCollaborator: () => void
  updateCollaborator: (
    values: Partial<RegistroWizardData['collaborator']>
  ) => void
  updateEpiSelection: (
    values: Partial<RegistroWizardData['epiSelection']>
  ) => void
  updateEpiItem: (
    itemId: string,
    values: Partial<RegistroWizardData['epiSelection']['items'][number]>
  ) => void
  updateSignature: (
    values: Partial<RegistroWizardData['signature']>
  ) => void
  reset: () => void
}

function toIsoDate(date: string) {
  const [day, month, year] = date.split('/')
  return `${year}-${month}-${day}`
}

function buildEpiItemsForGes(ges: string) {
  return [...(episByGes[ges as keyof typeof episByGes] ?? [])].map((epi) => ({
    id: epi.id,
    description: epi.description,
    ca: epi.ca,
    selected: false,
    quantity: epi.quantity,
    receivedAt: toIsoDate(epi.receivedAt),
    expiresAt: toIsoDate(epi.expiresAt),
  }))
}

function buildEpiItemsForSetor(unidadeNome: string, setorNome: string) {
  const epis = getEpisDoSetor(unidadeNome, setorNome)
  if (epis.length === 0) return null
  return epis.map((epi) => ({
    id: epi.id,
    description: epi.description,
    ca: epi.ca,
    selected: false,
    quantity: epi.quantity,
    receivedAt: toIsoDate(epi.receivedAt),
    expiresAt: toIsoDate(epi.expiresAt),
  }))
}

function createInitialState(): RegistroWizardData {
  return {
    currentStep: 0,
    submission: {
      status: 'editing',
      completedAt: '',
    },
    collaborator: {
      registration: '',
      name: '',
      role: '',
      entity: '',
      unit: '',
      setor: '',
      admissionDate: '',
      shirtSize: '',
      pantsSize: '',
      shoesSize: '',
      gloveSize: '',
      tokenEntrega: '',
    },
    epiSelection: {
      ges: '',
      setor: '',
      origem: 'ges',
      notes: '',
      items: [],
    },
    signature: {
      method: '',
      completed: false,
      manualDataUrl: '',
      tokenInput: '',
      tokenError: '',
    },
  }
}

function buildStateFromColab(
  state: RegistroWizardData,
  colab: Colaborador
): Partial<RegistroWizardData> {
  const itemsSetor = buildEpiItemsForSetor(colab.unidade, colab.setor)
  return {
    collaborator: {
      registration: colab.matricula,
      name: colab.nomeCompleto,
      role: colab.funcao,
      entity: deriveEntidadeFromUnidade(colab.unidade),
      unit: colab.unidade,
      setor: colab.setor,
      admissionDate: colab.dataAdmissao.toLocaleDateString('pt-BR'),
      shirtSize: colab.tamanhos.camiseta,
      pantsSize: colab.tamanhos.calca,
      shoesSize: colab.tamanhos.calcado,
      gloveSize: colab.tamanhos.luva,
      tokenEntrega: colab.tokenEntrega,
    },
    epiSelection: {
      ...state.epiSelection,
      ges: colab.ges,
      setor: colab.setor,
      origem: itemsSetor ? 'setor' : 'ges',
      items: itemsSetor ?? buildEpiItemsForGes(colab.ges),
    },
    signature: {
      ...state.signature,
      tokenInput: '',
      tokenError: '',
    },
  }
}

const initialState = createInitialState()

export const useRegistroWizard = create<RegistroWizardState>()((set) => ({
  ...initialState,
  nextStep: () =>
    set((state) => ({ currentStep: Math.min(state.currentStep + 1, 2) })),
  prevStep: () =>
    set((state) => ({ currentStep: Math.max(state.currentStep - 1, 0) })),
  goToStep: (step) =>
    set((state) => {
      // Salto para frente não é permitido via clique direto no stepper.
      // Avançar só ocorre pelo botão "Próximo" (nextStep), que valida canAdvance.
      if (step >= state.currentStep) return {}
      return { currentStep: Math.max(0, step) }
    }),
  startSubmission: () =>
    set({
      submission: {
        status: 'submitting',
        completedAt: '',
      },
    }),
  completeSubmission: () =>
    set({
      submission: {
        status: 'completed',
        completedAt: new Date().toLocaleDateString('pt-BR'),
      },
    }),
  selectCollaboratorById: (id) =>
    set((state) => {
      const colab = colaboradoresMock.find((c) => c.id === id)
      if (!colab) return {}
      return buildStateFromColab(state, colab)
    }),
  clearCollaborator: () =>
    set(() => {
      const initial = createInitialState()
      return {
        collaborator: initial.collaborator,
        epiSelection: initial.epiSelection,
        signature: initial.signature,
      }
    }),
  updateCollaborator: (values) =>
    set((state) => ({
      collaborator: { ...state.collaborator, ...values },
    })),
  updateEpiSelection: (values) =>
    set((state) => ({
      epiSelection: { ...state.epiSelection, ...values },
    })),
  updateEpiItem: (itemId, values) =>
    set((state) => ({
      epiSelection: {
        ...state.epiSelection,
        items: state.epiSelection.items.map((item) =>
          item.id === itemId ? { ...item, ...values } : item
        ),
      },
    })),
  updateSignature: (values) =>
    set((state) => ({
      signature: { ...state.signature, ...values },
    })),
  reset: () => set(createInitialState()),
}))
