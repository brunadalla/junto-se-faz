import type { Book } from "../types"
import type { CheckoutData } from "../schemas/checkout"
import { mockCreatePix, mockSimulatePix } from "./mockPayments"

export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false"
const GATEWAY_URL =
  import.meta.env.VITE_GATEWAY_URL ??
  "https://www.juntosefaz.com.br/gateway/api/v1"
const GATEWAY_TOKEN = import.meta.env.VITE_GATEWAY_TOKEN

async function gatewayRequest(path: string, init: RequestInit) {
  const headers = new Headers(init.headers)
  headers.set("Content-Type", "application/json")
  if (GATEWAY_TOKEN) headers.set("Authorization", `Bearer ${GATEWAY_TOKEN}`)

  const response = await fetch(`${GATEWAY_URL}${path}`, { ...init, headers })
  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const message =
      data && typeof data.error === "string"
        ? data.error
        : `Falha na gateway (HTTP ${response.status})`
    throw new Error(message)
  }
  return data as Record<string, unknown>
}

function gatewayPayment(data: Record<string, unknown>) {
  return {
    id: String(data.id ?? ""),
    status: String(data.status ?? "pending") as
      | "pending"
      | "approved"
      | "declined"
      | "failed"
      | "cancelled",
    amount: typeof data.amount === "number" ? data.amount : undefined,
    pix_code: typeof data.pix_code === "string" ? data.pix_code : undefined,
  }
}

export async function createPix(
  book: Book,
  { name, email, simulateFailure }: CheckoutData,
) {
  if (!USE_MOCK) {
    const data = await gatewayRequest("/pix", {
      method: "POST",
      body: JSON.stringify({
        amount: book.price,
        currency: "BRL",
        reference: book.id,
        name,
        email,
        method: "pix",
        status: simulateFailure ? "failed" : "pending",
      }),
    })
    return gatewayPayment(data)
  }
  return mockCreatePix(book, { name, email, simulateFailure })
}

export type PaymentAction = "success" | "decline" | "cancel"

export async function simulatePix(id: string, action: PaymentAction) {
  if (!USE_MOCK) {
    const actionPath =
      action === "success"
        ? "approve"
        : action === "decline"
          ? "decline"
          : "cancel"
    const data = await gatewayRequest(
      `/pix/${encodeURIComponent(id)}/${actionPath}`,
      {
        method: "POST",
        body: JSON.stringify({ reason: "teste front-end" }),
      },
    )
    return gatewayPayment(data)
  }
  return mockSimulatePix(id, action)
}
