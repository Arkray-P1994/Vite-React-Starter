import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { TopNav } from '@/components/layout/top-nav'
import { ThemeSwitch } from '@/components/theme-switch'
import { ChartAreaInteractive } from '@/features/purchasing/dashoard/messages-chart'
import MirotTable1 from '@/features/purchasing/dashoard/miro-table1'
import MiroTable2 from '@/features/purchasing/dashoard/miro-table2'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/logistics/purchasing/dashboard/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <Header>
        <TopNav links={topNav} />
        <div className="ms-auto flex items-center space-x-4">
          {/* <Search /> */}
          <ThemeSwitch />
          <ConfigDrawer />
          {/* <ProfileDropdown /> */}
        </div>
      </Header>

      <Main>
        <div className="-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12">
          <ChartAreaInteractive />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
          <div className="lg:col-span-2">
            <MirotTable1 />
          </div>
          <div className="lg:col-span-1">
            <MiroTable2 />
          </div>
        </div>
      </Main>
    </>
  )
}
const topNav = [
  {
    title: 'Overview',
    href: 'dashboard/overview',
    isActive: true,
    disabled: false,
  },
  {
    title: 'Customers',
    href: 'dashboard/customers',
    isActive: false,
    disabled: true,
  },
  {
    title: 'Products',
    href: 'dashboard/products',
    isActive: false,
    disabled: true,
  },
  {
    title: 'Settings',
    href: 'dashboard/settings',
    isActive: false,
    disabled: true,
  },
]
