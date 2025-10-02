import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'
import HomePage from '@/features/home'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/logistics/')({
  component: HomePage,
})
