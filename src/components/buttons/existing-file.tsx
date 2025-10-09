import { FileText } from 'lucide-react'
import { showErrorToast } from '../toast/error-toast'
import { Button } from '../ui/button'
import { useDeleteFile } from '@/features/purchasing/ledger/actions/delete-file'
import { canPreview } from '@/features/utils/utils'
import { PdfDialogViewer } from '../pdf'
import { DeleteFileDialog } from '../dialogs/delete-dialog-file'
import DownloadFile from './download-file'

export type LedgerFile = {
  id: number | string
  origin_file_name: string
  file_loc: string
}
const LedgerExistingFile = ({
  fileDetails,
}: {
  fileDetails?: LedgerFile[]
}) => {
  const { trigger } = useDeleteFile()
  return (
    <div className="max-w-full">
      {fileDetails?.map((file) => (
        <div key={file.id} className="text-xs text-gray-600 mt-1 ">
          <div key={file.id} className="text-xs text-gray-600 mt-1">
            <div className="flex items-center gap-3 p-3 bg-muted/50 border border-border rounded-lg max-w-full">
              <div className="flex-shrink-0">
                <FileText className="h-5 w-5 text-muted-foreground" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground overflow-x-auto whitespace-nowrap ">
                  {file.origin_file_name}
                </p>
              </div>
              {canPreview(file.origin_file_name) && (
                <PdfDialogViewer
                  pdfUrl={file.file_loc}
                  triggerText={file.origin_file_name}
                  className="w-fit"
                  icon={true}
                />
              )}
              <DownloadFile link={file.file_loc} />
              <DeleteFileDialog>
                <Button
                  type="button"
                  variant="destructive"
                  className="hover:opacity-70"
                  onClick={async () => {
                    try {
                      await trigger({ id: file?.id })
                    } catch (err) {
                      console.error(err)
                      showErrorToast('Failed to delete file')
                    }
                  }}
                >
                  Delete
                </Button>
              </DeleteFileDialog>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default LedgerExistingFile
