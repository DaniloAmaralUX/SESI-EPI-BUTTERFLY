import { ColaboradoresActionDialog } from './colaboradores-action-dialog'
import { ColaboradoresDeleteDialog } from './colaboradores-delete-dialog'
import { ColaboradoresHistoricoDialog } from './colaboradores-historico-dialog'
import { ColaboradoresImportDialog } from './colaboradores-import-dialog'
import { useColaboradores } from './colaboradores-provider'

export function ColaboradoresDialogs() {
  const { open, setOpen, currentRow, setCurrentRow } = useColaboradores()

  return (
    <>
      <ColaboradoresActionDialog
        key='colaborador-add'
        open={open === 'add'}
        onOpenChange={() => setOpen('add')}
      />

      <ColaboradoresImportDialog
        key='colaborador-import'
        open={open === 'import'}
        onOpenChange={() => setOpen('import')}
      />

      {currentRow && (
        <>
          <ColaboradoresActionDialog
            key={`colaborador-edit-${currentRow.id}`}
            open={open === 'edit'}
            onOpenChange={() => {
              setOpen('edit')
              setTimeout(() => setCurrentRow(null), 500)
            }}
            currentRow={currentRow}
          />

          <ColaboradoresDeleteDialog
            key={`colaborador-delete-${currentRow.id}`}
            open={open === 'delete'}
            onOpenChange={() => {
              setOpen('delete')
              setTimeout(() => setCurrentRow(null), 500)
            }}
            currentRow={currentRow}
          />

          <ColaboradoresHistoricoDialog
            key={`colaborador-historico-${currentRow.id}`}
            open={open === 'historico'}
            onOpenChange={() => {
              setOpen('historico')
              setTimeout(() => setCurrentRow(null), 500)
            }}
            currentRow={currentRow}
          />
        </>
      )}
    </>
  )
}
