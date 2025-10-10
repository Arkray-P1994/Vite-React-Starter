// hooks/useVendor.ts
'use client'

import { showErrorToast } from '@/components/toast/error-toast'
import { showSuccessToast } from '@/components/toast/success-toast'
import { baseUrl } from '@/lib/base-url'
import { useNavigate } from '@tanstack/react-router'
import { mutate } from 'swr'
import useSWRMutation from 'swr/mutation'

// --- API CONFIG ---
export const API_URL = `${baseUrl}/purchasing-api/public/ledger/store` as const

// Generic request wrapper that handles FormData and JSON
async function request(url: string, payload?: FormData | object) {
  const isFormData =
    typeof FormData !== 'undefined' && payload instanceof FormData

  const res = await fetch(url, {
    method: payload ? 'POST' : 'GET',
    body: payload
      ? isFormData
        ? (payload as FormData)
        : JSON.stringify(payload)
      : undefined,
    headers: isFormData
      ? { accept: 'application/json' }
      : { accept: 'application/json', 'Content-Type': 'application/json' },
  })

  if (!res.ok) {
    try {
      const errJson = await res.json()
      throw new Error(errJson?.message || `HTTP error! status: ${res.status}`)
    } catch (_) {
      throw new Error(`HTTP error! status: ${res.status}`)
    }
  }

  return (await res.json()) as unknown
}

// SWR fetcher
const addLedgerFetcher = (url: string, { arg }: { arg: FormData }) =>
  request(url, arg)

// Response shape (best-effort; adapt if backend differs)
export type StoreResponse = {
  success: string
  attachements?: Array<{
    docuemnt_id: string
    file_name: string
    origin_file_name: string
  }>
}

export function useCreateLedger() {
  const navigate = useNavigate()
  return useSWRMutation<unknown, Error, string, FormData>(
    API_URL,
    addLedgerFetcher,
    {
      onSuccess: (raw) => {
        const data = raw as Partial<StoreResponse>
        const msg =
          typeof data?.success === 'string' && data.success
            ? data.success
            : 'Upload successful'

        const uploadedFilesCount = Array.isArray(data?.attachements)
          ? data.attachements.length
          : 0

        const extra =
          uploadedFilesCount > 0
            ? ` (uploaded ${uploadedFilesCount} file${uploadedFilesCount > 1 ? 's' : ''})`
            : ''
        showSuccessToast(`${msg}${extra}`)
        mutate(`${baseUrl}/ledger-api/public`)
        navigate({
          to: '/logistics/purchasing/ledger',
          search: { sort: 'id:desc' },
        })
      },
      onError: (err: any) => {
        showErrorToast(err?.message || 'Failed to upload files')
      },
    },
  )
}
