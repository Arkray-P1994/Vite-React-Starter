'use client'
import LedgerExistingFile from '@/components/buttons/existing-file'
import FileUpload from '@/components/file-upload'
import { Button } from '@/components/ui/button'
import { CardTitle } from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Separator } from '@/components/ui/separator'
import { zodResolver } from '@hookform/resolvers/zod'
import { Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useUploadLedgerFiles } from '../../actions/upload-file'
import { type VendorFormValues, ledgerFormSchema } from '../../data/schema'
import type { LedgerWithFiles, UpdateFilesFormProps } from './types'

export function UpdateFilesForm({
  data,
  action,
  setOpen,
}: UpdateFilesFormProps) {
  const { trigger } = useUploadLedgerFiles(data?.id ?? 0)
  const normalizeddata: Partial<LedgerWithFiles> | undefined = data
    ? {
        ...data,
        id: typeof data.id === 'string' ? parseInt(data.id, 10) : data.id,
      }
    : undefined

  const form = useForm<VendorFormValues>({
    resolver: zodResolver(ledgerFormSchema),
    defaultValues: {
      id: normalizeddata?.id,

      attachments: [],
    },
  })

  const fileFields = ['attachments'] as const
  type FileField = (typeof fileFields)[number]

  const watchAll = form.watch()

  const hasFiles = fileFields.some(
    (field: FileField) => (watchAll[field]?.length ?? 0) > 0,
  )

  const [uploadKey, setUploadKey] = useState(0)

  async function onSubmit(data: VendorFormValues) {
    const formData = new FormData()

    if (data.attachments && data.attachments.length > 0) {
      for (const file of data.attachments) {
        formData.append('attachments[]', file)
      }
    }
    if (data.id != null) formData.append('id', String(data.id))
    await trigger(formData)

    setOpen(false)
    setUploadKey((k) => k + 1)
  }

  const isLoading = form.formState.isSubmitting
  // || isMutating;

  return (
    <div className="">
      {/* Header */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 ">
          {/* Documentation & Compliance */}

          <div className="w-full min-w-0">
            {/* Legal Documents */}
            <div className="px-2">
              <FormField
                control={form.control}
                name="attachments"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium ">
                      Attachments{' '}
                    </FormLabel>
                    <FormControl>
                      <div className="w-full min-w-0">
                        <FileUpload
                          key={`${uploadKey}`}
                          value={field.value ?? []}
                          onChange={field.onChange}
                          hasError={!!fieldState.error}
                        />
                        {data?.attachments && data?.attachments.length > 0 && (
                          <>
                            <CardTitle className="text-lg mt-2">
                              Existing Files
                            </CardTitle>
                            <Separator className="my-2" />
                          </>
                        )}

                        <LedgerExistingFile fileDetails={data?.attachments} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-end items-center px-4 pb-4">
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="px-8 h-12 hover:bg-slate-50"
                disabled={isLoading}
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="lg"
                disabled={isLoading || !hasFiles}
                className={`px-8 h-12 font-semibold `}
              >
                {isLoading ? (
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    {action === 'create'
                      ? 'Adding Vendor...'
                      : 'Updating Vendor...'}
                  </div>
                ) : (
                  <div className="flex items-center gap-1">
                    {action === 'create' ? (
                      <>
                        <Plus className="w-4 h-4" />
                        Add Vendor
                      </>
                    ) : (
                      <>
                        <Pencil className="w-4 h-4" />
                        Update Ledger Files
                      </>
                    )}
                  </div>
                )}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  )
}

export default UpdateFilesForm
