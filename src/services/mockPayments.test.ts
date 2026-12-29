import { afterEach, describe, expect, it, vi } from "vitest"
import { mockCreatePix, mockSimulatePix } from "./mockPayments"
import type { Book } from "../types"

const sampleBook: Book = {
  id: "livro-teste",
  title: "Livro de teste",
  author: "Autoria de teste",
  price: 39.9,
}

const checkoutData = {
  name: "Ana da Silva",
  email: "ana@example.com",
  simulateFailure: false,
}

afterEach(() => {
  vi.useRealTimers()
})

async function runMock<T>(operation: Promise<T>) {
  await vi.advanceTimersByTimeAsync(500)
  return operation
}

describe("mockPayments", () => {
  it("gera um pagamento pendente com código explicitamente não pagável", async () => {
    vi.useFakeTimers()
    const paymentPromise = mockCreatePix(sampleBook, checkoutData)
    const payment = await runMock(paymentPromise)

    expect(payment.id).toMatch(/^pix_local_/)
    expect(payment.status).toBe("pending")
    expect(payment.amount).toBe(sampleBook.price)
    expect(payment.pix_code).toContain("SIMULATED_PIX_NOT_PAYABLE_")
  })

  it("demonstra falha sem retornar status de aprovação real", async () => {
    vi.useFakeTimers()
    const paymentPromise = mockCreatePix(sampleBook, {
      ...checkoutData,
      simulateFailure: true,
    })
    const payment = await runMock(paymentPromise)

    expect(payment.status).toBe("demo_failed")
    expect(payment.status).not.toBe("approved")
  })

  it("expõe cenários de sucesso, recusa e cancelamento apenas como demonstração", async () => {
    vi.useFakeTimers()
    const resultsPromise = Promise.all([
      mockSimulatePix("pix_local_test", "success"),
      mockSimulatePix("pix_local_test", "decline"),
      mockSimulatePix("pix_local_test", "cancel"),
    ])
    const results = await runMock(resultsPromise)

    expect(results.map(({ status }) => status)).toEqual([
      "demo_success",
      "demo_declined",
      "demo_cancelled",
    ])
    expect(results.every(({ id }) => id === "pix_local_test")).toBe(true)
  })
})
