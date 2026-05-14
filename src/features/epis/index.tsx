import { getRouteApi } from '@tanstack/react-router'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { epis } from './data/epis'
import { EpisDialogs } from './components/epis-dialogs'
import { EpisPrimaryButtons } from './components/epis-primary-buttons'
import { EpisProvider } from './components/epis-provider'
import { EpisTable } from './components/epis-table'

const route = getRouteApi('/_authenticated/epis')

export function Epis() {
  const search = route.useSearch()
  const navigate = route.useNavigate()

  return (
    <EpisProvider>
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
            <h1 className='text-3xl font-bold tracking-tight'>EPIs</h1>
            <p className='text-muted-foreground'>
              Cadastre e gerencie os Equipamentos de Proteção Individual
              disponíveis para entrega.
            </p>
          </div>
          <EpisPrimaryButtons />
        </div>
        <EpisTable data={epis} search={search} navigate={navigate} />
      </Main>

      <EpisDialogs />
    </EpisProvider>
  )
}
