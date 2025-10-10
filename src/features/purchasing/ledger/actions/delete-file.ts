import { showErrorToast } from '@/components/toast/error-toast'
import { showSuccessToast } from '@/components/toast/success-toast'
import { fetcher } from '@/features/utils/fetcher'
import { useLedgerQuery } from '@/hooks/use-ledger-query'
import { baseUrl } from '@/lib/base-url'
import { mutate } from 'swr'
import useSWRMutation from 'swr/mutation'

// --- Utility fetcher ---
// The second parameter from SWRMutation = { arg: any }
const deleteLedger = async (
  url: string,
  { arg }: { arg: { id: number | string } },
) => {
  // build the URL dynamically from the arg.id
  return fetcher(`${url}?id=${arg.id}`, {
    method: 'DELETE', // or POST depending on your API
  })
}

// Hook with no id prop; trigger will receive the id
export function useDeleteFile() {
  const { qs } = useLedgerQuery()
  return useSWRMutation(
    `${baseUrl}/purchasing-api/public/ledger/attachment/delete`,
    deleteLedger,
    {
      onSuccess: () => {
        showSuccessToast(`File deleted successfully`)
        mutate(`${baseUrl}/purchasing-api/public/ledger?${qs}`)
      },
      onError: () => {
        showErrorToast('Failed to delete file')
      },
    },
  )
}
