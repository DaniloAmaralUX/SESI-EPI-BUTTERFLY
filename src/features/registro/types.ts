export const registroSteps = [
  {
    id: 'colaborador',
    title: 'Identificação do Colaborador',
    description:
      'Selecione o colaborador que receberá os EPIs. O cadastro de colaboradores é feito previamente em Colaboradores.',
  },
  {
    id: 'epis',
    title: 'Seleção de EPIs',
    description: 'Marque os itens entregues, ajustando quantidades e datas.',
  },
  {
    id: 'assinatura',
    title: 'Assinatura Digital',
    description: 'Escolha um método de confirmação da entrega.',
  },
] as const

export type RegistroStepId = (typeof registroSteps)[number]['id']

export type RegistroWizardData = {
  currentStep: number
  submission: {
    status: 'editing' | 'submitting' | 'completed'
    completedAt: string
  }
  collaborator: {
    registration: string
    name: string
    role: string
    entity: string
    unit: string
    setor: string
    admissionDate: string
    shirtSize: string
    pantsSize: string
    shoesSize: string
    gloveSize: string
    tokenEntrega: string
  }
  epiSelection: {
    ges: string
    setor: string
    origem: 'setor' | 'ges'
    notes: string
    items: {
      id: string
      description: string
      ca: string
      selected: boolean
      quantity: number
      receivedAt: string
      expiresAt: string
    }[]
  }
  signature: {
    method: 'biometria' | 'facial' | 'manual' | 'token' | ''
    completed: boolean
    manualDataUrl: string
    tokenInput: string
    tokenError: string
  }
}
