import { z } from 'zod'
import { authMessages } from '@/features/auth/messages'

export const loginSchema = z.object({
  email: z.string().trim().pipe(z.email({ error: authMessages.emailInvalid })),
  password: z.string().min(1, { error: authMessages.passwordRequired }),
})

export type LoginInput = z.input<typeof loginSchema>

export type LoginValues = z.output<typeof loginSchema>
