import { useState } from "react"
import type { Payment } from "../types"

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message
  return "Não foi possível processar o pagamento. Tente novamente."
}

export function usePayment() {
  const [payment, setPayment] = useState<Payment | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function run(request: () => Promise<Payment>) {
    setIsLoading(true)
    setError(null)
    try {
      setPayment(await request())
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setIsLoading(false)
    }
  }

  function reset() {
    setPayment(null)
    setError(null)
  }

  return { payment, error, isLoading, run, reset }
}
