import { useMiroTable1 } from '@/api/fetch-miro-table1'
import { useMiroTable2 } from '@/api/fetch-miro-table2'
import { useMessages } from '@/api/fetch-purchasing-messages'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { TopNav } from '@/components/layout/top-nav'
import { ThemeSwitch } from '@/components/theme-switch'
import { Skeleton } from '@/components/ui/skeleton'
import { ChartAreaInteractive } from '@/features/purchasing/dashoard/messages-chart'
import MirotTable1 from '@/features/purchasing/dashoard/miro-table1'
import MiroTable2 from '@/features/purchasing/dashoard/miro-table2'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/logistics/purchasing/dashboard/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data, isLoading } = useMessages()
  const { data: tb1Data, isLoading: tb1DataisLoading } = useMiroTable1()
  const { data: tb2Data, isLoading: tb2DataisLoading } = useMiroTable2()

  if (isLoading || tb1DataisLoading || tb2DataisLoading)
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
          <div className="flex items-center space-x-4 rounded-3xl">
            <Skeleton className="h-[373px] w-full " />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
            <div className="lg:col-span-2">
              <Skeleton className="h-[373px] w-full " />
            </div>
            <div className="lg:col-span-1">
              <Skeleton className="h-[373px] w-full " />
            </div>
          </div>
        </Main>
      </>
    )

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
          <ChartAreaInteractive chartData={data} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
          <div className="lg:col-span-2">
            <MirotTable1 data={tb1Data} />
          </div>
          <div className="lg:col-span-1">
            <MiroTable2 data={tb2Data} />
          </div>
        </div>
      </Main>
    </>
  )
}
const topNav = [
  {
    title: 'Dashboard',
    href: '/logistics/purchasing/dashboard',
    isActive: true,
    disabled: false,
  },
  {
    title: 'Purchasing',
    href: '/logistics/purchasing/purchasing-page',
    isActive: false,
  },
  {
    title: 'Miro',
    href: '/logistics/purchasing/miro',
    isActive: false,
  },
  {
    title: 'Vendor',
    href: '/logistics/purchasing/vendor',
    isActive: false,
  },
  {
    title: 'Ledger',
    href: '/logistics/purchasing/ledger',
    isActive: false,
  },
]
