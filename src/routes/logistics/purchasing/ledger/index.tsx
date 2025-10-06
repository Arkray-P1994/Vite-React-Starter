import { Ledger } from '@/features/ledger'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/logistics/purchasing/ledger/')({
  component: Ledger,
})
