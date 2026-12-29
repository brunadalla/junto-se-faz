import type { Book, Payment, PaymentStatus } from "../types"
import type { CheckoutData } from "../schemas/checkout"
import type { PaymentAction } from "./payments"

const wait = () => new Promise((resolve) => setTimeout(resolve, 500))

export async function mockCreatePix(
  book: Book,
  data: CheckoutData,
): Promise<Payment> {
  await wait()
  const id = `pix_local_${Date.now()}`

  return {
    id,
    status: data.simulateFailure ? "demo_failed" : "pending",
    amount: book.price,
    pix_code: `SIMULATED_PIX_NOT_PAYABLE_${id}`,
  }
}

const statusByAction: Record<PaymentAction, PaymentStatus> = {
  success: "demo_success",
  decline: "demo_declined",
  cancel: "demo_cancelled",
}

export async function mockSimulatePix(
  id: string,
  action: PaymentAction,
): Promise<Payment> {
  await wait()
  return { id, status: statusByAction[action] }
}
