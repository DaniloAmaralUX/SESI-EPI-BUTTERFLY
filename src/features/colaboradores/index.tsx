import { getRouteApi } from '@tanstack/react-router'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { colaboradores } from './data/colaboradores'
import { ColaboradoresDialogs } from './components/colaboradores-dialogs'
import { ColaboradoresPrimaryButtons } from './components/colaboradores-primary-buttons'
import { ColaboradoresProvider } from './components/colaboradores-provider'
import { ColaboradoresTable } from './components/colaboradores-table'

const route = getRouteApi('/_authenticated/colaboradores')

export function Colaboradores() {
  const search = route.useSearch()
  const navigate = route.useNavigate()

  return (
    <ColaboradoresProvider>
      <Header fixed>
        <Search />
        <div className='ms-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main className='flex flex-1 flex-col gap-4 sm:gap-6'>
        <div className='flex flex-wrap items-end justify-between gap-2'>
          <div>
            <h1 className='text-3xl font-bold tracking-tight'>Colaboradores</h1>
            <p className='text-muted-foreground'>
              Gerencie os colaboradores vinculados ao processo de entrega de EPI.
            </p>
          </div>
          <ColaboradoresPrimaryButtons />
        </div>
        <ColaboradoresTable
          data={colaboradores}
          search={search}
          navigate={navigate}
        />
      </Main>

      <ColaboradoresDialogs />
    </ColaboradoresProvider>
  )
}
