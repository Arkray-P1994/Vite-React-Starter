import { z } from 'zod'

// We're keeping a simple non-relational schema here.
// IRL, you will have a schema for your data models.
export const ledgerSchema = z.object({
  id: z.number(),
  supplier_name: z.string(),
  date: z.string(),
  type: z.string(),
  attachments: z.array(z.string()),
})

export type Ledger = z.infer<typeof ledgerSchema>
