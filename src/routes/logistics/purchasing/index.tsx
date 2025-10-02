import { createFileRoute, redirect } from '@tanstack/react-router'

// const { user } = useUser();

export const Route = createFileRoute('/logistics/purchasing/')({
  beforeLoad: () => {
    throw redirect({ to: '/logistics/purchasing/dashboard' })
  },
})
