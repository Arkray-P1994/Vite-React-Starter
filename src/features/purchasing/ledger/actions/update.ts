// hooks/useUpdateLedger.ts
import { showErrorToast } from '@/components/toast/error-toast'
import { showSuccessToast } from '@/components/toast/success-toast'
import { fetcher } from '@/features/utils/fetcher'
import { useLedgerQuery } from '@/hooks/use-ledger-query'
import { baseUrl } from '@/lib/base-url'
import { mutate } from 'swr'
import useSWRMutation from 'swr/mutation'

type UpdateLedgerArg = Record<string, unknown>

const updateLedger = (url: string, { arg }: { arg: UpdateLedgerArg }) =>
  fetcher(url, arg)

export function useUpdateLedger(params?: { id?: string }) {
  const id = params?.id
  const { qs } = useLedgerQuery()

  const key = id ? `${baseUrl}/purchasing-api/public/ledger/update` : null

  return useSWRMutation(key, updateLedger, {
    onSuccess: () => {
      showSuccessToast('Ledger updated successfully!')
      // mutate the listing with current query params
      mutate(`${baseUrl}/purchasing-api/public/ledger?${qs}`)
    },
    onError: () => {
      showErrorToast('Failed to update Ledger')
    },
  })
}
