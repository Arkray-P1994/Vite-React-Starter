'use client'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import { DatePicker } from '@/components/date-picker'
import { Field } from '@/components/forms/field'
import { zodResolver } from '@hookform/resolvers/zod'
import moment from 'moment'
import { useForm } from 'react-hook-form'
import { useUpdateLedger } from '../../actions/update'
import {
  updateledgerFormSchema,
  type LedgerFormValues,
} from '../../data/schema'
import { FormActions } from './form-action'

export const types = ['credit', 'debit']

export function UpdateLedgerForm({
  data,
  action,
  setOpen,
}: {
  data?: Partial<LedgerFormValues>
  action: 'create' | 'update'
  setOpen: (boolean: false) => void
}) {
  const form = useForm<LedgerFormValues>({
    resolver: zodResolver(updateledgerFormSchema),
    defaultValues: {
      id: data?.id?.toString(),
      date: data?.date ? moment(data.date, 'YYYY-MM-DD').toDate() : undefined,
      supplier_name: data?.supplier_name,
      type: data?.type,
      document_number: data?.document_number,
    },
  })

  const { trigger } = useUpdateLedger({ id: data?.id })

  async function onSubmit(data: LedgerFormValues) {
    await trigger({
      ...data,
      date: moment(data.date).format('YYYY-MM-DD'),
    })
    setOpen(false)
  }

  const isLoading = form.formState.isSubmitting

  return (
    <div className="  px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* <Field
              control={form.control}
              name="id"
              label="Id"
              placeholder="Id"
              description="Id"
              variant="input"
            /> */}
            <Field
              control={form.control}
              name="supplier_name"
              label="Supplier Name"
              placeholder="Enter supplier name"
              description="Name of the supplier"
              variant="input"
            />
            <Field
              control={form.control}
              name="document_number"
              label="Document Number"
              placeholder="Enter document number"
              description="This is the unique identifier for the document."
              variant="input"
            />
            <DatePicker form={form} />
            <FormField
              control={form.control}
              name={'type'}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-semibold">
                    Type
                  </FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={String(field.value ?? '')}
                    >
                      <FormControl>
                        <SelectTrigger className="w-full border-muted-foreground py-6">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {types.map((d) => (
                          <SelectItem
                            key={d}
                            value={d}
                            className="cursor-pointer"
                          >
                            {d[0].toUpperCase()}
                            {d.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormDescription>Transaction Type</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormActions
              isDirty={form.formState.isDirty}
              action={action}
              isLoading={isLoading}
              onCancel={() => setOpen(false)}
            />
          </form>
        </Form>
      </div>
    </div>
  )
}

export default UpdateLedgerForm
