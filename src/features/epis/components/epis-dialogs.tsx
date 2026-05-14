import { EpisActionDialog } from './epis-action-dialog'
import { EpisDeleteDialog } from './epis-delete-dialog'
import { EpisImportDialog } from './epis-import-dialog'
import { useEpis } from './epis-provider'

export function EpisDialogs() {
  const { open, setOpen, currentRow, setCurrentRow } = useEpis()

  return (
    <>
      <EpisActionDialog
        key='epi-add'
        open={open === 'add'}
        onOpenChange={() => setOpen('add')}
      />

      <EpisImportDialog
        key='epi-import'
        open={open === 'import'}
        onOpenChange={() => setOpen('import')}
      />

      {currentRow && (
        <>
          <EpisActionDialog
            key={`epi-edit-${currentRow.id}`}
            open={open === 'edit'}
            onOpenChange={() => {
              setOpen('edit')
              setTimeout(() => setCurrentRow(null), 500)
            }}
            currentRow={currentRow}
          />

          <EpisDeleteDialog
            key={`epi-delete-${currentRow.id}`}
            open={open === 'delete'}
            onOpenChange={() => {
              setOpen('delete')
              setTimeout(() => setCurrentRow(null), 500)
            }}
            currentRow={currentRow}
          />
        </>
      )}
    </>
  )
}
