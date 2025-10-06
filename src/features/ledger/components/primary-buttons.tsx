// import { Download, Plus } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import { useTasks } from './tasks-provider'
// import { LedgerActionsSheet } from '@/components/sheet/actions-sheet'
// import { useState } from 'react'

export function PrimaryButtons() {
  // const [open, setOpen] = useState(false)
  return (
    <div className="flex justify-end gap-2">
      {/* <Button
        variant="outline"
        className="space-x-1"
        // onClick={() => setOpen('import')}
      >
        <span>Import</span> <Download size={18} />
      </Button> */}
      {/* <Button
        className="space-x-1"
        //  onClick={() => setOpen('create')}
      >
        <span>Create</span> <Plus size={18} />
      </Button> */}
      {/* <LedgerActionsSheet
        buttonName="Create New Ledger"
        title="Add New Ledger"
        description="Fill out the details below to create a new ledger entry."
        buttonType="create"
        open={open}
        setOpen={setOpen}
      >
        <LedgerCreateForm action={'create'} setOpen={setOpen} />
      </LedgerActionsSheet> */}
    </div>
  )
}
