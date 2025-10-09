import type { LedgerFormValues } from '@/features/utils/utils'
import type { Ledger } from '../../data/schema'

export interface LedgerCreateFormProps {
  data?: Partial<LedgerFormValues>
  action: 'create' | 'update'
  setOpen: (open: boolean) => void
}
export type FormActionsProps = {
  action: 'create' | 'update'
  isLoading: boolean
  isDirty?: boolean
  onCancel: () => void
}
export type LedgerFile = {
  id: number | string
  origin_file_name: string
  file_loc: string
}

export type LedgerWithFiles = Ledger & {
  attachments?: LedgerFile[]
}

export type UpdateFilesFormProps = {
  data?: Partial<LedgerWithFiles> | { id: string | number; [key: string]: any }
  action: 'create' | 'update'
  setOpen: (boolean: false) => void
}
