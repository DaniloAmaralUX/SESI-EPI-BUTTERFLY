import React, { useState } from 'react'
import useDialogState from '@/hooks/use-dialog-state'
import { type Colaborador } from '../data/schema'

type ColaboradoresDialogType = 'add' | 'edit' | 'delete' | 'import' | 'historico'

type ColaboradoresContextType = {
  open: ColaboradoresDialogType | null
  setOpen: (str: ColaboradoresDialogType | null) => void
  currentRow: Colaborador | null
  setCurrentRow: React.Dispatch<React.SetStateAction<Colaborador | null>>
}

const ColaboradoresContext = React.createContext<ColaboradoresContextType | null>(null)

export function ColaboradoresProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useDialogState<ColaboradoresDialogType>(null)
  const [currentRow, setCurrentRow] = useState<Colaborador | null>(null)

  return (
    <ColaboradoresContext value={{ open, setOpen, currentRow, setCurrentRow }}>
      {children}
    </ColaboradoresContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useColaboradores = () => {
  const ctx = React.useContext(ColaboradoresContext)
  if (!ctx) {
    throw new Error('useColaboradores must be used within <ColaboradoresProvider>')
  }
  return ctx
}
