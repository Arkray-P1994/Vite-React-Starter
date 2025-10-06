// 'use client'

// import {
//   Form,
//   FormControl,
//   FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from '@/components/ui/form'
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select'
// import { zodResolver } from '@hookform/resolvers/zod'
// import { useForm } from 'react-hook-form'
// import {
//   formatDateForSubmission,
//   ledgerFormSchema,
//   type LedgerFormValues,
// } from '../libs/utils'
// import { DatePicker } from './forms/date-picker'
// import { FileUploadField } from './forms/file-upload'
// import { FormActions } from './forms/form-action'
// import { types } from './update-ledger-form'
// import { useCreateLedger } from '../actions.ts/use-create-ledger'
// import { Field } from '@/components/forms/field'

// interface LedgerCreateFormProps {
//   data?: Partial<LedgerFormValues>
//   action: 'create' | 'update'
//   setOpen: (open: boolean) => void
// }

// export function LedgerCreateForm({ action, setOpen }: LedgerCreateFormProps) {
//   const { trigger: createLedger, isMutating: isAdding } = useCreateLedger()

//   const form = useForm<LedgerFormValues>({
//     resolver: zodResolver(ledgerFormSchema),
//     defaultValues: {
//       supplier_name: '',
//       type: '',
//       document_number: '',
//     },
//   })

//   async function onSubmit(data: LedgerFormValues) {
//     const formData = new FormData()

//     const formattedDate = data.date ? formatDateForSubmission(data.date) : ''

//     // Append scalar fields
//     formData.append('supplier_name', data.supplier_name)
//     formData.append('type', data.type)
//     formData.append('document_number', data.document_number)
//     formData.append('date', formattedDate)
//     // Suppose data.attachments: File[] or FileList
//     if (data.attachments && data.attachments.length > 0) {
//       for (const file of data.attachments) {
//         formData.append('attachments[]', file)
//         // OR "attachments" if your backend expects no [] suffix
//       }
//     }

//     if (action === 'create') {
//       await createLedger(formData)
//       setOpen(false)
//     }
//   }

//   const isLoading = form.formState.isSubmitting || isAdding

//   return (
//     <div className="min-h-screen px-4">
//       <div className="max-w-4xl mx-auto">
//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
//             <Field
//               control={form.control}
//               name="supplier_name"
//               label="Supplier Name"
//               placeholder="Enter supplier name"
//               description="Name of the supplier"
//               variant="input"
//             />

//             <Field
//               control={form.control}
//               name="document_number"
//               label="Document Number"
//               placeholder="Enter document number"
//               description="This is the unique identifier for the document."
//               variant="input"
//             />
//             <DatePicker form={form} />
//             <FormField
//               control={form.control}
//               name={'type'}
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel className="text-base font-semibold">
//                     Type
//                   </FormLabel>
//                   <FormControl>
//                     <Select
//                       onValueChange={field.onChange}
//                       defaultValue={String(field.value ?? '')}
//                     >
//                       <FormControl>
//                         <SelectTrigger className="w-full border-muted-foreground py-6">
//                           <SelectValue placeholder="Select category" />
//                         </SelectTrigger>
//                       </FormControl>
//                       <SelectContent>
//                         {types.map((d) => (
//                           <SelectItem
//                             key={d}
//                             value={d}
//                             className="cursor-pointer"
//                           >
//                             {d[0].toUpperCase()}
//                             {d.slice(1)}
//                           </SelectItem>
//                         ))}
//                       </SelectContent>
//                     </Select>
//                   </FormControl>
//                   <FormDescription>Transaction Type</FormDescription>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//             <FileUploadField
//               form={form}
//               name="attachments"
//               label="Attachments"
//             />

//             <FormActions
//               action={action}
//               isLoading={isLoading}
//               onCancel={() => setOpen(false)}
//             />
//           </form>
//         </Form>
//       </div>
//     </div>
//   )
// }

// export default LedgerCreateForm
