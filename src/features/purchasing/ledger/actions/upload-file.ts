// hooks/useVendor.ts
'use client'

import { mutate } from 'swr'
import useSWRMutation from 'swr/mutation'
import { showErrorToast } from '@/components/toast/error-toast'
import { showSuccessToast } from '@/components/toast/success-toast'
import { baseUrl } from '@/lib/base-url'
import { useLedgerQuery } from '@/hooks/use-ledger-query'

export const FILE_UPLOAD_URL =
  `${baseUrl}/purchasing-api/public/ledger/attachment/store` as const

function extractErrorMessage(data: any): string | undefined {
  // Common fields
  if (typeof data?.message === 'string') return data.message
  if (typeof data?.error?.message === 'string') return data.error.message

  // Laravel/MySQL-ish shapes
  if (Array.isArray(data?.error?.errorInfo) && data.error.errorInfo[2]) {
    return String(data.error.errorInfo[2])
  }
  if (Array.isArray(data?.errors)) return data.errors.join(', ')
  if (typeof data?.error === 'string') return data.error
  return undefined
}

function hasAppLevelError(data: any): boolean {
  // Heuristics: presence of `error` key or explicit success flag
  if (data?.error) return true
  if (typeof data?.success === 'boolean' && !data.success) return true
  return false
}

async function request(url: string, payload: FormData) {
  const res = await fetch(url, {
    method: 'POST',
    body: payload,
    headers: { accept: 'application/json' },
  })

  // Try to parse JSON body regardless of status
  let data: any = null
  try {
    data = await res.json()
  } catch {
    data = null
  }

  // Throw on HTTP errors
  if (!res.ok) {
    throw new Error(
      extractErrorMessage(data) || `HTTP error! status: ${res.status}`,
    )
  }

  // Throw on application-level errors (HTTP 200 with { error: ... })
  if (hasAppLevelError(data)) {
    throw new Error(extractErrorMessage(data) || 'Upload failed.')
  }

  return data as unknown
}

export function useUploadLedgerFiles(id: string | number) {
  const { qs } = useLedgerQuery()
  return useSWRMutation<unknown, Error, string, FormData>(
    FILE_UPLOAD_URL,
    async (_url, { arg }) => {
      const fd = arg instanceof FormData ? arg : new FormData()

      // Ensure vendor ID fields
      fd.set('id', String(id))
      fd.set('document_id', String(id))

      // Optional: debug the payload (remove if noisy)
      if (typeof window !== 'undefined') {
        console.groupCollapsed('Upload payload fields')
        for (const [k, v] of fd.entries()) {
          console.log(k, v instanceof File ? `${v.name} (${v.size})` : v)
        }
        console.groupEnd()
      }

      return request(FILE_UPLOAD_URL, fd)
    },
    {
      onSuccess: (raw: any) => {
        const msg =
          typeof raw?.message === 'string' ? raw.message : 'Upload Successful'
        const count = Array.isArray(raw?.files) ? raw.files.length : 0
        const extra = count ? ` (${count} file${count > 1 ? 's' : ''})` : ''
        showSuccessToast(`${msg}${extra}`)

        // Revalidate relevant endpoints
        mutate(`${baseUrl}/purchasing-api/public/ledger?${qs}`)
      },
      onError: () => {
        showErrorToast('Failed to upload files')
      },
    },
  )
}
