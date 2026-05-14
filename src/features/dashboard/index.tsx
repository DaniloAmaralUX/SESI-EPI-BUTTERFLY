import { Link } from '@tanstack/react-router'
import { ClipboardPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { ConfigDrawer } from '@/components/config-drawer'
import { dashboardStatusData } from '@/features/epi/data/mock'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { ThemeSwitch } from '@/components/theme-switch'
import { StatusDonutChart } from './components/status-donut-chart'
import { UnitsBarChart } from './components/units-bar-chart'
import { UpcomingExpirationsTable } from './components/upcoming-expirations-table'

export function Dashboard() {
  const totalCollaborators = dashboardStatusData.reduce(
    (acc, item) => acc + item.value,
    0
  )

  return (
      <>
      <Header>
        <div className='ms-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main className='space-y-6'>
        <div className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
          <div className='flex flex-col gap-1'>
            <h1 className='text-3xl font-bold tracking-tight'>Dashboard</h1>
            <p className='text-muted-foreground'>
              Visão consolidada dos EPIs da unidade e acompanhamento de
              vencimentos próximos.
            </p>
          </div>
          <Button asChild size='lg' className='gap-2'>
            <Link to='/registro'>
              <ClipboardPlus size={18} />
              Novo Registro
            </Link>
          </Button>
        </div>

        <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
          <Card className='bg-primary text-primary-foreground md:col-span-2 xl:col-span-1 xl:row-span-1'>
            <CardHeader className='pb-2'>
              <CardDescription className='text-primary-foreground/80 uppercase tracking-wider text-xs font-semibold'>
                Total de colaboradores
              </CardDescription>
              <CardTitle className='text-5xl font-bold tabular-nums'>
                {totalCollaborators}
              </CardTitle>
            </CardHeader>
            <CardContent className='text-sm text-primary-foreground/80'>
              Base consolidada em 36 unidades do Sistema FIEPE.
            </CardContent>
          </Card>
          {dashboardStatusData.slice(0, 3).map((item) => (
            <Card key={item.label}>
              <CardHeader className='pb-2'>
                <CardDescription>{item.label}</CardDescription>
                <CardTitle className='text-3xl tabular-nums'>
                  {item.value}
                </CardTitle>
              </CardHeader>
              <CardContent className='text-sm text-muted-foreground'>
                {item.percentage}% do total monitorado.
              </CardContent>
            </Card>
          ))}
        </div>

        <div className='grid gap-4 xl:grid-cols-5'>
          <Card className='xl:col-span-2'>
            <CardHeader>
              <CardTitle>Status Geral dos EPIs</CardTitle>
              <CardDescription>
                Em dia, próximos ao vencimento, vencidos e não recebidos.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <StatusDonutChart />
            </CardContent>
          </Card>

          <Card className='xl:col-span-3'>
            <CardHeader>
              <CardTitle>EPIs por Unidade</CardTitle>
              <CardDescription>
                Volume de registros por unidade do Sistema FIEPE.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <UnitsBarChart />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Vencimentos Próximos</CardTitle>
            <CardDescription>
              Colaboradores com EPIs vencendo nos próximos 30 dias.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UpcomingExpirationsTable />
          </CardContent>
        </Card>
      </Main>
    </>
  )
}
