import { Package, ShoppingCart, Ship, Calendar } from 'lucide-react'
import { ModuleCard } from './components/module-card'

export default function HomePage() {
  const modules = [
    {
      id: 'warehouse',
      title: 'Warehouse',
      description:
        'Manage inventory, stock levels, and warehouse operations with real-time tracking and optimization.',
      icon: Package,
      href: '/warehouse',
    },
    {
      id: 'purchasing',
      title: 'Purchasing',
      description:
        'Streamline procurement processes, vendor management, and purchase order workflows.',
      icon: ShoppingCart,
      href: '/logistics/purchasing',
    },
    {
      id: 'impex',
      title: 'Import/Export',
      description:
        'Handle international trade operations, customs documentation, and shipping logistics.',
      icon: Ship,
      href: '/impex',
    },
    {
      id: 'planning',
      title: 'Planning',
      description:
        'Optimize supply chain planning, demand forecasting, and resource allocation strategies.',
      icon: Calendar,
      href: '/planning',
    },
  ]

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}

      <main className="flex-1 overflow-auto">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-b from-muted/30 to-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-10">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground text-balance">
                Logistics Web Applications
              </h2>
              <p className="mt-4 text-md sm:text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
                Comprehensive supply chain management solutions designed to
                streamline your operations, enhance efficiency, and drive
                business growth.
              </p>
            </div>
          </div>
        </section>

        {/* Modules Grid */}
        <section className="py-12 sm:py-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {modules.map((module) => (
                <ModuleCard key={module.id} {...module} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
