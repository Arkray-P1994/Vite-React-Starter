import { z } from 'zod'

export const ledgerFormSchema = z.object({
  id: z.string().optional(),
  supplier_name: z.string().min(1, { message: 'Supplier is required' }),
  type: z.string().min(1, { message: 'Supplier is required' }),
  document_number: z.string().min(1, { message: 'Supplier is required' }),
  date: z.date(),
  attachments: z.array(z.instanceof(File)).optional(),
})

export type LedgerFormValues = z.infer<typeof ledgerFormSchema>

export function formatDateForSubmission(date: Date): string {
  const manilaOffsetMs = 8 * 60 * 60 * 1000 // UTC+8
  const manilaTime = new Date(date.getTime() + manilaOffsetMs)

  const year = manilaTime.getUTCFullYear()
  const month = String(manilaTime.getUTCMonth() + 1).padStart(2, '0')
  const day = String(manilaTime.getUTCDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function formatItemCodes(itemCodes: string): string {
  return itemCodes
    .split(/\s+/)
    .filter((code) => code.trim() !== '')
    .join(',')
}

export function appendFilesToFormData(
  formData: FormData,
  value?: File | File[] | FileList | null,
) {
  if (!value) return

  const files = Array.isArray(value)
    ? value
    : value instanceof FileList
      ? Array.from(value)
      : [value]

  files.forEach((file) => {
    formData.append(`attachments`, file, file.name)
  })
}

export const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'credit':
      return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800'
    case 'debit':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800'
  }
}

export const canPreview = (filename: string) => {
  const extension = filename.toLowerCase().split('.').pop()
  return ['pdf', 'jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(
    extension || '',
  )
}
