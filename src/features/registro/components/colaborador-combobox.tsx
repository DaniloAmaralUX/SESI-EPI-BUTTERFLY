import { useMemo, useState } from 'react'
import { Check, ChevronsUpDown } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { colaboradoresMock } from '@/features/colaboradores/data/colaboradores'
import { type Colaborador } from '@/features/colaboradores/data/schema'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'

const MAX_RESULTS = 8

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

type Props = {
  valueId: string | null
  selectedLabel?: string
  onSelect: (colab: Colaborador) => void
}

export function ColaboradorCombobox({
  valueId,
  selectedLabel,
  onSelect,
}: Props) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const ativos = useMemo(
    () => colaboradoresMock.filter((c) => c.status === 'ativo'),
    []
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base = q
      ? ativos.filter(
          (c) =>
            c.matricula.includes(q) ||
            c.nomeCompleto.toLowerCase().includes(q)
        )
      : ativos
    return base.slice(0, MAX_RESULTS)
  }, [ativos, query])

  const triggerLabel =
    selectedLabel ?? (valueId ? 'Colaborador selecionado' : 'Selecione um colaborador…')

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant='outline'
          role='combobox'
          aria-expanded={open}
          className='w-full justify-between font-normal'
        >
          <span className={cn(!valueId && 'text-muted-foreground')}>
            {triggerLabel}
          </span>
          <ChevronsUpDown className='ms-2 size-4 shrink-0 opacity-50' />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className='w-[--radix-popover-trigger-width] p-0'
        align='start'
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder='Buscar por matrícula ou nome…'
            value={query}
            onValueChange={setQuery}
          />
          <CommandList className='max-h-72'>
            <CommandEmpty>
              <div className='space-y-2 px-2 py-4 text-center text-sm'>
                <p>Nenhum colaborador encontrado.</p>
                <Link
                  to='/colaboradores'
                  className='text-xs text-primary hover:underline'
                >
                  Cadastrar novo colaborador →
                </Link>
              </div>
            </CommandEmpty>
            {filtered.map((c) => {
              const isSelected = c.id === valueId
              return (
                <CommandItem
                  key={c.id}
                  value={c.id}
                  onSelect={() => {
                    onSelect(c)
                    setOpen(false)
                    setQuery('')
                  }}
                  className='flex items-center gap-3'
                >
                  <Avatar className='size-8'>
                    <AvatarFallback className='text-xs'>
                      {initialsOf(c.nomeCompleto)}
                    </AvatarFallback>
                  </Avatar>
                  <div className='flex min-w-0 flex-1 flex-col'>
                    <span className='truncate font-medium'>
                      {c.nomeCompleto}
                    </span>
                    <span className='truncate text-xs text-muted-foreground'>
                      <span className='font-mono'>Mat. {c.matricula}</span>
                      {' · '}
                      {c.funcao}
                      {' · '}
                      {c.unidade}
                    </span>
                  </div>
                  {isSelected && (
                    <Check className='ms-auto size-4 shrink-0 text-primary' />
                  )}
                </CommandItem>
              )
            })}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
