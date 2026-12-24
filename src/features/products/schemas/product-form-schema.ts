import { z } from 'zod'
import { productFormMessages } from '@/features/products/messages'
import { moneyDigitsToDecimal } from '@/shared/lib/money-input'

export const productNameMaxLength = 150
export const productDescriptionMaxLength = 1000

export const productFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: productFormMessages.nameRequired })
    .max(productNameMaxLength, { error: productFormMessages.nameTooLong }),
  description: z
    .string()
    .trim()
    .max(productDescriptionMaxLength, { error: productFormMessages.descriptionTooLong })
    .transform((description) => description || null),
  price: z
    .string()
    .min(1, { error: productFormMessages.priceRequired })
    .transform((digits) => moneyDigitsToDecimal(digits)),
})

export type ProductFormInput = z.input<typeof productFormSchema>

export type ProductFormValues = z.output<typeof productFormSchema>
