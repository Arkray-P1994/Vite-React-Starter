import { DataTableColumnHeader } from '@/components/data-table/column-header'
import { PdfDialogViewer } from '@/components/pdf'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { type ColumnDef } from '@tanstack/react-table'
import { type Ledger } from '../data/schema'
import { getStatusColor } from '../utils'

export const Columns: ColumnDef<Ledger>[] = [
  {
    id: 'select',
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'id',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Id" />
    ),
    cell: ({ row }) => <div className="w-[80px]">{row.getValue('id')}</div>,
  },
  {
    accessorKey: 'supplier_name',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Supplier Name" />
    ),
    cell: ({ row }) => {
      return (
        <div className="flex space-x-2">
          <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
            {row.getValue('supplier_name')}
          </span>
        </div>
      )
    },
  },
  {
    accessorKey: 'date',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Date" />
    ),
    cell: ({ row }) => {
      return (
        <div className="flex space-x-2">
          <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
            {row.getValue('date')}
          </span>
        </div>
      )
    },
  },
  {
    accessorKey: 'type',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Transaction Type" />
    ),
    cell: ({ row }) => {
      const type = row.getValue('type') as string
      return (
        <Badge
          variant="outline"
          className={`${getStatusColor(type)} font-medium`}
        >
          {type ? type.charAt(0).toUpperCase() + type.slice(1) : ''}
        </Badge>
      )
    },
  },
  {
    accessorKey: 'attachments',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Attachments" />
    ),

    cell: ({ row }) => {
      const attachments = row.getValue('attachments') as Array<{
        origin_file_name: string
        file_loc: string
      }>
      return (
        <ul className="flex flex-col">
          {attachments?.map((attachment) => {
            const isPDF = attachment?.origin_file_name.endsWith('pdf')

            return (
              <li>
                {!isPDF ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-blue-600 hover:underline p-0 cursor-pointer"
                    onClick={() => window.open(attachment.file_loc, '_blank')}
                  >
                    {attachment.origin_file_name}
                  </Button>
                ) : (
                  <PdfDialogViewer
                    pdfUrl={attachment.file_loc}
                    triggerText={attachment.origin_file_name}
                    className="w-fit p-0"
                  />
                )}
              </li>
            )
          })}
        </ul>
      )
    },
  },
  // {
  //   accessorKey: 'status',
  //   header: ({ column }) => (
  //     <DataTableColumnHeader column={column} title="Status" />
  //   ),
  //   cell: ({ row }) => {
  //     const status = statuses.find(
  //       (status) => status.value === row.getValue('status'),
  //     )

  //     if (!status) {
  //       return null
  //     }

  //     return (
  //       <div className="flex w-[100px] items-center gap-2">
  //         {status.icon && (
  //           <status.icon className="text-muted-foreground size-4" />
  //         )}
  //         <span>{status.label}</span>
  //       </div>
  //     )
  //   },
  //   filterFn: (row, id, value) => {
  //     return value.includes(row.getValue(id))
  //   },
  // },
  // {
  //   accessorKey: 'priority',
  //   header: ({ column }) => (
  //     <DataTableColumnHeader column={column} title="Priority" />
  //   ),
  //   cell: ({ row }) => {
  //     const priority = priorities.find(
  //       (priority) => priority.value === row.getValue('priority'),
  //     )

  //     if (!priority) {
  //       return null
  //     }

  //     return (
  //       <div className="flex items-center gap-2">
  //         {priority.icon && (
  //           <priority.icon className="text-muted-foreground size-4" />
  //         )}
  //         <span>{priority.label}</span>
  //       </div>
  //     )
  //   },
  //   filterFn: (row, id, value) => {
  //     return value.includes(row.getValue(id))
  //   },
  // },
  // {
  //   id: 'actions',
  //   cell: ({ row }) => <DataTableRowActions row={row} />,
  // },
]
