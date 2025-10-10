import { baseUrl } from '@/lib/base-url'
import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useMessages() {
  const { data, error, isLoading } = useSWR(
    `${baseUrl}/purchasing-api/public/dashboard/messages/`,
    fetcher,
  )

  return {
    data: data ?? [],
    error,
    isLoading,
  }
}
