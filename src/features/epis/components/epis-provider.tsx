import React, { useState } from 'react'
import useDialogState from '@/hooks/use-dialog-state'
import { type Epi } from '../data/schema'

type EpisDialogType = 'add' | 'edit' | 'delete' | 'import'

type EpisContextType = {
  open: EpisDialogType | null
  setOpen: (str: EpisDialogType | null) => void
  currentRow: Epi | null
  setCurrentRow: React.Dispatch<React.SetStateAction<Epi | null>>
}

const EpisContext = React.createContext<EpisContextType | null>(null)

export function EpisProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useDialogState<EpisDialogType>(null)
  const [currentRow, setCurrentRow] = useState<Epi | null>(null)

  return (
    <EpisContext value={{ open, setOpen, currentRow, setCurrentRow }}>
      {children}
    </EpisContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useEpis = () => {
  const ctx = React.useContext(EpisContext)
  if (!ctx) {
    throw new Error('useEpis must be used within <EpisProvider>')
  }
  return ctx
}
