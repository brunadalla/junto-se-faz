import { describe, expect, it } from "vitest"
import { checkoutSchema } from "./checkout"

describe("checkoutSchema", () => {
  it("aceita nome e e-mail válidos", () => {
    const result = checkoutSchema.safeParse({
      name: "Ana da Silva",
      email: "ana@example.com",
      simulateFailure: false,
    })

    expect(result.success).toBe(true)
  })

  it("rejeita nome curto, e-mail inválido e opção de falha ausente", () => {
    const result = checkoutSchema.safeParse({
      name: "A",
      email: "email-invalido",
    })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues.map((issue) => issue.path[0])).toEqual(
        expect.arrayContaining(["name", "email", "simulateFailure"])
      )
    }
  })
})
