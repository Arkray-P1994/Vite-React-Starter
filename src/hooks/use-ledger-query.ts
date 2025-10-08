// hooks/useLedgerQuery.ts
import { useQueryState } from 'nuqs'

export function useLedgerQuery() {
  const [page] = useQueryState('page', { defaultValue: '1' })
  const [pageSize] = useQueryState('pageSize', { defaultValue: '10' })
  const [supplier_name] = useQueryState('filter', { defaultValue: '' })
  const [sort] = useQueryState('sort', { defaultValue: '' })

  const pageVal = page ?? '1'
  const limitVal = pageSize ?? '10'

  const paramsObj: Record<string, string> = {
    page: pageVal,
    limit: limitVal,
  }

  // Only attach when non-empty
  if (supplier_name) paramsObj.supplier_name = supplier_name
  if (sort) paramsObj.sort = sort

  const qs = new URLSearchParams(paramsObj).toString()

  return { paramsObj, qs }
}
