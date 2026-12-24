import { z } from 'zod'
import { customerFormMessages } from '@/features/customers/messages'
import { cpfLength } from '@/shared/lib/format-cpf'

export const customerNameMaxLength = 150
export const customerNotesMaxLength = 1000

export const customerFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: customerFormMessages.nameRequired })
    .max(customerNameMaxLength, { error: customerFormMessages.nameTooLong }),
  cpf: z.string().refine((digits) => digits.length === 0 || digits.length === cpfLength, {
    error: customerFormMessages.cpfIncomplete,
  }),
  notes: z
    .string()
    .trim()
    .max(customerNotesMaxLength, { error: customerFormMessages.notesTooLong })
    .transform((notes) => notes || null),
})

export type CustomerFormInput = z.input<typeof customerFormSchema>

export type CustomerFormValues = z.output<typeof customerFormSchema>
