import {
  ClipboardPlus,
  HardHat,
  LayoutDashboard,
  SlidersHorizontal,
  Users,
} from 'lucide-react'
import { appIdentity, loggedTechnician } from '@/features/epi/data/mock'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: loggedTechnician.name,
    email: loggedTechnician.email,
    avatar: loggedTechnician.avatar,
  },
  teams: [],
  navGroups: [
    {
      title: appIdentity.name,
      items: [
        {
          title: 'Dashboard',
          url: '/dashboard',
          icon: LayoutDashboard,
        },
        {
          title: 'Novo Registro',
          url: '/registro',
          icon: ClipboardPlus,
        },
        {
          title: 'Colaboradores',
          url: '/colaboradores',
          icon: Users,
        },
        {
          title: 'EPIs',
          url: '/epis',
          icon: HardHat,
        },
        {
          title: 'Vida útil por unidade',
          url: '/epi-config-unidades',
          icon: SlidersHorizontal,
        },
      ],
    },
  ],
}
