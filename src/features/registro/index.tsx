import { Link, useNavigate } from '@tanstack/react-router'
import { colaboradoresMock } from '@/features/colaboradores/data/colaboradores'
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Fingerprint,
  KeyRound,
  LoaderCircle,
  MoreHorizontal,
  PenSquare,
  RotateCcw,
  XCircle,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { ConfigDrawer } from '@/components/config-drawer'
import { loggedTechnician } from '@/features/epi/data/mock'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { ThemeSwitch } from '@/components/theme-switch'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { ColaboradorCombobox } from './components/colaborador-combobox'
import { ColaboradorSummaryCard } from './components/colaborador-summary-card'
import { SignatureCanvas } from './components/signature-canvas'
import { RegistroStepper } from './components/registro-stepper'
import { registroSteps } from './types'
import { useRegistroWizard } from './store/use-registro-wizard'

export function RegistroWizard() {
  const {
    currentStep,
    submission,
    collaborator,
    epiSelection,
    signature,
    nextStep,
    prevStep,
    goToStep,
    startSubmission,
    completeSubmission,
    selectCollaboratorById,
    clearCollaborator,
    updateEpiSelection,
    updateEpiItem,
    updateSignature,
    reset,
  } = useRegistroWizard()

  useEffect(() => {
    if (submission.status !== 'submitting') return

    const timeout = window.setTimeout(() => {
      completeSubmission()
    }, 2500)

    return () => window.clearTimeout(timeout)
  }, [submission.status, completeSubmission])

  const navigate = useNavigate()
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false)

  const isWizardDirty =
    submission.status !== 'completed' && Boolean(collaborator.registration)

  const deliveredEpis = epiSelection.items.filter((item) => item.selected)

  const handleConfirm = () => {
    if (!signature.completed) return
    startSubmission()
  }

  const handleDownloadPdf = () => {
    toast.success('PDF gerado com sucesso e pronto para download.')
  }

  const handleNewRegister = () => {
    reset()
  }

  const canAdvance =
    (currentStep === 0 && Boolean(collaborator.registration)) ||
    (currentStep === 1 && deliveredEpis.length > 0) ||
    currentStep >= 2

  return (
    <>
      <Header>
        <div className='ms-auto flex items-center gap-4'>
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main fixed className='flex min-h-0 flex-col gap-6 overflow-y-auto pr-1'>
        <div className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
          <div className='flex flex-col gap-1'>
            <h1 className='text-3xl font-bold tracking-tight'>
              Registro de Entrega de EPI
            </h1>
            <p className='text-muted-foreground'>
              Fluxo guiado de entrega e assinatura de EPIs.
            </p>
          </div>
          <div className='flex gap-2'>
            <Button
              variant='secondary'
              onClick={() => {
                if (isWizardDirty) {
                  setShowLeaveConfirm(true)
                } else {
                  void navigate({ to: '/dashboard' })
                }
              }}
            >
              Voltar ao dashboard
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant='outline'
                  size='icon'
                  aria-label='Mais ações do registro'
                >
                  <MoreHorizontal size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end'>
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onSelect={reset}
                    className='text-destructive focus:text-destructive'
                  >
                    <RotateCcw size={16} />
                    Reiniciar rascunho
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <RegistroStepper currentStep={currentStep} onStepClick={goToStep} />

        {submission.status === 'submitting' ? (
          <Card className='border-dashed'>
            <CardContent className='flex min-h-96 flex-col items-center justify-center gap-4 text-center'>
              <LoaderCircle className='size-14 animate-spin text-primary' />
              <div className='flex flex-col gap-2'>
                <h2 className='text-2xl font-semibold'>
                  Processando registro de EPI
                </h2>
                <p className='max-w-xl text-muted-foreground'>
                  Arquivando dados no GED e no TOTVS, gerando comprovante e
                  finalizando o registro.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : submission.status === 'completed' ? (
          <div className='flex flex-col gap-6'>
            <Card>
              <CardContent className='flex flex-col items-center gap-4 py-10 text-center'>
                <CheckCircle2 className='size-16 text-status-ok' />
                <div className='flex flex-col gap-2'>
                  <h2 className='text-3xl font-bold'>
                    EPI registrado com sucesso!
                  </h2>
                  <p className='max-w-2xl text-muted-foreground'>
                    O registro foi arquivado no GED e no TOTVS. O PDF foi
                    gerado automaticamente.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className='grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]'>
              <Card>
                <CardHeader>
                  <CardTitle>Resumo do registro</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableBody>
                      <SummaryRow label='Colaborador' value={collaborator.name} />
                      <SummaryRow
                        label='Matrícula'
                        value={collaborator.registration}
                      />
                      <SummaryRow
                        label='Data do Registro'
                        value={submission.completedAt}
                      />
                      <SummaryRow
                        label='Técnico Responsável'
                        value={loggedTechnician.name}
                      />
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>EPIs entregues neste registro</CardTitle>
                  <CardDescription>
                    Apenas os itens marcados na etapa de seleção seguem para a
                    conclusão.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {deliveredEpis.length > 0 ? (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Descrição</TableHead>
                          <TableHead>C.A.</TableHead>
                          <TableHead>Qtd</TableHead>
                          <TableHead>Recebimento</TableHead>
                          <TableHead>Vencimento</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {deliveredEpis.map((epi) => (
                          <TableRow key={epi.id}>
                            <TableCell className='font-medium'>
                              {epi.description}
                            </TableCell>
                            <TableCell>{epi.ca}</TableCell>
                            <TableCell>{epi.quantity}</TableCell>
                            <TableCell>{formatDate(epi.receivedAt)}</TableCell>
                            <TableCell>{formatDate(epi.expiresAt)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  ) : (
                    <div className='rounded-xl border border-dashed bg-muted/20 p-6 text-sm text-muted-foreground'>
                      Nenhum EPI foi selecionado neste registro.
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className='flex flex-wrap gap-3'>
              <Button onClick={handleDownloadPdf}>Baixar PDF</Button>
              <Button variant='outline' onClick={handleNewRegister}>
                Novo Registro
              </Button>
              <Button asChild variant='secondary'>
                <Link to='/dashboard'>Voltar ao Dashboard</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className='grid gap-6'>
            <Card>
              <CardHeader>
                <CardTitle>{registroSteps[currentStep].title}</CardTitle>
                <CardDescription>
                  {registroSteps[currentStep].description}
                </CardDescription>
              </CardHeader>
              <CardContent className='flex flex-col gap-6'>
                {currentStep === 0 && (
                  <div className='flex flex-col gap-6'>
                    <div className='flex flex-col gap-2'>
                      <Label htmlFor='colaborador-combobox'>
                        Colaborador
                      </Label>
                      <ColaboradorCombobox
                        valueId={
                          collaborator.registration
                            ? (colaboradoresMock.find(
                                (c) => c.matricula === collaborator.registration
                              )?.id ?? null)
                            : null
                        }
                        selectedLabel={
                          collaborator.registration
                            ? `${collaborator.name} — Mat. ${collaborator.registration}`
                            : undefined
                        }
                        onSelect={(c) => selectCollaboratorById(c.id)}
                      />
                      <p className='text-xs text-muted-foreground'>
                        Não encontrou? {' '}
                        <Link
                          to='/colaboradores'
                          className='text-primary hover:underline'
                        >
                          Cadastrar novo colaborador →
                        </Link>
                      </p>
                    </div>

                    {collaborator.registration && (
                      <ColaboradorSummaryCard
                        collaborator={collaborator}
                        ges={epiSelection.ges}
                        onClear={clearCollaborator}
                      />
                    )}
                  </div>
                )}

                {currentStep === 1 && (
                  <div className='grid gap-4'>
                    <Card className='border-dashed'>
                      <CardHeader className='pb-4'>
                        <CardTitle className='text-base'>
                          {epiSelection.origem === 'setor'
                            ? `EPIs vinculados ao setor ${epiSelection.setor}`
                            : `EPIs vinculados ao GES ${epiSelection.ges}`}
                        </CardTitle>
                        <CardDescription>
                          {epiSelection.origem === 'setor'
                            ? `Itens pré-vinculados ao setor do colaborador (GES ${epiSelection.ges}). Marque apenas os entregues neste atendimento.`
                            : 'Marque apenas os itens entregues neste atendimento.'}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className='w-14'>Selecionar</TableHead>
                              <TableHead>Descrição</TableHead>
                              <TableHead>C.A.</TableHead>
                              <TableHead className='w-28'>Quantidade</TableHead>
                              <TableHead className='w-44'>
                                Data de recebimento
                              </TableHead>
                              <TableHead className='w-44'>
                                Data de vencimento
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {epiSelection.items.map((item) => (
                              <TableRow
                                key={item.id}
                                className={cn(
                                  'align-top',
                                  item.selected && 'bg-primary/5'
                                )}
                              >
                                <TableCell>
                                  <Checkbox
                                    checked={item.selected}
                                    onCheckedChange={(checked) =>
                                      updateEpiItem(item.id, {
                                        selected: checked === true,
                                      })
                                    }
                                    aria-label={`Selecionar ${item.description}`}
                                  />
                                </TableCell>
                                <TableCell className='font-medium'>
                                  {item.description}
                                </TableCell>
                                <TableCell>{item.ca}</TableCell>
                                <TableCell>
                                  <Input
                                    type='number'
                                    min={1}
                                    value={String(item.quantity)}
                                    onChange={(event) =>
                                      updateEpiItem(item.id, {
                                        quantity: Math.max(
                                          1,
                                          Number(event.target.value) || 1
                                        ),
                                      })
                                    }
                                  />
                                </TableCell>
                                <TableCell>
                                  <Input
                                    type='date'
                                    value={item.receivedAt}
                                    onChange={(event) =>
                                      updateEpiItem(item.id, {
                                        receivedAt: event.target.value,
                                      })
                                    }
                                  />
                                </TableCell>
                                <TableCell>
                                  <Input
                                    type='date'
                                    value={item.expiresAt}
                                    onChange={(event) =>
                                      updateEpiItem(item.id, {
                                        expiresAt: event.target.value,
                                      })
                                    }
                                  />
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </CardContent>
                    </Card>

                    <div className='grid gap-2'>
                      <Label htmlFor='notes'>Observações gerais</Label>
                      <Textarea
                        id='notes'
                        value={epiSelection.notes}
                        onChange={(event) =>
                          updateEpiSelection({ notes: event.target.value })
                        }
                        placeholder='Registre observações do atendimento ou da entrega.'
                      />
                    </div>

                    <div className='rounded-xl border border-dashed bg-muted/20 p-4 text-sm text-muted-foreground'>
                      <span className='font-medium text-foreground'>
                        {deliveredEpis.length}
                      </span>{' '}
                      EPI(s) selecionado(s) para seguir no registro.
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className='grid gap-4 xl:grid-cols-3'>
                    <Card className='xl:col-span-3'>
                      <CardHeader>
                        <CardTitle>Revisão dos EPIs selecionados</CardTitle>
                        <CardDescription>
                          Confira os itens abaixo antes de capturar a assinatura
                          do colaborador.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        {deliveredEpis.length > 0 ? (
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Descrição</TableHead>
                                <TableHead>Quantidade</TableHead>
                                <TableHead>Vencimento</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {deliveredEpis.map((epi) => (
                                <TableRow key={epi.id}>
                                  <TableCell className='font-medium'>
                                    {epi.description}
                                  </TableCell>
                                  <TableCell>{epi.quantity}</TableCell>
                                  <TableCell>
                                    {formatDate(epi.expiresAt)}
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        ) : (
                          <div className='rounded-xl border border-dashed bg-muted/20 p-6 text-sm text-muted-foreground'>
                            Nenhum EPI selecionado para revisão.
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <SignatureOption
                      title='Biometria Digital'
                      description='Solicite ao colaborador que posicione o dedo no leitor.'
                      icon={Fingerprint}
                      completed={signature.method === 'biometria'}
                      buttonText='Simular leitura biométrica'
                      successText='Impressão digital capturada com sucesso'
                      onConfirm={() =>
                        updateSignature({
                          method: 'biometria',
                          completed: true,
                        })
                      }
                    />

                    <SignatureOption
                      title='Reconhecimento Facial'
                      description='Posicione o rosto do colaborador em frente à câmera.'
                      icon={Camera}
                      completed={signature.method === 'facial'}
                      buttonText='Simular reconhecimento facial'
                      successText='Rosto reconhecido com sucesso'
                      onConfirm={() =>
                        updateSignature({
                          method: 'facial',
                          completed: true,
                        })
                      }
                    />

                    <Card
                      className={cn(
                        'border-dashed',
                        signature.method === 'manual' &&
                          'border-status-ok bg-status-ok/10'
                      )}
                    >
                      <CardHeader>
                        <CardTitle className='flex items-center gap-2 text-base'>
                          <PenSquare
                            className={cn(
                              'size-5 text-muted-foreground',
                              signature.method === 'manual' && 'text-status-ok'
                            )}
                          />
                          Assinatura Manual
                        </CardTitle>
                        <CardDescription>
                          O colaborador pode assinar com mouse ou toque.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className='flex flex-col gap-3'>
                        <SignatureCanvas
                          value={signature.manualDataUrl}
                          onChange={(value) =>
                            updateSignature({
                              method: value ? 'manual' : '',
                              completed: !!value,
                              manualDataUrl: value,
                            })
                          }
                        />
                        {signature.method === 'manual' &&
                          signature.completed && (
                            <p className='flex items-center gap-2 text-sm font-medium text-status-ok'>
                              <CheckCircle2 size={16} />
                              Assinatura manual capturada com sucesso
                            </p>
                          )}
                      </CardContent>
                    </Card>

                    <Card
                      className={cn(
                        'border-dashed xl:col-span-3',
                        signature.method === 'token' &&
                          'border-status-ok bg-status-ok/10'
                      )}
                    >
                      <CardHeader>
                        <CardTitle className='flex items-center gap-2 text-base'>
                          <KeyRound
                            className={cn(
                              'size-5 text-muted-foreground',
                              signature.method === 'token' && 'text-status-ok'
                            )}
                          />
                          Confirmação por Token
                        </CardTitle>
                        <CardDescription>
                          Útil quando não há iPad ou câmera disponível. O
                          colaborador usa um número pessoal fixo para confirmar
                          o recebimento sem biometria ou foto.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className='flex flex-col gap-3'>
                        <div className='grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end'>
                          <div className='grid gap-1.5'>
                            <Label htmlFor='token-input'>
                              Token do colaborador
                            </Label>
                            <Input
                              id='token-input'
                              inputMode='numeric'
                              pattern='[0-9]*'
                              maxLength={6}
                              placeholder='Ex: 1234'
                              className='font-mono tracking-widest'
                              aria-describedby={!collaborator.tokenEntrega ? 'token-hint' : undefined}
                              value={signature.tokenInput}
                              onChange={(e) => {
                                const v = e.target.value.replace(/\D/g, '')
                                updateSignature({
                                  tokenInput: v,
                                  tokenError: '',
                                  method:
                                    signature.method === 'token' && !v
                                      ? ''
                                      : signature.method,
                                  completed:
                                    signature.method === 'token'
                                      ? false
                                      : signature.completed,
                                })
                              }}
                              disabled={!collaborator.tokenEntrega}
                            />
                            {!collaborator.tokenEntrega && (
                              <p id='token-hint' className='text-xs text-muted-foreground'>
                                Selecione um colaborador pela matrícula para
                                habilitar este método.
                              </p>
                            )}
                          </div>
                          <Button
                            type='button'
                            variant='outline'
                            disabled={
                              !collaborator.tokenEntrega ||
                              signature.tokenInput.length < 4
                            }
                            onClick={() => {
                              if (
                                signature.tokenInput ===
                                collaborator.tokenEntrega
                              ) {
                                updateSignature({
                                  method: 'token',
                                  completed: true,
                                  tokenError: '',
                                })
                              } else {
                                updateSignature({
                                  method: '',
                                  completed: false,
                                  tokenError:
                                    'Token incorreto. Verifique com o colaborador.',
                                })
                              }
                            }}
                          >
                            Confirmar token
                          </Button>
                        </div>
                        {signature.method === 'token' &&
                          signature.completed && (
                            <p className='flex items-center gap-2 text-sm font-medium text-status-ok'>
                              <CheckCircle2 size={16} />
                              Entrega confirmada via token do colaborador.
                            </p>
                          )}
                        {signature.tokenError && (
                          <p className='flex items-center gap-2 text-sm font-medium text-destructive'>
                            <XCircle size={16} />
                            {signature.tokenError}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                )}

                <div className='flex items-center justify-between border-t pt-4'>
                  <Button
                    variant='outline'
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className='gap-2'
                  >
                    <ArrowLeft size={16} />
                    Voltar
                  </Button>

                  {currentStep < registroSteps.length - 1 ? (
                    <Button
                      size='lg'
                      onClick={nextStep}
                      className='gap-2'
                      disabled={!canAdvance}
                    >
                      Próximo
                      <ArrowRight size={16} />
                    </Button>
                  ) : (
                    <Button
                      size='lg'
                      disabled={!signature.completed}
                      className='gap-2'
                      onClick={handleConfirm}
                    >
                      Confirmar Registro
                      <CheckCircle2 size={16} />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </Main>

      <ConfirmDialog
        open={showLeaveConfirm}
        onOpenChange={setShowLeaveConfirm}
        title='Sair do registro?'
        desc='O rascunho atual será descartado. Essa ação não pode ser desfeita.'
        confirmText='Sair sem salvar'
        cancelBtnText='Continuar preenchendo'
        destructive
        handleConfirm={() => {
          reset()
          void navigate({ to: '/dashboard' })
        }}
      />
    </>
  )
}

type SignatureOptionProps = {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  completed: boolean
  buttonText: string
  successText: string
  onConfirm: () => void
}

function SignatureOption({
  title,
  description,
  icon: Icon,
  completed,
  buttonText,
  successText,
  onConfirm,
}: SignatureOptionProps) {
  return (
    <Card
      className={cn(
        'border-dashed',
        completed && 'border-status-ok bg-status-ok/10'
      )}
    >
      <CardHeader>
        <CardTitle className='flex items-center gap-2 text-base'>
          <Icon
            className={cn(
              'size-5 text-muted-foreground',
              completed && 'text-status-ok'
            )}
          />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className='flex flex-col gap-3'>
        <div className='flex min-h-32 items-center justify-center rounded-xl border border-dashed bg-muted/30'>
          {completed ? (
            <CheckCircle2 className='size-12 text-status-ok' />
          ) : (
            <Icon className='size-12 text-muted-foreground' />
          )}
        </div>
        <Button type='button' variant='outline' onClick={onConfirm}>
          {buttonText}
        </Button>
        {completed && (
          <p className='flex items-center gap-2 text-sm font-medium text-status-ok'>
            <CheckCircle2 size={16} />
            {successText}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <TableRow>
      <TableCell className='font-medium text-muted-foreground'>
        {label}
      </TableCell>
      <TableCell className='text-end'>{value}</TableCell>
    </TableRow>
  )
}

function formatDate(value: string) {
  if (!value) return '-'

  const [year, month, day] = value.split('-')
  if (!year || !month || !day) return value

  return `${day}/${month}/${year}`
}
