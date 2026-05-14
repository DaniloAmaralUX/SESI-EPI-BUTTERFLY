import { useRef, useState } from 'react'
import Papa from 'papaparse'
import { read, utils } from 'xlsx'
import { toast } from 'sonner'
import { Download, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { colaboradorImportRowSchema } from '../data/schema'

const TEMPLATE_HEADERS = [
  'nomeCompleto',
  'cpf',
  'matricula',
  'funcao',
  'setor',
  'unidade',
  'ges',
  'dataAdmissao',
  'status',
]

const TEMPLATE_EXAMPLE = [
  'João da Silva',
  '123.456.789-00',
  '00472',
  'Operador de Máquinas',
  'Produção',
  'SENAI CARUARU',
  'Operacional',
  '15/03/2019',
  'ativo',
]

const TEMPLATE_EXAMPLE_INATIVO = [
  'Maria Pereira',
  '987.654.321-00',
  '00519',
  'Auxiliar Administrativo',
  'Administração',
  'SESI PAULISTA',
  'Administrativo',
  '02/08/2021',
  'inativo',
]

type ParsedRow = {
  row: number
  data: Record<string, string>
  errors: string[]
  valid: boolean
}

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ColaboradoresImportDialog({ open, onOpenChange }: Props) {
  const [parsedRows, setParsedRows] = useState<ParsedRow[]>([])
  const [fileName, setFileName] = useState<string | null>(null)
  const [isParsing, setIsParsing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const validRows = parsedRows.filter((r) => r.valid)
  const invalidRows = parsedRows.filter((r) => !r.valid)

  const parseRows = (rawRows: Record<string, string>[]) => {
    const result: ParsedRow[] = rawRows.map((raw, index) => {
      const parsed = colaboradorImportRowSchema.safeParse(raw)
      if (parsed.success) {
        return { row: index + 2, data: raw, errors: [], valid: true }
      }
      const errors = parsed.error.issues.map((i) => i.message)
      return { row: index + 2, data: raw, errors, valid: false }
    })
    setParsedRows(result)
  }

  const handleFile = async (file: File) => {
    setIsParsing(true)
    setFileName(file.name)

    try {
      if (file.name.endsWith('.csv')) {
        Papa.parse<Record<string, string>>(file, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            parseRows(results.data)
            setIsParsing(false)
          },
          error: () => {
            toast.error('Erro ao processar o arquivo CSV.')
            setIsParsing(false)
          },
        })
      } else {
        const buffer = await file.arrayBuffer()
        const wb = read(buffer, { type: 'array' })
        const ws = wb.Sheets[wb.SheetNames[0]]
        const data = utils.sheet_to_json<Record<string, string>>(ws, {
          defval: '',
          raw: false,
        })
        parseRows(data)
        setIsParsing(false)
      }
    } catch {
      toast.error('Erro ao ler o arquivo.')
      setIsParsing(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleConfirmImport = () => {
    if (validRows.length === 0) return
    onOpenChange(false)
    setParsedRows([])
    setFileName(null)
    toast.success(`${validRows.length} colaborador(es) importado(s) com sucesso!`)
  }

  const handleDownloadTemplate = () => {
    const csvContent = [
      TEMPLATE_HEADERS.join(','),
      TEMPLATE_EXAMPLE.join(','),
      TEMPLATE_EXAMPLE_INATIVO.join(','),
    ].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'template-colaboradores.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleClose = () => {
    setParsedRows([])
    setFileName(null)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className='sm:max-w-3xl'>
        <DialogHeader className='text-start'>
          <DialogTitle>Importar Colaboradores</DialogTitle>
          <DialogDescription>
            Faça upload de um arquivo <strong>.csv</strong> ou{' '}
            <strong>.xlsx</strong> com os dados dos colaboradores. Colunas
            esperadas:{' '}
            <span className='font-mono text-xs'>
              {TEMPLATE_HEADERS.join(', ')}
            </span>
            <br />
            <span className='text-xs'>
              A coluna <span className='font-mono'>status</span> é opcional
              (padrão <span className='font-mono'>ativo</span>). Use{' '}
              <span className='font-mono'>inativo</span> para registrar
              desligamentos em lote.
            </span>
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-4'>
          {/* Drop zone */}
          <div
            className='flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-muted-foreground/30 p-8 transition-colors hover:border-primary/50 hover:bg-muted/30'
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className='h-8 w-8 text-muted-foreground' />
            <p className='text-sm text-muted-foreground'>
              {fileName ? (
                <span className='font-medium text-foreground'>{fileName}</span>
              ) : (
                <>
                  Arraste um arquivo aqui ou{' '}
                  <span className='text-primary underline'>clique para selecionar</span>
                </>
              )}
            </p>
            <p className='text-xs text-muted-foreground'>CSV ou XLSX • Máx. 5MB</p>
            <input
              ref={fileInputRef}
              type='file'
              accept='.csv,.xlsx,.xls'
              className='hidden'
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleFile(file)
                e.target.value = ''
              }}
            />
          </div>

          {/* Resumo da validação */}
          {parsedRows.length > 0 && !isParsing && (
            <div className='flex items-center gap-3 text-sm'>
              <span className='text-muted-foreground'>
                {parsedRows.length} linha(s) lida(s)
              </span>
              <Badge variant='outline' className='border-teal-200 bg-teal-100/30 text-teal-900 dark:text-teal-200'>
                {validRows.length} válidas
              </Badge>
              {invalidRows.length > 0 && (
                <Badge variant='outline' className='border-destructive/30 bg-destructive/10 text-destructive'>
                  {invalidRows.length} com erro
                </Badge>
              )}
            </div>
          )}

          {/* Preview das linhas inválidas */}
          {invalidRows.length > 0 && (
            <Alert variant='destructive'>
              <AlertDescription>
                <p className='mb-2 font-medium'>Linhas com erro (serão ignoradas):</p>
                <ul className='list-inside list-disc space-y-1 text-xs'>
                  {invalidRows.slice(0, 5).map((r) => (
                    <li key={r.row}>
                      Linha {r.row}: {r.errors.join(', ')}
                    </li>
                  ))}
                  {invalidRows.length > 5 && (
                    <li>... e mais {invalidRows.length - 5} linha(s)</li>
                  )}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          {/* Preview das primeiras linhas válidas */}
          {validRows.length > 0 && (
            <div className='max-h-48 overflow-auto rounded-md border'>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Matrícula</TableHead>
                    <TableHead>Função</TableHead>
                    <TableHead>Unidade</TableHead>
                    <TableHead>GES</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {validRows.slice(0, 8).map((r) => {
                    const status = (r.data.status || 'ativo').toLowerCase()
                    return (
                      <TableRow key={r.row}>
                        <TableCell className='text-sm'>{r.data.nomeCompleto}</TableCell>
                        <TableCell className='font-mono text-xs'>{r.data.matricula}</TableCell>
                        <TableCell className='text-sm'>{r.data.funcao}</TableCell>
                        <TableCell className='text-sm'>{r.data.unidade}</TableCell>
                        <TableCell className='text-sm'>{r.data.ges}</TableCell>
                        <TableCell>
                          <Badge
                            variant='outline'
                            className={cn(
                              'text-xs capitalize',
                              status === 'inativo'
                                ? 'border-neutral-300 bg-neutral-300/40 text-neutral-600 dark:text-neutral-400'
                                : 'border-teal-200 bg-teal-100/30 text-teal-900 dark:text-teal-200'
                            )}
                          >
                            {status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                  {validRows.length > 8 && (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className='text-center text-xs text-muted-foreground'
                      >
                        ... e mais {validRows.length - 8} colaborador(es)
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </div>

        <DialogFooter className='gap-2 sm:justify-between'>
          <Button
            type='button'
            variant='outline'
            size='sm'
            onClick={handleDownloadTemplate}
            className='gap-2'
          >
            <Download size={14} />
            Baixar template CSV
          </Button>
          <div className='flex gap-2'>
            <Button variant='outline' onClick={handleClose}>
              Cancelar
            </Button>
            <Button
              onClick={handleConfirmImport}
              disabled={validRows.length === 0 || isParsing}
            >
              Importar {validRows.length > 0 ? `${validRows.length} colaborador(es)` : ''}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
