'use client'

import { Badge } from '@/components/ui/badge'
import { CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import moment from 'moment'
import { getStatusColor } from '../../../../utils/utils'
import LedgerExistingFile from '@/components/buttons/existing-file'

export function LedgerSheet({ data }: any) {
  return (
    <>
      {data && (
        <div className="px-4 py-6 space-y-4">
          <div>
            <h1 className="text-xl font-bold">
              Document Code: {data?.document_number}
            </h1>

            <Separator className="my-2" />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-1">
              <span className="text-sm font-medium text-muted-foreground">
                Supplier
              </span>
              <span className="text-sm font-medium">{data?.supplier_name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Status
              </span>
              <Badge
                variant="outline"
                className={`${getStatusColor(data?.type)} font-medium`}
              >
                {data?.type.charAt(0).toUpperCase() + data?.type.slice(1)}
              </Badge>
            </div>

            <div className="flex items-center justify-between py-1">
              <span className="text-sm font-medium text-muted-foreground">
                Date
              </span>
              <span className="text-sm text-foreground/80">
                {moment(data?.date).format('MMM DD, YYYY')}
              </span>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-medium text-foreground">
              Attachment Files
            </h3>
            <div>
              {data?.attachments?.files &&
                data?.attachments.files.length > 0 && (
                  <>
                    <CardTitle className="text-lg mt-2">
                      Existing Files
                    </CardTitle>
                    <Separator className="my-2" />
                  </>
                )}

              <LedgerExistingFile fileDetails={data?.attachments} />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
