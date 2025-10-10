import { showErrorToast } from '@/components/toast/error-toast'
import { showSuccessToast } from '@/components/toast/success-toast'
import { fetcher } from '@/features/utils/fetcher'
import { useLedgerQuery } from '@/hooks/use-ledger-query'
import { baseUrl } from '@/lib/base-url'
import { mutate } from 'swr'
import useSWRMutation from 'swr/mutation'
// --- Utility fetcher ---

const deleteLedger = async (url: string) => {
  return fetcher(url, {})
}

export function useDeleteLedger({ id }: { id: Number | String }) {
  const { qs } = useLedgerQuery()
  return useSWRMutation(
    `${baseUrl}/purchasing-api/public/ledger/delete?id=${id} `,
    deleteLedger,
    {
      onSuccess: () => {
        showSuccessToast(`Ledger deleted successfully`)
        mutate(`${baseUrl}/purchasing-api/public/ledger?${qs}`)
      },
      onError: () => {
        showErrorToast('Failed to delete ledger')
      },
    },
  )
}
