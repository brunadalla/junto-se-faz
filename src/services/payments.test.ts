// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest"
import type { Book } from "../types"

const sampleBook: Book = {
  id: "livro-teste",
  title: "Livro de teste",
  author: "Autoria de teste",
  price: 39.9,
}

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.resetModules()
})

describe("payments gateway", () => {
  it("cria Pix chamando o endpoint publicado do gateway", async () => {
    vi.stubEnv("VITE_USE_MOCK", "false")
    vi.stubEnv("VITE_GATEWAY_URL", "https://gateway.test/api/v1")
    vi.stubEnv("VITE_GATEWAY_TOKEN", "staging-token")
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          id: "pix_gateway_test",
          status: "pending",
          amount: 39.9,
          pix_code: "SIMULATED_PIX_NOT_PAYABLE_pix_gateway_test",
        }),
        { status: 201, headers: { "Content-Type": "application/json" } },
      ),
    )
    vi.stubGlobal("fetch", fetchMock)

    const { createPix } = await import("./payments")
    const payment = await createPix(sampleBook, {
      name: "Ana da Silva",
      email: "ana@example.com",
      simulateFailure: false,
    })

    expect(fetchMock).toHaveBeenCalledOnce()
    expect(fetchMock.mock.calls[0][0]).toBe("https://gateway.test/api/v1/pix")
    expect(fetchMock.mock.calls[0][1]).toMatchObject({
      method: "POST",
      headers: expect.any(Headers),
    })
    expect(payment.id).toBe("pix_gateway_test")
  })

  it("envia a ação de sucesso para o endpoint approve", async () => {
    vi.stubEnv("VITE_USE_MOCK", "false")
    vi.stubEnv("VITE_GATEWAY_URL", "https://gateway.test/api/v1")
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({ id: "pix_gateway_test", status: "approved" }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      ),
    )
    vi.stubGlobal("fetch", fetchMock)

    const { simulatePix } = await import("./payments")
    const payment = await simulatePix("pix_gateway_test", "success")

    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://gateway.test/api/v1/pix/pix_gateway_test/approve",
    )
    expect(payment.status).toBe("approved")
  })
})
