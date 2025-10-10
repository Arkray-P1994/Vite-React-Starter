import { baseUrl } from '@/lib/base-url'
import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useMiroTable2() {
  const { data, error, isLoading } = useSWR(
    `${baseUrl}/purchasing-api/public/dashboard/mirotb2/`,
    fetcher,
  )

  return {
    data: data ?? [],
    error,
    isLoading,
  }
}
