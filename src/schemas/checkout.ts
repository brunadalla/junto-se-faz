import { z } from "zod"

export const checkoutSchema = z.object({
  name: z.string().trim().min(3, "Informe seu nome completo"),
  email: z.email("Informe um e-mail válido"),
  simulateFailure: z.boolean(),
})

export type CheckoutData = z.infer<typeof checkoutSchema>
